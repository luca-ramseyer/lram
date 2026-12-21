import {artwork} from './art.mjs'
import {printArt} from './finals.mjs'
import {engraving} from './edition.mjs'

export const side=[
 ['Bearing','0b2420','e9f4df','bef178','"Space Grotesk",Arial,sans-serif',4,'Perimeter revisited with a numbered left index and a bearing chart. A lime marker follows the section in view.','Keep the chapter index on a dark green strip. Use the target marker beside the current chapter on slides.','Security operations in Bern'],
 ['Passage','f8f1df','263536','a2371e','Fraunces,Georgia,serif',0,'A narrow contents column beside a Swiss travel print. The sidebar doubles as a running table of contents.','Keep the illustration wide. Put chapter numbers in the outer margin and use red for the current entry.','Notes from the Bernese Alps'],
 ['Recto','faf9f4','181816','b72a1b','Anton,Arial,sans-serif',0,'A poster with the index on the right. A vermilion strip holds the navigation and the opening page leads with the name.','Give the right sixth of a cover to the section list. Keep the display face for short names and headlines.','Luca Ramseyer'],
 ['Shelf','191b2a','f8f1e7','dfbcf4','"Bodoni Moda",Georgia,serif',0,'A personal library with a profile in the margin and illustrated entries for the work.','Use one small engraving per entry. Align each title with its format and separate the rows with a hairline.','Selected software']
]

export function sideArt(id,paper,ink,accent) {
 if(id===31) return artwork(9,paper,ink,accent)
 if(id===32) return printArt(21,paper,ink,accent)
 if(id===33) return engraving(14,paper,ink,accent)
 return engraving(13,paper,ink,accent)
}

export function withSidebar(html,id,name) {
 const sections=[['about','Overview'],['work','Security'],['apps','Apps'],['bench','Workshop'],['music','Piano'],['experience','Experience'],['certifications','Education'],['contact','Contact']]
 const menu=sections.map(([key,label],i)=>`<a href="#${key}" ${i===0?'aria-current="location"':''}><span aria-hidden="true">0${i+1}</span>${label}</a>`).join('')
 const library=[['raml-kql','Raml KQL','Desktop',name],['cats','CatKai Breeder','Mobile','Spindle'],['health','Lram Health','Apple Watch','Confluence']]
 const shelf=`<div class="library">${library.map(([key,title,format,image])=>`<a href="#${key}"><img width="800" height="500" alt="" src="${image}.svg"><span>${title}</span><small>${format}</small>↗</a>`).join('')}</div>`
 return html.replace('href="layout.css"','href="side.css"')
 .replace(/<nav aria-label="Primary">[\s\S]*?<\/nav>/,`
 <button hidden aria-expanded="false" aria-controls="chapters">Sections</button>
 <nav id="chapters" aria-label="Portfolio sections">${menu}</nav>
 <a class="mail" href="mailto:luca@raml.ch">Email Luca ↗</a>`)
 .replace('class="apps"','class="apps" id="apps"').replace('class="scene workshop"','class="scene workshop" id="bench"')
 .replace('class="cats"','class="cats" id="cats"').replace('class="health"','class="health" id="health"')
 .replace('In the SOC','Security operations').replace('What I build after work','Independent apps')
 .replace(/<div class="ridge"[\s\S]*?<\/div>/,id===34?shelf:`<div class="ridge"><img width="800" height="500" alt="" src="${name}.svg"></div>`)
 .replace('</body>','<script src="side.js"></script></body>')
}
