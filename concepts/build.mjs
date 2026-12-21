import {readFileSync,writeFileSync,mkdirSync,cpSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {edition,engraving,compose} from './edition.mjs'
import {finals,printArt,candidate} from './finals.mjs'
import {side,sideArt,withSidebar} from './side.mjs'
import {passage,landscape} from './passage.mjs'
import designs from './designs.mjs'
import { artwork } from './art.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read = path => readFileSync(path,'utf8')
const site = file => read('../site/'+file)
mkdirSync('book',{recursive:true})
const write = (file,data) => writeFileSync('book/'+file,data)
for (const item of ['fonts','assets','tokens','base.css','styles.css','piano.js'])
  cpSync('../site/'+item,'book/'+item,{recursive:true})
cpSync('type','book/type',{recursive:true})
cpSync('edition.css','book/edition.css')
cpSync('previews','book/previews',{recursive:true})
cpSync('layout.css','book/layout.css')
const sprites = ['icons','projects'].map(name=>site('assets/'+name+'.svg')
  .replace('<svg ','<svg aria-hidden="true" style="position:absolute;width:0;height:0" ')).join('')
const page = (title,body,css='') => `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Luca Ramseyer</title>
<link rel="stylesheet" href="fonts/fonts.css"><link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="base.css"><link rel="stylesheet" href="book.css">${css}
<body><main class="wrap">${body}</main></body></html>`
cpSync('book.css','book/book.css')
const luminance = hex => hex.slice(1).match(/../g).reduce((sum,s,i)=>{
  const n=parseInt(s,16)/255
  return sum+[.2126,.7152,.0722][i]*(n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
},.05)
assert.equal(finals.length,10)
for(const file of ['finals.css','finals.js','side.css','side.js']) cpSync(file,'book/'+file)
const gallery = [...designs,...edition,...finals,...side,...passage].map(([name,b,f,a,font,r,direction,use,sample],index)=>{
 const id=index+1
 const label=String(id).padStart(2,'0')+' / '+name
 const [paper,ink,accent]=[b,f,a].map(v=>'#'+v)
 const dark=luminance(paper)<luminance(ink)
 const contrast=c=>Math.max(luminance(c)/luminance(paper),luminance(paper)/luminance(c))
 assert(contrast(accent)>=4.5 && contrast(ink)>=7,name)
 const art=(id>34?landscape:id>30?sideArt:id>20?printArt:id>10?engraving:artwork)(id,paper,ink,accent)
 const illustrated = id===32 || id>34
 const printFile = name+'.webp'
 const dimensions = ['Ascension','Passage'].includes(name)?'width="1900" height="828"':'width="1902" height="827"'
 let bannerArt = art
 if(illustrated){
   const data=readFileSync('prints/'+printFile)
   write(printFile,data)
   // Keep exported banners self-contained when moved outside the portfolio.
   bannerArt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 360"><image width="576" height="360" href="data:image/webp;base64,${data.toString('base64')}"/></svg>`
 }
 const logo=site('assets/monogram.svg').replace(/<style>.*<\/style>/,'')
   .replace('#191C1E',ink).replace('#C52432',accent).replace('#FAFAF8',paper)
 write(name+'.svg',art)
 write(name+'-LR.svg',logo)
 const face=font.split(',')[0].replaceAll('"','')
 const file=face.toLowerCase().replaceAll(' ','-')
 const tokens=(id>10?`@font-face {font-family:"${face}";src:url(type/${file}.woff2) format("woff2");font-display:swap;font-weight:100 900}
`:'')+`@media screen {
 :root {
  color-scheme: ${dark?'dark':'light'};
  --paper:${paper};
  --ink:${ink};
  --accent:${accent};
  --sans:'Schibsted Grotesk',Arial,sans-serif;
  --display:${font};
  --weight:${font.includes('sans')?600:400};
  --radius-ui:${r}px;
  --radius-panel:${r}px;
  --body:var(--ink);
  --surface:var(--paper);
  --red:var(--accent);
  --red-deep:var(--accent);
  --pine:var(--ink);
  --stone:var(--ink);
  --muted:color-mix(in srgb,var(--ink) 80%,var(--paper));
  --line:color-mix(in srgb,var(--ink) 24%,var(--paper));
  --mist:color-mix(in srgb,var(--ink) 7%,var(--paper));
  --well:var(--mist);
 }
}`
 if(id>10){
   const fontData=readFileSync('type/'+file+'.woff2').toString('base64')
   const svg=(width,content)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="500" viewBox="0 0 ${width} 500"><rect width="100%" height="100%" fill="${paper}"/>${content}</svg>`
   write(name+'-avatar.svg',svg(500,logo.replace('width="64" height="36"','x="90" y="160" width="320" height="180"')))
   write(name+'-banner.svg',svg(1500,`<style>@font-face{font-family:Display;src:url(data:font/woff2;base64,${fontData})}</style>
     <text x="280" y="236" fill="${ink}" font-family="Display,serif" font-size="80">Luca Ramseyer</text>
     <text x="284" y="304" fill="${accent}" font-family="Arial,sans-serif" font-size="30">Cyber Defense Analyst · Bern</text>
     ${bannerArt.replace('<svg ','<svg x="910" y="70" width="576" height="360" ')}`))
 }
 write(name+'.css',tokens)
 const css=`<link rel="stylesheet" href="${name}.css">`
 let portfolio=site('index.html').replace('</head>',css+'<link rel="stylesheet" href="layout.css"></head>')
   .replace(/<link rel="preload"[^>]*>/,'')
   .replace('<body id="top">',`<body id="top" class="d${id}">${sprites}`)
   .replaceAll(/assets\/(icons|projects)\.svg#/g,'#')
   .replace('./assets/monogram.svg',name+'-LR.svg')
   .replace(/<img src="\.\/assets\/alps.svg"[^>]*>/,art)
   .replace('<title>',`<title>${name} · `)
   .replace('<a href="#top">Back',`<a href="index.html">All designs</a><a href="${name}-guide.html">Brand guide</a><a href="#top">Back`)
 if(id>10) {
   portfolio=id>30?withSidebar(portfolio,id,name):id>20?candidate(portfolio.replace('href="layout.css"','href="finals.css"'),id,name,art):compose(portfolio.replace('href="layout.css"','href="edition.css"'),id,name)
   if(id>34){
     const next=passage[(id-34)%passage.length][0]
     portfolio=portfolio.replace('class="d'+id+'"','class="passage d'+id+'"')
       .replace('<a href="index.html">All designs',`<a href="Passage.html">Original 32</a><a href="${next}.html">Next · ${next} →</a><a href="index.html">All designs`)
   }
   if(illustrated){
     const alt = id===32?'A red cable car above a sunlit valley in the Swiss Alps.':direction
     portfolio=portfolio.replace(/<div class="ridge"><img [^>]*>/,`<div class="ridge"><img ${dimensions} fetchpriority="high" alt="${alt}" src="${printFile}">`)
     assert(portfolio.includes(printFile))
   }
   for(const [,target] of portfolio.matchAll(/<a [^>]*href="#([^"]+)"/g)) assert(portfolio.includes(`id="${target}"`),name+target)
 }
 assert((id>10||portfolio.includes(art))&&portfolio.includes(sprites)&&portfolio.includes('id="music"'))
 write(name+'.html',portfolio)
 const swatches=['Paper','Ink','Accent'].map((role,i)=>{
   const color=[paper,ink,accent][i]
   return `<div style="background:${color};color:${i?paper:ink}">${role}<br>${color}</div>`
 }).join('')
 write(name+'-guide.html',page(name+' guide',`
 <nav><a href="index.html">All designs</a><a href="${name}.html">Open portfolio</a></nav>
 <div class="cover"><div><img width="80" height="45" src="${name}-LR.svg" alt="LR"><h1>${name}</h1><p>${direction}</p></div>${illustrated?`<img ${dimensions} src="${printFile}" alt="">`:art}</div>
 <section><h2>Colour</h2><div><div class="swatches">${swatches}</div>
 <p>Use paper for the canvas and ink for reading. Keep accent for the focal detail, focus rings and primary actions. Ink and accent reach ${contrast(ink).toFixed(1)} and ${contrast(accent).toFixed(1)} to one against paper. Use paper lettering on accent.</p></div></section>
 <section><h2>Signature</h2><div><img src="${name}-LR.svg" width="128" height="72" alt="LR monogram with Swiss cross">
 <p>Keep the LR and cross together. Leave one cross width clear on every side. Minimum width 44 px or 12 mm. Use the original proportions on plain paper. For a square avatar, centre it at 64% width. Keep artwork separate.</p></div></section>
 <section><h2>Typography</h2><div><h3>${sample}</h3><p>${face.replace('var(--sans)','Schibsted Grotesk')} for titles. Use 48–96 px on covers and 32 px for section headings. Set Schibsted Grotesk body text at 16/24 and captions at 14/20. Keep paragraphs below 64 characters per line.</p></div></section>
 <section><h2>Layout and controls</h2><div><a class="btn btn-primary" href="mailto:luca@raml.ch">Email me</a>
 <p>Use a 4 px unit. Space related items by 8 or 16 px and sections by 48 or 64 px. Use 20 px mobile margins and a 1168 px desktop maximum. Controls are 48 px tall with ${r} px corners. Underline text links and outline keyboard focus by 3 px. Keep colour changes under 200 ms and respect reduced motion.</p></div></section>
 <section><h2>Voice</h2><p>Write in the first person. Start with the task, explain what changed and name the tool. Use Swiss place names and British spelling. Spell out security operations centre for a general audience. Keep client names and incident data out of examples.</p></section>
 <section><h2>Applications</h2><div><p>${use}</p>
 ${id>10?`<img class="proof" src="${name}-banner.svg" width="1500" height="500" alt="Profile header for Luca Ramseyer, Cyber Defense Analyst in Bern"><nav><a download href="${name}-banner.svg">Profile banner</a><a download href="${name}-avatar.svg">Avatar</a></nav>`:`<div class="banner"><div><strong>Luca Ramseyer</strong><br>Cyber Defense Analyst · Bern</div>${art}</div>`}
 <p>For a 1500 × 500 profile header, keep the name inside the central two thirds and the lower left free for the avatar. On slides, use one illustration per cover and a single claim per slide. For A4, use 20 mm margins, black body text at 11 pt and a 24 pt title. Sign email with name, role and luca@raml.ch in plain text.</p></div></section>
 <nav><a download href="${name}.css">CSS tokens</a><a download href="${name}-LR.svg">LR logo</a>${illustrated?`<a download href="${printFile}">Illustration (WebP)</a>`:''}<a download href="${name}.svg">${illustrated?'Original vector study':'Vector artwork'}</a><a href="fonts/OFL-SchibstedGrotesk.txt">Body font licence</a>${id>10?`<a href="type/${file}.txt">Display licence</a><a download href="type/${file}.woff2">Display font</a>`: ''}</nav>`,css))
 return `<article><a href="${name}.html"><img width="1280" height="800" loading="lazy" src="previews/${name}.png" alt=""><h2>${label}</h2></a><p>${direction}</p><a href="${name}-guide.html">Brand guide</a></article>`
})
write('index.html',page('Portfolio studies',`<h1>Luca Ramseyer</h1><p>Passage variations 35–44. Compare with <a href="Passage.html">32 Passage</a> or browse <a href="#sidebar">31–34</a> · <a href="#third">21–30</a> · <a href="#second">11–20</a> · <a href="#original">01–10</a></p><div class="gallery">${gallery.slice(34).join('')}</div><h2 id="sidebar">Sidebar studies 31–34</h2><div class="gallery">${gallery.slice(30,34).join('')}</div><h2 id="third">Studies 21–30</h2><div class="gallery">${gallery.slice(20,30).join('')}</div><h2 id="second">Studies 11–20</h2><div class="gallery">${gallery.slice(10,20).join('')}</div><h2 id="original">First collection</h2><div class="gallery">${gallery.slice(0,10).join('')}</div>`))
