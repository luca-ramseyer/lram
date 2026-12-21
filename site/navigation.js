const menu = document.querySelector('#chapters')
const toggle = document.querySelector('.site-head button')
const narrow = matchMedia('(max-width: 51.99rem)')
const chapters = Array.from(menu.querySelectorAll('a'), link => ({
  link, section: document.querySelector(link.hash)
}))

function setOpen(open) {
  toggle.hidden = !narrow.matches
  menu.hidden = narrow.matches && !open
  toggle.setAttribute('aria-expanded', String(open))
  toggle.textContent = open ? 'Close' : 'Sections'
}

function markCurrent() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const active = atEnd ? chapters.at(-1) :
    chapters.findLast(item => item.section.getBoundingClientRect().top <= innerHeight * .32) || chapters[0]
  if (active.link.hasAttribute('aria-current')) return
  menu.querySelector('[aria-current]')?.removeAttribute('aria-current')
  active.link.setAttribute('aria-current','location')
}

toggle.addEventListener('click', () => setOpen(menu.hidden))
document.querySelector('.site-head').addEventListener('click', event => {
  if (event.target.closest('a')) setOpen(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !menu.hidden) {
    setOpen(false)
    toggle.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-head')) setOpen(false)
})
narrow.addEventListener('change', () => setOpen(false))
setOpen(false)
markCurrent()
addEventListener('scroll',markCurrent,{passive:true})
addEventListener('resize',markCurrent)
addEventListener('load',markCurrent)

const printCV = document.querySelector('#print-cv')
printCV.hidden = false
printCV.addEventListener('click', () => window.print())
