// Ten prints for the Passage family. Coordinates use a 1000 × 440 sheet.
const prints = [
 ['Viaduct','f8f0db','283433','a9341b','A red train crosses a stone viaduct above a wooded valley.','Align the chapter rules with the railway line. Carry the red carriage colour into the current section.'],
 ['Soundings','faf4e5','163746','216375','A lake steamer passes beneath snow peaks on turquoise water.','Leave a broad strip of lake below the boat. Use the horizon as a divider on letterheads.'],
 ['Belvedere','f7ecdb','352e28','9a3b1c','A red gondola climbs above the evening forest.','Use the arched crop for portrait formats. Keep both cables visible when cropping.'],
 ['Hameau','faf2dd','2d392c','84501d','A steeple and timber chalets rise from a meadow.','Group small illustrations around a tall landmark. Keep the index as quiet as the paper margin.'],
 ['Glacier','f1f3ea','1f3546','315e77','Fractured blue ice and snowy peaks fill three adjacent panels.','Cut one panorama into three equal prints with narrow paper gutters. Preserve the line of the summit.'],
 ['Traverse','f6efda','26352e','9b371d','A yellow post bus rounds a high mountain road.','Repeat the curve of the pass on section dividers. Use yellow only inside the illustration.'],
 ['Vespers','faf1df','28283b','864332','An observatory looks out over the mountains at moonrise.','Keep the night sky inside the print. Set captions and navigation on warm paper.'],
 ['Larch','f7efde','203a32','89431e','A fox stands among golden larches and dark firs.','Use one warm focal detail against a dark foreground. Set the title in the open margin.'],
 ['Regatta','fff5e4','213e46','a73822','A fleet of sailing boats crosses a mountain lake.','Pair a narrow rule with a tall mast. Reserve one red sail for the lead boat.'],
 ['Ascension','f8eedf','3c302e','9c382b','Striped balloons float above the Alps at first light.','Float the balloons above the skyline. Use the largest balloon alone for a square cover.']
]
export const passage=prints.map(([name,paper,ink,accent,scene,use])=>[name,paper,ink,accent,'Fraunces,Georgia,serif',0,scene,use,'Luca Ramseyer in Bern'])
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
export function landscape(id,paper,ink,accent) {
 let seed=id
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const {round,sin,cos}=Math
 const path=(d,c=ink)=>`<path d="${d}" fill="${c}"/>`
 const line=(d,c=ink,w=2)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}"/>`
 const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const at=(x,y,k,content)=>`<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`
 const pine=(x,y,h,c)=>at(x,y,(h/100).toFixed(2),path('M0 -100 -10 -59 -6 -62 -16 -37 -10 -41 -22 -10 -4 -12 -4 0H4V-12L22 -10 10 -41 16 -37 6 -62 10 -59Z',c))
 const ridge=(y,c,phase,trees=0)=>{
  const base=x=>round(y+31*sin(x/105+phase)+18*cos(x/68-phase)+6*sin(x/21)+rand()*5)
  return path('M0 450'+repeat(201,i=>'L'+i*5+' '+base(i*5))+'V450Z',c)+(trees?repeat(144,i=>pine(i*7,base(i*7)+10,round(16+trees*rand()),c)):'')
 }
 const peak=(x,y,k,color,snow)=>at(x,y,k,
   path('M-390 330 -224 194 -181 181 -119 105 -80 91 -13 3 0 0 37 52 61 62 110 128 143 118 186 172 213 184 358 330Z',color)+
   path('M-224 194 -181 181 -119 105 -80 91 -13 3 0 0 37 52 61 62 110 128 66 93 50 99 0 5 6 46 -27 91 -12 82 -60 160 -43 101 -113 173 -88 115 -148 170 -127 132Z',snow)+
   path('M143 118 110 128 61 197 119 154 93 211 145 145 186 172Z',snow))
 const palettes=[
 ['#ebad62','#c6603f','#754138','#3b4c47'],['#aecfc8','#769da6','#416378','#265462'],
 ['#f4b774','#cc7043','#9c4434','#574344'],['#eac680','#ae9669','#647758','#39583c'],
 ['#c6dadc','#94b2c6','#537b96','#36516e'],['#e5ac66','#ba7848','#5d735b','#354e41'],
 ['#886477','#594e6a','#423a5b','#28283b'],['#efba60','#d0832c','#895429','#37513e'],
 ['#eac888','#82b2b0','#548285','#375c69'],['#facf93','#e68e69','#bf614f','#754554']]
 const [far,mid,rock,near]=palettes[id-35]
 const night=id===41
 const snow=night?'#c89e98':'#fffdf5'
 let art=night?path('M0 0H1000V440H0Z','#1c253e')+repeat(130,()=>disk(round(rand()*1000),round(rand()*200),rand()>.9?2:1,paper)):path('M0 0H1000V440H0Z',['#f3d7a8','#d8e8e2','#f6d6ae','#efe0bc','#dce6ec','#f6deba','none','#f3ddb2','#dbeae7','#f6d4ba'][id-35])
 const sunX=[760,260,551,736,322,228,675,445,795,348][id-35]
 art+=disk(sunX,116,night?58:81,night?'#ffdaa2':id===39?'#eab475':'#e86838')
 if(!night) art+=repeat(6,i=>line(`M${round(rand()*850)} ${round(40+rand()*105)}h${65+i*12}`,paper,3))
 art+=ridge(211,far,id)+peak(256+id%4*51,130,1,mid,snow)+peak(680-id%3*64,64+id%4*14,1.12,rock,snow)+ridge(289,near,id/2,24)
 const water=()=>path('M0 284H1000V440H0Z','#48989a')+repeat(126,()=>line(`M${round(rand()*1000)} ${round(291+rand()*150)}h${round(10+rand()*60)}`,rand()>.45?'#a8d4c6':ink,1.6))
 const windows=(n,c)=>repeat(n,i=>path(`M${i*18} 0h12v10h-12Z`,c))
 const house=(x,y,k)=>at(x,y,k,path('M0 0H95V-47H0Z',paper)+path('M-10 -47 20 -70H79L106 -47Z','#a34227')+at(8,-33,1,windows(4,ink))+at(8,-17,1,windows(4,ink))+path('M74 0V-34H87V0Z'))
 const balloon=(x,y,k,c)=>at(x,y,k,path('M-12 0C-135 -137 135 -137 12 0Z',c)+path('M-6 0C-82 -137 82 -137 6 0Z',paper)+path('M-3 0C-31 -137 31 -137 3 0Z',c)+path('M-10 5H10L7 18H-7Z')+line('M-12 0 -8 8M12 0 8 8'))
 switch(id){
 case 35:
  art+=ridge(400,ink,1,68)+repeat(7,i=>at(i*154,249,1,path('M0 201V0H154V201H139V110A62 62 0 0 0 15 110V201Z','#663929')+line('M7 201V109A70 70 0 0 1 147 109V201','#ce8853',5)))+line('M0 246H1000',ink,9)+repeat(4,i=>at(244+i*126,211,1,path('M0 0H119L128 25V30H0Z','#b82f1b')+at(6,6,1,windows(6,paper))+line('M0 21H120',paper,3)))+line('M0 198H1000')+repeat(7,i=>line(`M${i*159+32} 191v55`));break
 case 36:
  art+=water()+at(529,348,1,path('M-170 -10H166L140 13H-136Z')+path('M-128 -10V-37H106V-10ZM-78 -37V-61H68V-37Z',paper)+at(-115,-29,1,windows(12,ink))+at(-63,-55,1,windows(7,ink))+path('M-22 -61 -29 -100H-5L0 -61Z','#c7452a')+line('M-29 -100H-5',ink,7)+line('M90 -37V-117M-124 -36L90 -112 146 -12',ink,1.6)+path('M90 -114h32l-32 18Z','#cb321e'))+line('M0 372H384M230 382H462',paper,3);break
 case 37:
  art+=ridge(411,ink,1,76)+line('M0 13 1000 166M0 20 1000 173',ink,3)+at(480,90,1,line('M-20 -3 20 3M0 1V55H-27',ink,6)+path('M-49 57H49L66 126 45 144H-45L-66 126Z','#b52716')+path('M-41 66H41L51 109H-51Z')+line('M-17 65V112M17 65V112',paper,3)+line('M-11 127H11M0 116V138',paper,6));break
 case 38:
  art+=ridge(327,'#bdac5b',4)+house(236,322,.86)+house(355,341,1.3)+house(592,318,.88)+house(678,358,1.3)+path('M499 329V205H547V329Z',paper)+path('M489 205 523 98 557 205Z')+disk(523,228,13,ink)+line('M523 218V229L530 232',paper,2)+ridge(413,near,2,38);break
 case 39:
  art+=peak(498,22,1.53,'#375675',paper)+path('M0 310 245 387 594 246 504 351 886 266 637 408 1000 340V440H0Z','#b3d2de')+path('M0 350 216 408 431 335 379 389 600 349 438 427 810 361 702 430 1000 363V440H0Z',paper);break
 case 40:
  art+=ridge(312,'#9b9d57',2)+line('M0 452Q300 347 690 387C982 411 928 310 654 327S208 317 359 272',paper,28)+at(588,296,1,path('M0 0H99L109 20V34H0Z','#f9b62c')+at(7,5,1,windows(5,ink))+disk(17,34,8,ink)+disk(90,34,8,ink)+line('M0 24H108','#c34626',3));break
 case 41:
  art+=path('M0 440 411 273 551 266 1000 440Z','#111d2c')+path('M424 278V206A66 66 0 0 1 556 206V278Z',paper)+path('M490 140Q414 184 486 205H556V278H490Z','#af8790')+line('M424 207H556M454 189 415 119',ink,13)+at(437,229,1,windows(6,ink));break
 case 42:
  art+=ridge(338,'#eeb858',2)+repeat(26,i=>pine(round(rand()*1000),380,round(90+rand()*190),i%3?near:'#b86825'))+ridge(404,ink,1)+at(466,414,1,path('M0 0 -21 -31 -73 -36 -116 -72 -64 -58 -9 -58 12 -81 16 -105 29 -91 50 -92 62 -107 61 -83 78 -70 42 -58 33 0H26L19 -29 8 0Z','#ed732d')+path('M-116 -72 -75 -62 -85 -47Z',paper)+disk(48,-80,3,ink));break
 case 43:
  art+=water()+[ [203,351,.6],[492,383,1.15],[745,331,.48] ].map(([x,y,k],i)=>at(x,y,k,path('M-84 0H83L61 16H-57Z')+line('M0 0V-157',ink,3)+path('M-7 -144 -7 -10H-76Z',i===1?accent:paper)+path('M8 -118 61 -10H8Z',paper))).join('');break
 case 44:
  art+=ridge(421,ink,2,71)+balloon(186,188,.8,ink)+balloon(467,157,1.4,accent)+balloon(788,99,.6,near);break
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 440" aria-hidden="true">${art}</svg>`
}
