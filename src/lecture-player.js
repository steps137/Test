/** Offline lecture renderer and playback clock. Owns transient media and never changes practice settings. */
(function (root) {
    'use strict';

    const AUDIO_WAIT_MS = 4000;
    const DURATION_TOLERANCE_MS = 250;
    const CHAPTER_TITLE_MS = 1800;
    const NEW_ELEMENT_READING_MS = {formula: 3500, figure: 2000};

    class LecturePlayer {
        /**
         * Bind controls once to the page-owned lecture section. Call close when leaving the screen.
         * @param {HTMLElement} section - Lecture screen in the application shell.
         * @param {object} ui - Localized writer, message factory, language resolver, and route and position callbacks.
         */
        constructor(section, ui) {
            this.nodes = Object.fromEntries([...section.querySelectorAll('[id]')].map(node => [node.id, node]));
            this.ui = ui;
            this.node('back').addEventListener('click', ui.back);
            this.node('practice').addEventListener('click', ui.practice);
            this.node('toggle').addEventListener('click', () => this.togglePlayback());
            this.node('listen').addEventListener('click', () => this.toggleAudio());
            this.node('prev-block').addEventListener('click', () => this.moveBlock(-1));
            this.node('next-block').addEventListener('click', () => this.moveBlock(1));
        }

        node(id) { return this.nodes['lecture-' + id]; }

        /**
         * Start at the first chapter title, using audio by default when a track is available.
         * @param {object} lecture - Parsed lecture with the chapters to display in the requested order.
         * @param {object} options - Preview flag and current practice availability.
         */
        open(lecture, options) {
            this.close();
            this.language = this.ui.htmlLanguage(lecture.language);
            this.slides = lecture.chapters.flatMap(chapter => [
                {title: chapter.title, chapterId: chapter.id, intro: true, blocks: [{narration: ''}]},
                ...chapter.slides,
            ]);
            this.boardDeck = this.slides.some(slide => slide.layout === 'board');
            this.node('frame').toggleAttribute('data-lecture-board', this.boardDeck);
            this.hasAudio = this.slides.some(slide => root.FlashcardsLecture.validMedia(slide, slide.media));
            this.wantAudio = this.hasAudio;
            this.audioBlocked = false;
            this.audio = new Audio();
            this.audio.preload = 'metadata';
            this.audioEvents = new AbortController();
            const eventOptions = {signal: this.audioEvents.signal};
            this.audio.addEventListener('loadedmetadata', () => this.checkDuration(), eventOptions);
            this.audio.addEventListener('error', () => {
                if (this.audio.error) this.fallbackAudio();
            }, eventOptions);
            this.audio.addEventListener('ended', () => {
                if (this.running && this.usingAudio() && this.audio.ended) this.finishSlide();
            }, eventOptions);

            this.setAuthorText(this.node('heading'), lecture.title);
            this.node('preview-label').hidden = !options.preview;
            this.node('practice').hidden = options.preview;
            this.node('practice').disabled = !options.canPractice;
            this.node('back').hidden = !options.preview;
            this.labelIcon(this.node('back'), 'lectureClose');
            this.node('transcript').open = false;
            this.renderContents(lecture.chapters);
            this.seek(0, 0, 'play');
        }

        /** Stop clock and release the audio element, pending callbacks, and dynamic content. */
        close() {
            if (!this.audio) return;
            this.stopClock();
            this.labelObserver?.disconnect();
            this.transition?.cancel();
            this.audioEvents.abort();
            this.audio.removeAttribute('src');
            this.audio.load();
            this.audio = null;
            this.slides = null;
            this.slide = null;
            this.chapterLinks = [];
            this.slideLinks = [];
            this.node('slide-image').removeAttribute('src');
            this.node('slide-elements').replaceChildren();
            this.sceneElements = null;
            this.elementColumn = null;
            this.node('contents-list').replaceChildren();
            this.node('transcript-list').replaceChildren();
        }

        setAuthorText(node, text) {
            node.textContent = text;
            node.lang = this.language;
        }

        /**
         * Keep the visible hint and accessible name in sync when an icon changes action or language.
         * @param {HTMLElement} button - Icon-only control.
         * @param {string} label - UI message key.
         * @param {Array} [params] - Message parameters.
         */
        labelIcon(button, label, params) {
            const message = this.ui.message(label, params);
            this.ui.write(button, message, 'aria-label');
            this.ui.write(button, message, 'title');
        }

        /**
         * Build collapsed branches. A disclosure control toggles the list without changing the scene.
         * @param {Array<object>} chapters - Ordered chapters with at least one slide each.
         */
        renderContents(chapters) {
            this.chapterLinks = [];
            this.slideLinks = [];
            let index = 0;
            for (const chapter of chapters) {
                const item = document.createElement('li');
                const row = document.createElement('div');
                row.className = 'lecture-chapter';
                const slides = document.createElement('ul');
                slides.id = 'lecture-branch-' + chapter.id;
                slides.hidden = true;
                const disclosure = document.createElement('button');
                disclosure.type = 'button';
                disclosure.className = 'secondary lecture-branch';
                disclosure.setAttribute('aria-controls', slides.id);
                disclosure.setAttribute('aria-expanded', 'false');
                this.labelIcon(disclosure, 'lectureChapterSlides', [chapter.title]);
                const setExpanded = expanded => {
                    slides.hidden = !expanded;
                    disclosure.setAttribute('aria-expanded', String(expanded));
                };
                disclosure.addEventListener('click', () => setExpanded(slides.hidden));
                const chapterLink = this.contentsLink(chapter.title, index++, () => setExpanded(true));
                this.chapterLinks.push(chapterLink);
                this.slideLinks.push({link: null, chapterLink});
                row.append(disclosure, chapterLink);
                for (const slide of chapter.slides) {
                    const entry = document.createElement('li');
                    const link = this.contentsLink(slide.title, index++);
                    this.slideLinks.push({link, chapterLink});
                    entry.append(link);
                    slides.append(entry);
                }
                item.append(row, slides);
                this.node('contents-list').append(item);
            }
        }

        /**
         * Make a keyboard-operable internal link to a slide in the shared live region.
         * @param {string} title - Author-localized link text.
         * @param {number} index - Zero-based slide index.
         * @param {Function} [expand] - Open this chapter's branch on direct navigation to it.
         * @returns {HTMLAnchorElement} The new navigation link.
         */
        contentsLink(title, index, expand) {
            const link = document.createElement('a');
            link.href = '#lecture-slide-title';
            this.setAuthorText(link, title);
            link.addEventListener('click', event => {
                event.preventDefault();
                expand?.();
                this.seek(index, 0);
                this.node('slide-title').focus({preventScroll: true});
            });
            return link;
        }

        /**
         * Choose the timeline and create the current slide transcript once per slide change.
         * @param {number} index - Zero-based slide index.
         */
        loadSlide(index) {
            this.labelObserver?.disconnect();
            this.slideIndex = index;
            this.slide = this.slides[index];
            this.sceneElements = this.slide.elements && new Map(this.slide.elements.map(element => [element.id, {element}]));
            const {validMedia} = root.FlashcardsLecture;
            this.media = validMedia(this.slide, this.slide.media) ? this.slide.media : null;
            this.audioFailed = false;
            if (this.media) {
                this.marks = this.media.marks.map(mark => mark.startMs);
                this.duration = this.media.durationMs;
                this.audio.src = this.media.src;
            } else {
                if (this.slide.intro) {
                    this.marks = [0];
                    this.duration = CHAPTER_TITLE_MS;
                } else this.useTextTimeline();
                if (this.audio.hasAttribute('src')) {
                    this.audio.removeAttribute('src');
                    this.audio.load();
                }
            }
            this.node('scene').toggleAttribute('data-intro', Boolean(this.slide.intro));
            this.node('scene').toggleAttribute('data-elements', Boolean(this.slide.elements));
            const board = this.slide.layout === 'board';
            this.node('scene').toggleAttribute('data-board', board);
            const elements = this.node('slide-elements');
            const caption = this.node('step-caption');
            const captionAtEnd = caption.previousElementSibling === elements;
            elements.replaceChildren();
            elements.classList.remove('lecture-elements-split');
            this.elementColumn = null;
            if (board) {
                if (!captionAtEnd) this.node('scene').append(caption);
                this.prepareBoard(elements);
            } else {
                if (captionAtEnd) this.node('scene').insertBefore(caption, elements);
                if (this.slide.layout === 'split') {
                    this.elementColumn = document.createElement('div');
                    this.elementColumn.className = 'lecture-element-column';
                    elements.append(this.elementColumn);
                }
            }
            this.node('stage').scrollTop = 0;
            elements.scrollTop = 0;
            this.setAuthorText(this.node('slide-title'), this.slide.title);
            for (const link of this.chapterLinks) {
                if (link === this.slideLinks[index].chapterLink) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            }
            this.slideLinks.forEach(({link}, position) => {
                if (!link) return;
                if (position === index) link.setAttribute('aria-current', 'step');
                else link.removeAttribute('aria-current');
            });
            const transcriptPanel = this.node('transcript');
            transcriptPanel.hidden = Boolean(this.slide.intro) && !this.boardDeck;
            transcriptPanel.inert = Boolean(this.slide.intro) && this.boardDeck;
            transcriptPanel.toggleAttribute('data-lecture-intro', transcriptPanel.inert);
            const transcript = this.slide.intro ? [] : this.slide.blocks.map(block => {
                const line = document.createElement('li');
                this.setAuthorText(line, block.narration);
                return line;
            });
            this.node('transcript-list').replaceChildren(...transcript);
            this.animateSlide();
        }

        /** Animate scene changes only, leaving audio cues and block updates on their existing clocks. */
        animateSlide() {
            this.transition?.cancel();
            if (root.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
            const keyframes = this.boardDeck ? [{opacity: 0}, {opacity: 1}] : [
                {opacity: 0, transform: 'translateY(8px)'},
                {opacity: 1, transform: 'translateY(0)'},
            ];
            this.transition = this.node('scene').animate?.(keyframes, {duration: 320, easing: 'cubic-bezier(.2,.65,.3,1)'});
        }

        /** Estimate the text-only timeline. Budget time for newly revealed v2 content as well as narration. */
        useTextTimeline() {
            let duration = 0;
            let previous = new Set();
            this.marks = this.slide.blocks.map(block => {
                const start = duration;
                const {textBlockMs} = root.FlashcardsLecture;
                let reading = textBlockMs(block.narration);
                if (block.show) {
                    const added = block.show.filter(id => !previous.has(id)).map(id => this.sceneElements.get(id).element);
                    const prose = added.map(({type, title, content}) => [title, type === 'formula' ? '' : content].join(' ')).join(' ');
                    const display = added.reduce((ms, {type}) => ms + (NEW_ELEMENT_READING_MS[type] ?? 0), 0);
                    reading = Math.max(reading, textBlockMs(prose)) + display;
                    previous = new Set(block.show);
                }
                duration += reading;
                return start;
            });
            this.duration = duration;
        }

        /**
         * Jump to a block start. A manual jump continues only continuous playback.
         * @param {number} slide - Zero-based slide index.
         * @param {number} block - Zero-based block index within the slide.
         * @param {'play'|'repeat'|'manual'} [mode] - Playback after the jump.
         */
        seek(slide, block, mode = this.running && !this.replaying ? 'play' : 'manual') {
            if (!this.slides?.[slide]?.blocks[block]) return;
            this.stopClock();
            if (this.slide !== this.slides[slide]) this.loadSlide(slide);
            this.finished = false;
            this.replaying = mode === 'repeat';
            this.afterPause = false;
            this.blockIndex = block;
            this.position = this.marks[block];
            this.renderBlock();
            if (mode !== 'manual') this.startClock();
            else this.renderControlState();
        }

        /**
         * Move by one block, wrapping into the immediately adjacent slide where available.
         * @param {number} delta - Either -1 or 1.
         */
        moveBlock(delta) {
            const next = this.blockIndex + delta;
            if (next < 0) this.seek(this.slideIndex - 1, (this.slides[this.slideIndex - 1]?.blocks.length ?? 1) - 1);
            else if (next >= this.slide.blocks.length) this.seek(this.slideIndex + 1, 0);
            else this.seek(this.slideIndex, next);
        }

        /** Update the scene, transcript and the author location used for feedback. */
        renderBlock() {
            const block = this.slide.blocks[this.blockIndex];
            const image = this.node('slide-image');
            image.hidden = !block.svg;
            image.alt = block.alt || '';
            image.lang = this.language;
            if (block.svg) image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(block.svg);
            else image.removeAttribute('src');
            this.setAuthorText(this.node('slide-caption'), block.caption || '');
            this.node('slide-caption').hidden = !block.caption || Boolean(this.sceneElements);
            this.node('slide-figure').hidden = !block.svg && (!block.caption || Boolean(this.sceneElements));
            this.node('slide-elements').hidden = !this.sceneElements;
            this.setAuthorText(this.node('step-caption'), this.sceneElements ? block.caption : '');
            if (this.slide.layout === 'board') this.renderBoard(block);
            else if (this.sceneElements) this.renderElements(block.show);
            const transcript = this.node('transcript-list');
            transcript.querySelector('[aria-current]')?.removeAttribute('aria-current');
            transcript.children[this.blockIndex]?.setAttribute('aria-current', 'step');
            const lastSlide = this.slideIndex === this.slides.length - 1;
            this.node('prev-block').disabled = this.slideIndex === 0 && this.blockIndex === 0;
            this.node('next-block').disabled = lastSlide && this.blockIndex === this.slide.blocks.length - 1;
            this.ui.position(this.slide.intro
                ? {chapterId: this.slide.chapterId}
                : {slideId: this.slide.id, blockId: block.id});
        }

        /** Mount every block in its final place before the first step lays out the board.
         * @param {HTMLElement} container - Board element container for the current slide.
         */
        prepareBoard(container) {
            const rows = this.slide.rows ?? [this.slide.columns];
            for (const cells of rows) {
                const row = document.createElement('div');
                row.className = 'lecture-board-row';
                row.toggleAttribute('data-pair', cells.length === 2);
                for (const ids of cells) {
                    const column = document.createElement('div');
                    column.className = 'lecture-board-column';
                    for (const id of ids) {
                        const item = this.sceneElements.get(id);
                        item.node = this.createElement(item.element);
                        item.node.dataset.blockId = id;
                        item.parts = new Map([...item.node.querySelectorAll('[data-part]')].map(part => [`${id}.${part.dataset.part}`, part]));
                        column.append(item.node);
                    }
                    row.append(column);
                }
                container.append(row);
            }
            this.matchDiagramLabels(container);
        }

        /** Keep opted-in SVG labels at the surrounding body size as the viewBox scales.
         * @param {HTMLElement} container - Mounted board, including unrevealed drawings.
         */
        matchDiagramLabels(container) {
            const diagrams = container.querySelectorAll('svg[data-labels="match"]');
            if (!diagrams.length || !root.ResizeObserver) return;
            this.labelObserver ??= new ResizeObserver(entries => {
                for (const {target, contentRect} of entries) {
                    if (!contentRect.width) continue;
                    const labelSize = parseFloat(getComputedStyle(target.parentElement).fontSize);
                    const scale = contentRect.width / target.viewBox.baseVal.width;
                    target.style.setProperty('--lecture-label-size', `${labelSize / scale}px`);
                }
            });
            for (const diagram of diagrams) this.labelObserver.observe(diagram);
        }

        /** Apply an entire board state without changing the layout or document order.
         * @param {object} block - Validated sets of visible blocks, drawn parts and highlighted targets.
         */
        renderBoard(block) {
            const show = new Set(block.show);
            const draw = new Set(block.draw);
            const focus = new Set(block.focus);
            for (const [id, {node, parts}] of this.sceneElements) {
                node.inert = !show.has(id);
                node.toggleAttribute('data-board-hidden', node.inert);
                node.toggleAttribute('data-board-focus', focus.has(id));
                for (const [key, part] of parts) {
                    part.toggleAttribute('data-board-hidden', !draw.has(key));
                    part.toggleAttribute('data-board-focus', focus.has(key));
                }
            }
        }

        /** Apply the entire v2 visibility list, retaining DOM nodes for continuing elements.
         * @param {string[]} show - Validated author IDs for the current step, in display order.
         */
        renderElements(show) {
            const container = this.node('slide-elements');
            const visible = show.map(id => this.sceneElements.get(id));
            const split = this.slide.layout === 'split';
            const figure = split ? visible.find(item => item.element.type === 'figure') : null;
            container.classList.toggle('lecture-elements-split', Boolean(figure));
            const nodeFor = item => item.node ??= this.createElement(item.element);
            const main = visible.filter(item => item !== figure).map(nodeFor);
            if (split) {
                this.alignElements(this.elementColumn, main);
                this.elementColumn.hidden = !main.length;
                this.alignElements(container, figure ? [this.elementColumn, nodeFor(figure)] : [this.elementColumn]);
            } else this.alignElements(container, main);
        }

        /** Order visible children without detaching nodes that are already in position.
         * @param {HTMLElement} parent - Owned scene column.
         * @param {HTMLElement[]} nodes - Desired children, in reading order.
         */
        alignElements(parent, nodes) {
            const wanted = new Set(nodes);
            for (const child of [...parent.children]) if (!wanted.has(child)) child.remove();
            nodes.forEach((node, index) => {
                if (parent.children[index] !== node) parent.insertBefore(node, parent.children[index] ?? null);
            });
        }

        /** Render an already validated v2 element through the SVG, article or math boundary.
         * @param {object} element - Parsed declaration belonging to the active slide.
         * @returns {HTMLElement} A detached, language-tagged scene element.
         */
        createElement(element) {
            const wrapper = document.createElement(element.type === 'figure' ? 'figure' : 'div');
            wrapper.className = 'lecture-element lecture-element-' + element.type;
            wrapper.lang = this.language;
            if (element.accent) wrapper.dataset.accent = element.accent;
            if (this.slide.layout === 'board') {
                wrapper.dataset.style = element.style ?? (this.slide.columns ? 'classic' : element.type === 'definition' ? 'rule' : 'plain');
            }
            if (element.type === 'figure') {
                let image;
                if (this.slide.layout === 'board') {
                    // The lecture parser has canonicalized closed SVG geometry. Mount it once
                    // so that changing named groups keeps the same SVG and viewBox.
                    const parsed = new DOMParser().parseFromString(element.svg, 'image/svg+xml');
                    image = document.importNode(parsed.documentElement, true);
                    image.setAttribute('role', 'img');
                    image.setAttribute('aria-label', element.alt);
                    if (element.labels) image.dataset.labels = element.labels;
                } else {
                    image = document.createElement('img');
                    image.alt = element.alt;
                    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(element.svg);
                }
                wrapper.append(image);
                if (element.title) {
                    const caption = document.createElement('figcaption');
                    caption.textContent = element.title;
                    wrapper.append(caption);
                }
                return wrapper;
            }
            if (element.title) {
                const title = document.createElement('h4');
                title.textContent = element.title;
                wrapper.append(title);
            }
            const content = document.createElement('div');
            wrapper.append(content);
            if (element.type === 'formula') {
                content.tabIndex = 0;
                root.FlashcardsMath.renderContent(content, element.content, 'adaptive-cards-v6');
            } else {
                const blocks = root.FlashcardsTheory.parseBody(element.content, []);
                root.FlashcardsTheoryRenderer.renderArticle(content, {blocks});
            }
            return wrapper;
        }

        usingAudio() { return Boolean(this.wantAudio && this.media && !this.audioFailed); }

        /** Reflect sound preference, transient playback state and per-slide audio availability. */
        renderControlState() {
            const canRepeat = !this.running && this.afterPause;
            const label = this.finished ? 'lectureRestart' : this.running ? 'lecturePause' : canRepeat ? 'lectureRepeat' : 'lecturePlay';
            this.labelIcon(this.node('toggle'), label);
            this.labelIcon(this.node('listen'), this.wantAudio ? 'lectureMute' : 'lectureListen');
            this.node('pause-icon').toggleAttribute('hidden', !this.running);
            this.node('repeat-icon').toggleAttribute('hidden', !canRepeat);
            this.node('play-icon').toggleAttribute('hidden', this.running || canRepeat);
            const sounding = this.wantAudio;
            this.node('sound-icon').toggleAttribute('hidden', !sounding);
            this.node('muted-icon').toggleAttribute('hidden', sounding);
            this.node('listen').disabled = !this.hasAudio;
            const status = this.node('audio-status');
            status.hidden = !(this.audioBlocked || this.audioFailed);
            if (!status.hidden) this.ui.write(status, this.ui.message(this.audioBlocked ? 'lectureAudioBlocked' : 'lectureAudioFailed'));
        }

        /** Pause during playback, replay the block from its beginning, or replay the completed lecture. */
        togglePlayback() {
            if (this.running) {
                this.position = this.readPosition();
                this.stopClock();
                this.afterPause = true;
                this.renderControlState();
            } else if (this.finished) this.seek(0, 0, 'play');
            else if (this.afterPause) this.seek(this.slideIndex, this.blockIndex, 'repeat');
            else if (this.position >= this.duration) this.finishSlide();
            else this.startClock();
        }

        /** Switch clocks at the same position, resetting neither the active slide nor the block. */
        toggleAudio() {
            const resume = this.running;
            if (resume) this.position = this.readPosition();
            this.stopClock();
            this.audioBlocked = false;
            this.wantAudio = !this.wantAudio;
            if (resume) this.startClock();
            else this.renderControlState();
        }

        /** Read playback time in milliseconds from media, pending seek, or monotonic local time. */
        readPosition() {
            if (!this.running || this.audioPending) return this.position;
            if (this.usingAudio()) return Math.max(this.position, this.audio.currentTime * 1000);
            return performance.now() - this.wallStart;
        }

        /** Cancel scheduled work and invalidate asynchronous play completions. */
        stopClock() {
            this.running = false;
            this.audioPending = false;
            this.playRequest = null;
            cancelAnimationFrame(this.frame);
            this.frame = null;
            this.audio.pause();
        }

        /** Schedule one clock and seek the offscreen player only when audio is requested. */
        startClock() {
            this.running = true;
            this.wallStart = performance.now() - this.position;
            if (this.usingAudio()) this.playAudio();
            this.renderControlState();
            this.frame = requestAnimationFrame(() => this.tick());
        }

        /** Seek the shared audio element, ignoring asynchronous completions from earlier routes or seeks. */
        playAudio() {
            const request = {};
            this.playRequest = request;
            this.audioPending = true;
            this.lastMediaTime = this.position;
            this.lastProgress = performance.now();
            try {
                this.audio.currentTime = this.position / 1000;
                this.audio.play().then(() => {
                    if (this.playRequest !== request) return;
                    this.audioPending = false;
                    this.lastProgress = performance.now();
                    this.renderControlState();
                }, failure => {
                    if (this.playRequest === request) this.fallbackAudio(failure?.name === 'NotAllowedError');
                });
            } catch {
                this.fallbackAudio();
            }
        }

        /** Reject a declared timeline if the browser reports that the actual source differs materially. */
        checkDuration() {
            if (!this.media) return;
            const duration = this.audio.duration * 1000;
            if (!Number.isFinite(duration) || Math.abs(duration - this.duration) > DURATION_TOLERANCE_MS ||
                duration <= this.marks.at(-1)) {
                this.fallbackAudio();
                this.useTextTimeline();
                this.position = this.marks[this.blockIndex];
                this.wallStart = performance.now() - this.position;
            }
        }

        /**
         * Continue silently from the current time after a media error, stall or autoplay rejection.
         * @param {boolean} [blocked] - The browser requires a user gesture, so the sound button can retry.
         */
        fallbackAudio(blocked = false) {
            if (!this.media || this.audioFailed) return;
            if (this.running && this.usingAudio()) this.position = this.readPosition();
            this.playRequest = null;
            this.audioPending = false;
            this.audioBlocked = blocked;
            this.audioFailed = !blocked;
            if (blocked) this.wantAudio = false;
            this.audio.pause();
            this.wallStart = performance.now() - this.position;
            this.renderControlState();
        }

        /** Reveal the last block whose mark the clock reached, then advance at slide end. */
        tick() {
            if (!this.running) return;
            if (this.usingAudio()) {
                const now = performance.now();
                const mediaTime = this.readPosition();
                if (mediaTime > this.lastMediaTime) {
                    this.lastProgress = now;
                    this.lastMediaTime = mediaTime;
                }
                if (now - this.lastProgress > AUDIO_WAIT_MS) this.fallbackAudio();
            }
            this.position = this.readPosition();
            if (this.replaying && this.position >= (this.marks[this.blockIndex + 1] ?? this.duration)) {
                this.finishReplay();
                return;
            }
            if (this.position >= this.duration) {
                this.finishSlide();
                return;
            }
            const block = this.marks.findLastIndex(mark => mark <= this.position);
            if (block >= 0 && block !== this.blockIndex) {
                this.blockIndex = block;
                this.renderBlock();
            }
            this.frame = requestAnimationFrame(() => this.tick());
        }

        /** Leave the repeated block on screen with the clock ready at its end. */
        finishReplay() {
            this.stopClock();
            this.replaying = false;
            this.position = this.marks[this.blockIndex + 1] ?? this.duration;
            this.finished = this.slideIndex === this.slides.length - 1 && this.blockIndex === this.slide.blocks.length - 1;
            this.renderControlState();
        }

        /** Continue into the next slide, or leave the final slide open for review. */
        finishSlide() {
            if (this.replaying) {
                this.finishReplay();
                return;
            }
            if (this.slideIndex < this.slides.length - 1) {
                this.seek(this.slideIndex + 1, 0, 'play');
                return;
            }
            this.stopClock();
            this.finished = true;
            this.position = this.duration;
            this.blockIndex = this.slide.blocks.length - 1;
            this.renderBlock();
            this.renderControlState();
        }
    }

    root.FlashcardsLecturePlayer = Object.freeze({LecturePlayer});
})(globalThis);
