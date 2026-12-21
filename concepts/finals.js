const opening = document.querySelector('.intro')
const choices = opening.querySelectorAll('[data-view]')
const panel = opening.querySelectorAll('[data-panel]')
const listen = document.querySelector('#listen')
const queue = opening.querySelector('.queue')
const layers = document.querySelector('#separate')
let side = 0

if (queue) {
  const field = document.createElement('div')
  field.className = 'field'
  field.setAttribute('aria-hidden', 'true')
  for(let i=0;i<400;i++){
    const mark=document.createElement('i')
    mark.dataset.severity = i%7 === 0 ? 3 : i%3 === 0 ? 2 : 1
    field.append(mark)
  }
  queue.querySelector('img').replaceWith(field)
}
choices.forEach((button,index)=>button.addEventListener('click',()=>{
  side=index
  opening.dataset.active=index
  choices.forEach(item=>item.setAttribute('aria-pressed',item===button))
  panel.forEach((item,i)=>item.hidden=i!==index)
  if(queue){
    let count=0
    queue.querySelectorAll('i').forEach(mark=>{
      const match=!index||Number(mark.dataset.severity)===index
      mark.classList.toggle('dim',!match)
      if(match) count++
    })
    queue.querySelector('output').value=count+' of 400'
  }
}))
if (layers) layers.addEventListener('input',()=>{
  opening.querySelectorAll('.layer').forEach((layer,i)=>{
    layer.setAttribute('transform','translate(0 '+(109+(1-i)*layers.value)+')')
  })
})
if(listen){
  const keys=document.querySelectorAll('.keyboard button')
  listen.hidden=!keys.length
  listen.addEventListener('click',()=>{
    const melody=side?[9,7,4,2]:[0,4,7,12]
    listen.disabled=true
    keys[melody[0]].click()
    melody.slice(1).forEach((key,i)=>setTimeout(()=>keys[key].click(),(i+1)*300))
    setTimeout(()=>{
      listen.disabled=false
      const message=document.querySelector('#audio-error').textContent
      if(message) listen.textContent=message
    },1200)
  })
}

// Set the station clock to Bern time when the page opens.
const hands = document.querySelectorAll('.station svg > g')
if (hands.length) {
  const [hour,minute,second] = new Intl.DateTimeFormat('en-GB',{
    timeZone:'Europe/Zurich',hour:'numeric',minute:'numeric',second:'numeric'
  }).format(new Date()).split(':').map(Number)
  const degrees = [30*hour + minute/2,6*minute,6*second]
  degrees.forEach((angle,i)=>hands[60+i].setAttribute('transform','rotate('+angle+' 400 250)'))
}
