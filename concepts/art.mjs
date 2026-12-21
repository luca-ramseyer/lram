const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('')
export function artwork(id, paper, ink, accent) {
 const path = (d, fill=ink) => `<path d="${d}" fill="${fill}"/>`
 const line = (d,w=2,c=ink) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
 const dot = (x,y,r,c=accent) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const drawings = [
 dot(417,119,92)+path('M0 325 113 176 163 208 270 64 335 151 373 134 484 258 536 223 640 317V400H0Z')+
 path('M113 176 83 257 116 225 132 249 163 208ZM270 64 190 242 247 185 231 259 316 155 335 151ZM373 134 342 218 385 189 440 240Z',paper)+
 path('M0 366 206 313 333 350 640 262V400H0Z',accent)+line('M0 380 225 352 330 369 640 318',4,paper),
 repeat(45,i=>{const x=i*14+12,h=6+Math.abs(Math.cos(i*1.2))*145*Math.exp(-((i-26)**2)/65)+13*Math.sin(i*.4)**2;return line(`M${x} ${200-h}v${2*h}`,6,i>=23&&i<=29?accent:ink)})+line('M376 0V400',1,accent)+dot(376,20,8),
 path('M220 0H420V100H640V300H420V400H220V300H0V100H220Z',accent),
 repeat(23,i=>line(`M-10 ${8+i*12}C240 ${-120+i*12} 350 ${300+i*12} 660 ${117+i*12}`,5,i%6?accent:ink))+dot(202,172,30,paper)+dot(202,172,16,ink)+dot(400,278,28,paper)+dot(400,278,14),
 repeat(10,i=>path(`M${i*64} 50h60v300h-60Z`,i===6?accent:ink))+[1,2,4,5,6,8,9].map(i=>path(`M${i*64-22} 48h40v190h-40Z`,paper)).join(''),
 line('M320 0V400M60 200H580',1)+repeat(8,i=>`<g transform="translate(0 ${i*-30})"><path d="M100 292 320 204 540 292 320 380Z M212 292 320 335 428 292 320 249Z" fill-rule="evenodd" fill="${i===7?accent:paper}" stroke="${ink}" stroke-width="3"/></g>`),
 repeat(3,i=>line(`M52 ${56+144*i}H168C308 ${56+144*i} 228 200 392 200H600`,24)+dot(52,56+144*i,36))+dot(580,200,56)+dot(580,200,25,paper),
 repeat(23,i=>{let h=38+(i*37)%56;return path(`M${i*29} 320v-${h}l14 -20 14 20v${h}Z`)+line(`M${i*29+10} 298v-26`,5,paper)})+path('M240 320V170H264Q264 114 300 102L310 40 320 102Q356 114 356 170H380V320Z',accent)+line('M260 184H360M288 140V164M310 130V164M332 140V164',6,paper)+repeat(5,i=>line(`M0 ${332+10*i}H640`,2)),
 repeat(6,i=>`<circle cx="320" cy="200" r="${30+i*32}" stroke="${ink}" fill="none"/>`)+repeat(60,i=>`<path transform="rotate(${i*6} 320 200)" d="M320 10v${i%5?6:16}" stroke="${ink}" stroke-width="2"/>`)+line('M0 200H640M320 0V400M320 200L470 84',2)+dot(430,115,14)+dot(320,200,6),
 repeat(9,i=>`<g transform="translate(${i*12} ${96-i*10})"><path fill-rule="evenodd" stroke="${paper}" stroke-width="3" fill="${i===8?ink:accent}" d="M44 0h80v202h112v72H44ZM250 0h144a94 94 0 0 1 44 177l68 97h-96l-58-87h-22v87h-80ZM330 68v54h56a27 27 0 0 0 0-54Z"/></g>`)
 ]
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" aria-hidden="true">${drawings[id-1]}</svg>`
}
