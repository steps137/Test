/** V6-only synthetic fixture factory; never used by the app or to accept legacy imports. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
/** Retain the two old synthetic math questions as current v6 test data.
 * @returns {string} Complete v6 fixture with explicit Skill and a shared article.
 */
function practice() {
    const names={Вопрос:'Question',Варианты:'Options',Ответ:'Answer',Подсказка:'Hint',Объяснение:'Explanation',Ошибки:'Errors'};
    let source=fs.readFileSync(path.join(__dirname,'fixtures/legacy-v3.md'),'utf8').replace(/\r\n?/g,'\n');
    source=source.replace('adaptive-cards-v3','adaptive-cards-v6').replace(/### (\S+)/g,(_,name)=>'### '+names[name]);
    const header=source.slice(0,source.indexOf('\n---',4));
    for(const [key,value]of Object.entries({subject:'Математика',topic:'Геометрия',education_level:'Школа'}))if(!header.includes(key+':'))source=source.replace('format: adaptive-cards-v6','format: adaptive-cards-v6\n'+key+': '+value);
    source=source.replaceAll('### Question','### Skill\ncalculate | Вычислять геометрическую величину\n### Question').replaceAll('### Explanation','### Theory\nbasics\n### Explanation');
    source=source.replace(/(### Errors\n[\s\S]*?)(?=\n#{1,2} |$)/g,'$1\n### Figures\n[]');
    return source.trim()+'\n# Theory Library\n## basics | Геометрия\n### Body\nСумма углов треугольника равна $180^\\circ$. Площадь равна половине произведения основания на высоту.\n### Figures\n[]\n';
}
module.exports={practice};
