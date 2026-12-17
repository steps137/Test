/** Publish the portable study-unit-creator folder and maintain its generated runtime. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {assembleStudyUnitTemplate} = require('./build.cjs');

const project = fs.realpathSync(path.join(__dirname, '..'));
const name = 'study-unit-creator';
const library = path.join(project, 'docs', 'lib');
const source = path.join(library, name);
const runtimeFiles = [
    'scripts/check-card-bank.cjs', 'scripts/build-catalog.cjs', 'scripts/build-lectures.cjs', 'scripts/build-study-unit.cjs',
    'src/core.js', 'src/messages.js', 'src/vector.js', 'src/theory.js', 'src/math.js',
    'src/lecture.js', 'vendor/katex/katex.min.js', 'vendor/katex/LICENSE',
];

/** Require an existing project-local path with no intervening redirects. */
function assertInsideProject(file) {
    const relative = path.relative(project, file);
    if (!relative || relative.startsWith('..' + path.sep) || relative === '..' || path.isAbsolute(relative) || fs.realpathSync(file) !== file) {
        throw new Error(`Expected a project-local path without redirects: ${file}`);
    }
}

/** Enumerate files for packaging, rejecting redirects, special files and case collisions. */
function skillFiles(dir, prefix = name) {
    assertInsideProject(dir);
    const entries = fs.readdirSync(dir, {withFileTypes: true})
        .sort((left, right) => left.name.localeCompare(right.name, 'en'));
    const names = new Set();
    const files = [];
    for (const entry of entries) {
        const nameKey = entry.name.toLowerCase();
        if (names.has(nameKey)) throw new Error(`Case collision in ${dir}: ${entry.name}`);
        names.add(nameKey);
        const absolute = path.join(dir, entry.name);
        const relative = `${prefix}/${entry.name}`;
        if (entry.isDirectory()) files.push(...skillFiles(absolute, relative));
        else if (entry.isFile()) {
            assertInsideProject(absolute);
            files.push(relative);
        } else throw new Error(`Expected a regular file or directory: ${absolute}`);
    }
    return files;
}

/** Compare one portable artifact with its project source, or explicitly refresh it. */
function checkGenerated(relative, bytes, refresh) {
    const target = path.join(source, relative);
    if (refresh) {
        const dir = path.dirname(target);
        if (!fs.existsSync(dir)) {
            assertInsideProject(path.dirname(dir));
            fs.mkdirSync(dir);
        }
        assertInsideProject(dir);
        if (fs.lstatSync(target, {throwIfNoEntry: false})) assertInsideProject(target);
        fs.writeFileSync(target, bytes);
    } else {
        if (!fs.existsSync(target)) throw new Error(`Missing portable artifact: ${relative}. Run with --refresh-runtime.`);
        assertInsideProject(target);
        if (!fs.readFileSync(target).equals(bytes)) {
            throw new Error(`Stale portable artifact: ${relative}. Run with --refresh-runtime.`);
        }
    }
}

/** Tie the parsers, assembler and empty HTML to the same application sources. */
function checkRuntime(refresh) {
    assertInsideProject(source);
    for (const relative of runtimeFiles) {
        const original = path.join(project, relative);
        assertInsideProject(original);
        checkGenerated(relative, fs.readFileSync(original), refresh);
    }
    checkGenerated('assets/flashcards-template.html', Buffer.from(assembleStudyUnitTemplate()), refresh);
}

/** Build one archive from the exact file list and publish it without replacing a prior release. */
function packageSkill(output, files) {
    const destination = path.resolve(output);
    assertInsideProject(destination);
    if (!fs.statSync(destination).isDirectory()) throw new Error(`Expected an output directory: ${destination}`);
    const archive = path.join(destination, `${name}.zip`);
    if (fs.existsSync(archive)) throw new Error(`Archive already exists: ${archive}`);

    const staging = fs.mkdtempSync(path.join(destination, '.study-unit-'));
    const temporaryArchive = path.join(staging, `${name}.zip`);
    try {
        const windows = process.platform === 'win32';
        const program = windows ? 'tar.exe' : 'zip';
        const args = windows ? ['-a', '-cf', temporaryArchive, '--', ...files] : ['-q', temporaryArchive, ...files];
        const result = spawnSync(program, args, {cwd: library, stdio: 'inherit'});
        if (result.error) throw result.error;
        if (result.status !== 0) throw new Error(`${program} could not package ${name}`);
        fs.copyFileSync(temporaryArchive, archive, fs.constants.COPYFILE_EXCL);
        console.log(archive);
    } finally {
        if (fs.existsSync(temporaryArchive)) fs.unlinkSync(temporaryArchive);
        fs.rmdirSync(staging);
    }
}

/** Copy a validated bundle into a new native skill directory. */
function installNative(provider, files) {
    const adapter = {codex: '.agents', claude: '.claude'}[provider];
    if (!adapter || !['codex', 'claude'].includes(provider)) throw new Error('Use codex or claude.');
    const skills = path.join(project, adapter, 'skills');
    assertInsideProject(skills);
    const destination = path.join(skills, name);
    fs.mkdirSync(destination);
    for (const file of files) {
        const target = path.join(skills, file);
        fs.mkdirSync(path.dirname(target), {recursive: true});
        fs.copyFileSync(path.join(library, file), target, fs.constants.COPYFILE_EXCL);
    }
    console.log(destination);
}

try {
    const [action, provider, ...extra] = process.argv.slice(2);
    if (!action || extra.length || Boolean(provider) !== (action === '--install-native') || (action.startsWith('--') && !['--check-runtime', '--refresh-runtime', '--install-native'].includes(action))) {
        throw new Error('Usage: node scripts/package-card-bank-skills.cjs <output-directory>|--check-runtime|--refresh-runtime|--install-native <codex|claude>');
    }
    checkRuntime(action === '--refresh-runtime');
    if (action === '--check-runtime' || action === '--refresh-runtime') {
        console.log('Study unit runtime and HTML template match the application.');
    } else {
        const files = skillFiles(source);
        if (action === '--install-native') installNative(provider, files);
        else packageSkill(action, files);
    }
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
