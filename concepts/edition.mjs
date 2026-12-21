const serif = '"Bodoni Moda",Georgia,serif'
const book = 'Fraunces,Georgia,serif'
const grotesk = '"Space Grotesk",Arial,sans-serif'
const franklin = '"Libre Franklin",Arial,sans-serif'
export const edition = [
 ['Massif','101f2b','f6f4e9','e8b681',serif,0,'A night panorama of folded Alpine ridges. Fine copper lines give the landscape depth.','Use the ridge as the bottom third of a talk cover. Keep text clear of the summit and put the venue in the upper right.','Detection engineering in Bern'],
 ['Catalogue','f3f3ee','171914','a82c11',franklin,0,'A project directory with a small printer’s mark and a strict numerical index.','Use a narrow number column on every contents page. Let the title and destination share one baseline.','Selected software and experiments'],
 ['Harmonic','f4e9df','421b28','922f40',serif,0,'A concert programme with an engraved rosette built from intersecting ellipses.','Use the rosette intact on an album sleeve. Crop a quarter of it into the corner of a recital invitation.','Music after the shift'],
 ['Raster','e1fa62','171c12','364706',grotesk,0,'A two-ink screen print. A field of dots resolves into a rippling sheet at reading distance.','Use a single spot colour on uncoated stock. Keep dots at least 0.4 mm across on printed matter.','Tools for analysts'],
 ['Excursions','f6f1e6','253d34','874324',book,4,'An illustrated field journal with three perforated stamps for security, making and music.','Use one stamp on each chapter opener and the full set on the back cover. Leave the perforations visible.','At the workbench in Bern'],
 ['Confluence','073f43','f6f1da','a1e2cc',franklin,0,'A vertical river chart. Closely spaced lines part around small islands of paper.','Run the current down the right third of stationery and keep the address block on the opposite bank.','Where the workspaces meet'],
 ['Adagio','f3f1ed','292727','814124',book,8,'A playable introduction. The keyboard is the first invitation to explore Luca’s life outside security.','Use the stave as a quiet divider between sections. Keep the five lines equally spaced on programmes.','A few notes before work'],
 ['Ledger','121419','f0f1f3','a4b6ff',grotesk,8,'A working notebook for security operations. The opening example shows how separate workspaces become one result.','Use the ruled result table in technical decks. Explicitly label sample data and keep tenant identifiers fictional.','One query across workspaces'],
 ['Spindle','fbebe1','292021','a33316',franklin,0,'An industrial drawing with stacked ellipses inspired by the path of a printer nozzle.','Use the silhouette as a workshop label. Align part numbers with the axis of the object.','From a broken part to a printed case'],
 ['Exlibris','272419','fff5d9','efcb87',serif,0,'A personal bookplate with a rising sun, etched mountains and a double rule.','Centre the bookplate on a title page. Use a single gold foil for the linework and leave generous margins.','Luca Ramseyer of Bern']
]
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const {sin,cos,PI,exp,round}=Math
export function engraving(id,paper,ink,accent){
 const line=(d,c=ink,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const circle=(x,y,r,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const oval=(x,y,rx,ry,angle,c=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${angle} ${x} ${y})" fill="none" stroke="${c}" stroke-width="1.5"/>`
 const curve=fn=>'M'+repeat(161,i=>i*5+' '+round(fn(i*5))+' ')
 const ridges=(n)=>repeat(n,j=>{
   const t=j/n
   return line(curve(x=>420+150*t-285*exp(-((x-546+160*t)**2)/16200)-152*exp(-((x-203-120*t)**2)/14000)+22*sin(x*.026+t*5)+9*cos(.085*x+6*t)+4*sin(.28*x+12*t)),j%8?ink:accent,1.1)
 })
 const keys=repeat(14,i=>`<rect x="${50+i*50}" y="100" width="46" height="300" fill="${ink}"/>`)+repeat(13,i=>[2,6].includes(i%7)?'':`<rect x="${84+i*50}" y="98" width="29" height="178" fill="${paper}"/>`)
 let art
 switch(id){
 case 11:art=circle(664,190,36,accent)+ridges(54);break
 case 12:art=repeat(26,i=>line(`M${80+i*13} 400L${300+i*13} 100H${350+i*13}L${130+i*13} 400Z`,i%3?ink:accent,4));break
 case 13:art=repeat(112,i=>oval(400,250,235,84,i*180/112,accent))+repeat(52,i=>oval(400,250,156,49,i*180/52))+circle(400,250,22,accent);break
 case 14:art=repeat(38,j=>repeat(60,i=>{
  const x=i*13.5,y=j*13.5
  return circle(x,y,(.5+6.6*(.5+.5*sin(x*.022+4*cos(y*.014)+2*sin((x+y)*.012)))).toFixed(1))
 }));break
 case 15:art=repeat(3,i=>`<g transform="translate(${10+i*264} 80) rotate(${[-5,4,-3][i]} 125 170)">
 <rect width="248" height="340" fill="${[ink,accent,'#32566a'][i]}" stroke="${paper}" stroke-width="16" stroke-dasharray="6 8"/>
 <rect x="20" y="20" width="208" height="300" stroke="${paper}" fill="none"/>
 ${[repeat(16,k=>oval(124,145,84,38,k*11,paper)),repeat(14,k=>oval(124,70+k*12,84,28,0,paper)),repeat(12,k=>line(`M42 ${80+k*12}q50 -75 82 0t82 0`,paper,2))][i]}
 <text x="124" y="289" fill="${paper}" text-anchor="middle" font-family="Georgia,serif" font-size="24">${['Security','Workshop','Piano'][i]}</text></g>`);break
 case 16:art=repeat(96,j=>line(curve(x=>j*5.8-30+86*sin(x*.009+j*.025)+49*cos(x*.019-j*.021)+28*sin(j*.1+x*.008)),j%9?accent:ink,j%9?1.2:3));break
 case 17:art=keys;break
 case 18:art=repeat(9,i=>line(`M40 ${50+i*50}H250C410 ${50+i*50} 350 250 500 250H760`,ink,2)+circle(40,50+i*50,8,accent))+circle(740,250,32,accent);break
 case 19:art=repeat(84,i=>oval(400+84*sin(i*.077),76+i*4.2,174+60*cos(i*.11),70,-10,i<43?accent:ink));break
 case 20:art=`<clipPath id="medal"><circle cx="400" cy="250" r="229"/></clipPath><g clip-path="url(#medal)">${repeat(100,i=>line(`M400 230l${round(360*cos(i*PI/50))} ${round(360*sin(i*PI/50))}`,accent))}${circle(400,230,90,paper)}${circle(400,230,68,accent)}<path fill="${paper}" d="M0 350L210 200 310 244 456 132 550 220 800 170V500H0Z"/>${ridges(38)}</g>${oval(400,250,238,238,0,accent)}${oval(400,250,229,229,0,accent)}`;break
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" aria-hidden="true">${art}</svg>`
}

export function compose(html,id,name) {
 const visual=`<img class="plate" src="${name}.svg" alt="" width="800" height="500">`
 const links=[['raml-kql','Raml KQL','Security operations'],['msg','msg-viewer','Local email inspection'],['cats','CatKai Breeder','iOS and Android'],['health','Lram Health','iPhone and Apple Watch'],['bench','Workshop','CAD and 3D printing'],['music','Piano','Play a few notes']]
 const index=(items)=>`<nav class="directory" aria-label="Selected work">${items.map(([target,title,detail],i)=>`<a href="#${target}"><small>0${i+1}</small><span>${title}</span><small>${detail}</small><span aria-hidden="true">↗</span></a>`).join('')}</nav>`
 const title='<h1 id="name" translate="no">Luca <span>Ramseyer</span></h1>'
 const role='<p class="role">Cyber Defense Analyst <span>Bern, Switzerland</span></p>'
 const intro='<p id="focus">I write detections for Microsoft Sentinel and build software for the people investigating incidents.</p>'
 const contact='<div class="reach"><a href="mailto:luca@raml.ch">Email me</a><a href="https://github.com/luca-ramseyer">GitHub</a><a href="https://www.linkedin.com/in/luca-ramseyer/">LinkedIn</a></div>'
 const panel=`<div class="result"><p>Raml KQL <span>Example data</span></p><code>SecurityIncident<br>| summarize Total = count() by Severity</code><table><thead><tr><th>Workspace</th><th>Severity</th><th>Total</th></tr></thead><tbody><tr><td>Alpine</td><td>Medium</td><td>12</td></tr><tr><td>Jura</td><td>Low</td><td>08</td></tr><tr><td>Valais</td><td>High</td><td>03</td></tr></tbody></table><a href="#raml-kql">Explore Raml KQL →</a></div>`
 const layouts={
  11:role+title+visual+intro+contact,
  12:`<div>${title}${role}${intro}${contact}${visual}</div>${index(links)}`,
  13:`${visual}<div>${title}${role}${intro}<a href="#music">At the piano ↓</a></div>`,
  14:title+visual+`<div>${role}${intro}${contact}</div>`,
  15:title+role+`<nav class="stamps" aria-label="Journal chapters">${visual}<a href="#work" aria-label="Security"></a><a href="#bench" aria-label="Workshop"></a><a href="#music" aria-label="Piano"></a></nav>`+intro+contact,
  16:`<div>${role}${title}${intro}${contact}</div>${visual}`,
  17:title+role+intro,
  18:`<div>${role}${title}${intro}${contact}</div>${panel}`,
  19:`<div>${title}${role}${contact}</div>${visual}${index(links.slice(4))}`,
  20:visual+title+role+intro+contact
 }
 let result=html.replace(/<section class="intro"[\s\S]*?<\/section>/,`<section class="intro" id="about" aria-labelledby="name">${layouts[id]}</section>`)
 .replace('class="cats"','class="cats" id="cats"').replace('class="health"','class="health" id="health"')
 .replace('class="scene workshop"','class="scene workshop" id="bench"')
 .replace('<article>\n          <svg viewBox="0 0 144 112" aria-hidden="true"><use href="#inbox"', '<article id="msg">\n          <svg viewBox="0 0 144 112" aria-hidden="true"><use href="#inbox"')
 .replace('In the SOC','Security operations').replace('What I build after work','Independent software')
 const move=(selector,before)=>{
  const block=result.match(new RegExp('<section '+selector+'[\\s\\S]*?</section>'))[0]
  result=result.replace(block,'').replace(before,block+before)
 }
 if([13,17].includes(id)) move('class="scene music"','<section class="desk"')
 if(id===19) move('class="scene workshop"','<section class="desk"')
 if([12,14,16].includes(id)) move('class="apps"','<section class="desk"')
 return result
}
