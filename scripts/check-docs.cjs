/** Bounded mechanical validation of the current TASK documents and published routing references. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const files=['README.md','docs/README.md','docs/reports/REPORT_001_02_knowledge_hints.md','docs/tasks/TASK_001_02_knowledge_hints.md','docs/reports/REPORT_001_01_compact_flashcards.md','docs/PROJECT_SPEC.md','docs/spec/flashcards.md','docs/contracts/ui.md','docs/contracts/card-format.md','docs/contracts/README.md','docs/card-generation-instruction.md','docs/tasks/TASK_001_01_compact_flashcards.md','docs/tasks/TASK_002_00_card_generation.md','docs/architecture/README.md','docs/architecture/modules/flashcards.md','docs/tasks/TASK_001_00_adaptive_flashcards.md','docs/reports/REPORT_001_00_adaptive_flashcards.md','docs/context/PROJECT_STATE.md','docs/context/PROJECT_CONTEXT.md','docs/context/PROJECT_HISTORY.md','docs/reports/assets/task-001/browser-checklist.md','docs/chats/chat_001.md'];
files.push('docs/lib/CARDS_INSTRUCTION.md','docs/research/coverage-geometry.md','docs/research/coverage-new-banks.md','docs/contracts/vector-format.md','docs/reports/REPORT_002_00_card_generation.md');
files.push('docs/tasks/TASK_002_01_methodology_llm_ui.md','docs/reports/REPORT_002_01_methodology_llm_ui.md');
files.push('docs/tasks/TASK_002_02_practice_ui_colors.md','docs/reports/REPORT_002_02_practice_ui_colors.md');
files.push('docs/tasks/TASK_002_03_cards_v5.md','docs/reports/REPORT_002_03_cards_v5.md',...JSON.parse(fs.readFileSync(path.join(root,'config/catalog.json'),'utf8')).map(entry=>'app/tests/'+entry.id+'.notes.md'));
files.push('docs/tasks/TASK_005_00_bank_structure_agreement.md','docs/reports/REPORT_005_00_bank_structure_agreement.md','docs/tasks/TASK_006_00_adaptive_multilingual_practice.md','docs/reports/REPORT_006_00_adaptive_multilingual_practice.md');
files.push('docs/tasks/TASK_003_00_shared_theory.md','docs/reports/REPORT_003_00_shared_theory.md');
files.push('docs/tasks/TASK_004_00_symmetry_rework.md','docs/reports/REPORT_004_00_symmetry_rework.md');
files.push('docs/tasks/TASK_007_00_test_notes_colocation.md','docs/reports/REPORT_007_00_test_notes_colocation.md');
files.push('docs/tasks/TASK_008_00_practice_review_linux.md','docs/reports/REPORT_008_00_practice_review_linux.md');
files.push('docs/tasks/TASK_009_00_symmetry_readability.md','docs/reports/REPORT_009_00_symmetry_readability.md');
files.push('docs/tasks/TASK_010_00_code_formatting.md','docs/reports/REPORT_010_00_code_formatting.md');
files.push('docs/tasks/TASK_011_00_pedagogy_catalog.md','docs/reports/REPORT_011_00_pedagogy_catalog.md');
files.push('docs/tasks/TASK_012_00_katex_quantum.md','docs/reports/REPORT_012_00_katex_quantum.md','vendor/katex/README.md');
files.push('docs/tasks/TASK_013_00_organic_chemistry_catalog.md','docs/reports/REPORT_013_00_organic_chemistry_catalog.md');
files.push('docs/tasks/TASK_014_00_inline_formula_scroll.md','docs/reports/REPORT_014_00_inline_formula_scroll.md');
files.push('docs/tasks/TASK_017_00_machine_learning_review.md','docs/reports/REPORT_017_00_machine_learning_review.md');
files.push('docs/tasks/TASK_036_00_lecture_pilot.md','docs/reports/REPORT_036_00_lecture_pilot.md','docs/lib/card-bank/references/lecture-format.md','docs/lib/card-bank/card-bank-authoring/SKILL.md','docs/lib/card-bank/card-bank-review/SKILL.md');
files.push('docs/tasks/TASK_037_00_study_unit_creator.md','docs/reports/REPORT_037_00_study_unit_creator.md','docs/lib/card-bank/README.md','docs/lib/study-unit-creator/SKILL.md','docs/lib/study-unit-creator/references/resume.md','docs/lib/study-unit-creator/references/lecture-format.md','docs/lib/study-unit-creator/references/lecture-method.md');
files.push('docs/tasks/TASK_038_00_study_unit_html.md','docs/reports/REPORT_038_00_study_unit_html.md','docs/lib/study-unit-creator/references/html-export.md');
files.push('docs/tasks/TASK_039_00_lecture_controls.md','docs/reports/REPORT_039_00_lecture_controls.md');
files.push('docs/tasks/TASK_040_00_lecture_format_draft.md','docs/reports/REPORT_040_00_lecture_format_draft.md','docs/tasks/TASK_041_00_mechanics_lecture_pilot.md');
files.push('docs/reports/REPORT_041_00_mechanics_lecture_pilot.md','app/lectures/physics-mechanics-hs-ru.md');
const failures=[];let links=0;

/** Exclude fenced examples using their actual delimiter, preserving inner shorter fences.
 * @param {string} text - Complete UTF-8 Markdown document.
 * @returns {{prose:string,closed:boolean}} Text outside fences and whether the last fence closed.
 */
function fencedProse(text) {
 let fence=null;const prose=[];
 for(const line of text.split(/\r?\n/)){
  const marker=/^(`{3,}|~{3,})(.*)$/.exec(line);
  if(fence){if(marker && marker[1]===fence && !marker[2].trim())fence=null;continue;}
  if(marker){fence=marker[1];continue;}
  prose.push(line);
 }
 return {prose:prose.join('\n'),closed:fence===null};
}
for(const file of files){
 const full=path.join(root,file);const text=fs.readFileSync(full,'utf8');
 if(text.includes('\uFFFD'))failures.push(`${file}: replacement character`);
 if(!/^# .+/m.test(text))failures.push(`${file}: missing heading`);
 const {prose,closed}=fencedProse(text);if(!closed)failures.push(`${file}: unpaired code fence`);
 for(const match of prose.matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)){
  const target=match[1].split('#')[0];if(!target||/^[a-z]+:/i.test(target))continue;links++;
  if(!fs.existsSync(path.resolve(path.dirname(full),decodeURIComponent(target))))failures.push(`${file}: missing ${target}`);
 }
}
const index=JSON.parse(fs.readFileSync(path.join(root,'docs/architecture/ROUTING_INDEX.json'),'utf8'));
const moduleIds=new Set(index.modules.map(m=>m.id));
for(const item of [...index.modules.map(m=>({refs:[m.card]})),...index.capabilities.map(c=>({
 refs:[...c.contracts,...(c.tool ? [c.tool.entry_point.path,...c.tool.verification_refs] : [])],owner:c.owner
}))]){
 if(item.owner&&!moduleIds.has(item.owner))failures.push(`unknown owner ${item.owner}`);
 for(const ref of item.refs)if(!fs.existsSync(path.join(root,ref)))failures.push(`routing missing ${ref}`);
}
console.log(JSON.stringify({documents:files.length,localLinks:links,routingCapabilities:index.capabilities.length,failures},null,2));
if(failures.length)process.exitCode=1;
