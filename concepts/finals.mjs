const book='Fraunces,Georgia,serif', roman='"Bodoni Moda",Georgia,serif', sans='"Libre Franklin",Arial,sans-serif', technical='"Space Grotesk",Arial,sans-serif'
export const finals=[
 ['Afterglow','f5ecd8','1d2d37','9d391d','Anton,Impact,sans-serif',0,'A wide Alpine travel print divides the day shift from the hours spent making software and music.','Set the name as a single skyline. Print the pine silhouettes in the darkest ink and leave the sky unprinted.','After hours in Bern'],
 ['Side B','201d1b','fff1d7','ffa872',book,0,'A record sleeve with playable piano phrases. Each side pairs a few notes with a different part of the portfolio.','Use concentric grooves around a single label. Keep track numbers aligned on the sleeve and on the web.','Two sides of the same day'],
 ['Platform','f8f9f6','131d2b','bd201c',sans,0,'A Swiss departure board for finding a project, a qualification or a personal interest.','Reserve red for the clock hand and the active route. On signage, pair every route number with a written destination.','Departures from Bern'],
 ['Tolerance','102c56','eef5ff','b6dcff','"Barlow Condensed",Arial,sans-serif',0,'A drafting sheet for a modular enclosure. Separate the three vented layers to inspect the stack.','Keep construction lines finer than outlines. Mark conceptual drawings as studies and omit fictitious measurements.','Enclosure study'],
 ['Imprint','eeeae1','201d1c','862d26',roman,0,'A small press catalogue. Each software project has a cover, synopsis and a place on the shelf.','Change the cover pattern with each publication. Keep the title block and spine in the same place across the series.','Collected software'],
 ['Frequency','151615','f4f3eb','ff8653',technical,4,'A sample incident log translated into a field of marks. The visitor can isolate a severity and check its count.','Use orange for selected records. Always accompany the visual field with counts and a plain-language legend.','Reading the incident queue'],
 ['Meridian','10152c','e6eaff','f2cc89',roman,0,'A celestial atlas for navigating between security, software and music. The star positions are illustrative.','Use a single bright star to locate each chapter. Keep the chart outside the text column.','A map of my work'],
 ['Bund','f3eee2','22251f','853721','"Archivo Narrow",Arial,sans-serif',0,'A Bern newspaper with a woodcut skyline and a lead story the reader can change.','Use paired rules below the masthead. Keep article titles in a narrow face and set long passages in the body font.','One query across tenants'],
 ['Dispatch','f8eacd','451b1a','962f24','Caveat,cursive',0,'Personal correspondence from Bern. Turn the postcard over for a note from the riverbank.','Keep the handwriting for the signature and short greetings. Use plain body type for addresses and contact details.','Greetings from the Aare'],
 ['Stillwater','e4e7df','192f28','335d46',book,0,'A quiet triptych of forest prints. Each panel opens a chapter about the person behind the work.','Keep the three prints at equal widths with a narrow paper gap. Crop a single panel for vertical stationery.','A life in three chapters']
]
const draw=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const {sin,cos,round,PI}=Math
export function printArt(id,paper,ink,accent){
 let seed=23471
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const path=(d,c=ink)=>`<path d="${d}" fill="${c}"/>`
 const line=(d,c=ink,w=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
 const dot=(x,y,r,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const ring=(r,c=ink,w=1)=>`<circle cx="400" cy="250" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const rotate=(a,s)=>`<g transform="rotate(${a} 400 250)">${s}</g>`
 const tree=(x,y,h,c)=>`<use href="#fir" transform="translate(${x} ${y}) scale(${h/100})" fill="${c}"/>`
 const forest=(level,c,scale)=>draw(180,i=>{
   const x=round(i*4.5), y=round(level+25*sin(x/92)+14*cos(x/53))
   return tree(x,y,round(scale*(.3+rand())),c)
 })+path('M0 520'+draw(161,i=>`L${i*5} ${round(level+25*sin(i*5/92)+14*cos(i*5/53)-3)}`)+'V520Z',c)
 const mountain=(y,c,j)=>path('M0 510'+draw(201,i=>`L${i*4} ${round(y+37*sin(i/17+j)+25*cos(i/8-j)+10*sin(i/3)+rand()*10)}`)+'V510Z',c)
 const fir='<defs><path id="fir" d="M0 -100L-6 -74 -3 -76 -10 -58 -6 -61 -14 -42 -9 -45 -17 -23 -12 -27 -22 0H22L13 -26 18 -23 9 -46 14 -42 6 -62 10 -59 3 -76 6 -74Z"/></defs>'
 const sky=dot(565,174,85,'#df582f')+mountain(250,'#e6a165',1)+mountain(290,'#c55b39',4)+mountain(330,'#794041',6)+forest(399,'#36404a',53)+forest(464,'#192e39',94)
 let art
 switch(id){
 case 21:art=fir+sky+line('M0 117L800 262M0 120L800 265',ink,1.5)+line('M319 177v25m-16 0h32',ink,3)+path('M301 203h36l6 26-8 8h-32l-8-8Z')+path('M304 207h12v13h-15Zm16 0h14l3 13h-17Z',paper);break
 case 22:art=dot(400,250,247,'#090909')+draw(94,i=>ring(92+1.6*i,i%13?'#49443f':'#92836f',.65))+draw(80,i=>rotate(24+i*.55,line('M400 10V152M400 348V490',`rgba(255,250,235,${sin(i/80*PI)*.15})`,2)))+dot(400,250,89,accent)+ring(78,paper)+path('M342 230Q400 147 458 230Z',paper)+dot(400,250,8,paper)+draw(5,i=>line(`M366 ${276+i*5}h68`,paper,2));break
 case 23:art=dot(400,250,244,ink)+dot(400,250,234,paper)+draw(60,i=>rotate(i*6,line('M400 24v'+(i%5?18:53),ink,i%5?4:14)))+rotate(306,line('M400 284V111',ink,22))+rotate(58,line('M400 283V56',ink,15))+rotate(167,line('M400 285V82',accent,5)+dot(400,88,21,accent))+dot(400,250,10,accent);break
 case 24:art=draw(4,i=>line(`M${[132,385,660,410][i]} 24V480`,accent))+draw(3,i=>`<g class="layer" transform="translate(0 ${i*-107+216})">`+path('M120 136 385 24 680 127V162L411 278 120 172Z',paper)+line('M120 136 385 24 680 127V162L411 278 120 172ZM120 136 411 242 680 127M411 242V278',ink,2.5)+line('M161 136 385 42 638 128 411 222Z',accent)+draw(12,k=>line(`M${245+k*16} ${115-k*6.6}l120 43`,ink,4))+draw(16,k=>line(`M${446+k*12} ${236-k*5.15}v15`,accent,3))+'</g>');break
 case 25:art=draw(44,i=>rotate(i*4.1,`<ellipse cx="400" cy="250" rx="225" ry="82" fill="none" stroke="${ink}" stroke-width="2"/>`))+dot(400,250,52,accent);break
 case 26:art=draw(400,i=>dot(20+i%25*31.5,16+Math.floor(i/25)*31,8,i%7?ink:accent));break
 case 27:art=draw(650,()=>dot(round(rand()*800),round(rand()*500),(.25+rand()**5*1.4).toFixed(2)))+draw(5,i=>ring(48+i*48,'#515875'))+draw(24,i=>rotate(i*15,line('M400 10V24','#8b93ad')))+line('M106 266L231 120 300 174 482 90 650 210 520 384 417 343 300 174',accent,1.5)+[[106,266],[231,120],[300,174],[482,90],[650,210],[520,384],[417,343]].map(([x,y])=>`<g transform="translate(${x} ${y})">${path('M0 -19 3 -3 19 0 3 3 0 19 -3 3 -19 0 -3 -3Z',accent)}${dot(0,0,4)}</g>`).join('');break
 case 28:art=dot(545,150,101,accent)+draw(46,i=>line(`M0 ${64+i*7}h800`,paper,3))+draw(24,i=>{
 const y=230+round(rand()*84)
 return `<g transform="translate(${i*35} ${y})">${path('M0 144V0L18 -31 35 0V144Z')}${draw(4,j=>line(`M9 ${14+j*20}v10m15 -10v10`,paper,5))}</g>`})+path('M269 400V190H303Q299 121 362 95L376 22 390 95Q454 121 449 190H483V400Z')+draw(13,i=>line(`M${283+i*15} 212V361`,paper,5))+draw(6,i=>line(`M${321+i*22} 147v36`,paper,7))+line('M269 198H483M269 310H483',paper,6)+path('M0 355H800V500H0Z')+draw(6,i=>path(`M${i*144-20} 500v-30a60 60 0 0 1 120 0v30Z`,paper))+line('M0 374H800M0 386H800',paper,3);break
 case 29:art=fir+dot(217,134,68,'#e7a74b')+mountain(228,'#aec3af',2)+mountain(280,'#6e9994',5)+forest(364,'#356566',84)+path('M0 190H800V375H0Z','#293f45')+draw(5,i=>path(`M${i*168-8} 380V294a72 72 0 0 1 144 0V380Z`,'#8fb5a5'))+line('M0 199H800M0 206H800',paper,2)+draw(52,i=>line(`M${i*16} 190v-19`,'#293f45',2))+line('M0 171H800','#293f45',3)+path('M0 371Q291 288 800 391V500H0Z','#448685')+draw(122,()=>line(`M${round(rand()*800)} ${round(388+rand()*110)}h${round(rand()*40)}`,paper,1.6))+path('M0 315Q275 372 415 500H0Z','#17373a');break
 case 30:art=fir+dot(400,193,54,'#bd563e')+mountain(258,'#bac1ae',4)+forest(296,'#8c9d89',49)+forest(364,'#526c5c',101)+forest(465,'#2c493e',169)+forest(521,ink,209);break
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" aria-hidden="true">${art}</svg>`
}

export function candidate(html,id,name,art){
 const title='<h1 id="name" translate="no">Luca <span>Ramseyer</span></h1>'
 const role='<p class="role">Cyber Defense Analyst &nbsp; / &nbsp; Bern, Switzerland</p>'
 const plate=`<img class="print" src="${name}.svg" width="800" height="500" alt="">`
 const routes=[
 ['raml-kql','Raml KQL','I run one query across Microsoft Sentinel workspaces and get a single table back.'],
 ['msg','msg-viewer','I built a way to read Outlook attachments locally, with remote images off by default.'],
 ['cats','CatKai Breeder','I built a coat colour calculator and a record book for cat breeders.'],
 ['health','Lram Health','I log my strength training on Apple Watch and keep my health data on my iPhone.'],
 ['bench','The workbench','When something breaks, I model a replacement in CAD and print it at home.'],
 ['music','At the piano','I play film themes and quiet pieces. Try a few notes on my keyboard.'],
 ['experience','Experience','From a systems apprenticeship to cyber defence at isolutions AG.'],
 ['contact','Contact','Send me an email or find me on GitHub and LinkedIn.']]
 const link=i=>`<a class="jump" href="#${routes[i][0]}">${routes[i][1]} <span aria-hidden="true">↗</span></a>`
 const select=(labels)=>`<div class="choices" role="group" aria-label="Choose a view">${labels.map((label,i)=>`<button type="button" aria-pressed="${i===0}" data-view="${i}">${label}</button>`).join('')}</div>`
 const views=(items)=>`<div aria-live="polite" class="views">${items.map((item,i)=>`<div data-panel="${i}" ${i?'hidden':''}>${item}</div>`).join('')}</div>`
 const stories=ids=>views(ids.map(i=>`<p>${routes[i][2]}</p>${link(i)}`))
 const board=(ids)=>ids.map(i=>`<a href="#${routes[i][0]}"><b>0${i+1}</b><span>${routes[i][1]}</span><small>${['Desktop','Browser','Mobile','Watch','CAD','Music','CV','Email'][i]}</small>↗</a>`).join('')
 const openings={
  21:`${title}${plate}<div class="shift">${role}${select(['On duty','After hours'])}${stories([0,5])}</div>`,
  22:`<div class="sleeve">${plate}</div><div>${role}${title}${select(['A · Work','B · Piano'])}${stories([0,5])}<button type="button" id="listen">▶ Play four notes</button></div>`,
  23:`<div class="station">${art}${title}${role}</div><div class="board">${select(['All stops','Projects','Personal'])}${views([[0,1,2,3,4,5,6,7],[0,1,2,3],[4,5,6,7]].map(board))}</div>`,
  24:`<div>${title}${role}<p>I investigate incidents at work. At home I design and print parts for my projects.</p>${link(4)}</div><figure>${art}<figcaption><label for="separate">Enclosure study · Separate layers</label><input id="separate" type="range" min="0" max="107" value="107"></figcaption></figure>`,
  25:`${title}<div class="shelf">${[0,2,3].map((i,k)=>`<button data-view="${k}" aria-pressed="${k===0}"><span>Vol. 0${k+1}</span><strong>${routes[i][1]}</strong><img alt="" width="800" height="500" src="${['Imprint','Spindle','Harmonic'][k]}.svg"><small>Luca Ramseyer</small></button>`).join('')}</div><div class="colophon">${role}${stories([0,2,3])}</div>`,
  26:`<div>${title}${role}<p>I write detections for Microsoft Sentinel. Filter this sample queue by severity to see what’s left to investigate.</p>${link(0)}</div><figure class="queue"><figcaption>Illustrative incidents <output aria-live="polite">400 of 400</output></figcaption>${plate}${select(['All','Low','Medium','High'])}</figure>`,
  27:`<div>${role}${title}${select(['Security','Software','Music'])}${stories([0,3,5])}</div><figure>${art}</figure>`,
  28:`<div class="dateline">${role}<a href="#experience">Career record ↗</a></div>${title}<div class="leadstory">${plate}<div>${select(['Security','Apps','Workshop'])}${views(['One query, many workspaces','Predicting a kitten’s coat','Printing the missing part'].map((headline,k)=>`<h2>${headline}</h2><p>${routes[k*2][2]}</p>${link(k*2)}`))}</div></div>`,
  29:`<div class="postcard">${views([plate,`<div class="letter"><p>My favourite stretch of the Aare is in Münsingen. It’s where we used to swim when I was a kid.</p><p>These days I work in cyber defence in Bern. I still make time for the piano.</p><a href="mailto:luca@raml.ch">Write back ↗</a></div>`])}<div class="address"><div class="stamp">CH</div>${title}${role}${select(['View front','Read note'])}</div></div>`,
  30:`${title}${role}<nav class="triptych" aria-label="Chapters">${[0,4,5].map((i,k)=>`<a href="#${routes[i][0]}"><span>0${k+1} &nbsp; ${['Analyst','Maker','Pianist'][k]} ↗</span></a>`).join('')}</nav>`
 }
 let result=html.replace(/<section class="intro"[\s\S]*?<\/section>/,`<section class="intro" id="about" aria-labelledby="name">${openings[id]}</section>`)
 .replace('class="cats"','class="cats" id="cats"').replace('class="health"','class="health" id="health"')
 .replace('class="scene workshop"','class="scene workshop" id="bench"')
 .replace(/<article>(\s*<svg[^>]*><use href="#inbox")/,'<article id="msg">$1')
 .replace('In the SOC','Security operations').replace('What I build after work','Independent software')
 .replace('</body>','<script src="finals.js"></script></body>')
 const first={22:'scene music',24:'scene workshop',25:'apps',29:'scene'}
 if(first[id]){
  const section=result.match(new RegExp('<section class="'+first[id]+'"[^>]*>[\\s\\S]*?</section>'))[0]
  result=result.replace(section,'').replace('<section class="desk"',section+'<section class="desk"')
 }
 return result
}
