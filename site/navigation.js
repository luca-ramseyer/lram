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

// Keep the station clock on Swiss local time, including daylight saving.
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit'
})
function updateClock() {
  const now = new Date()
  const time = localTime.format(now)
  const [hour, minute] = time.split(':').map(Number)
  document.querySelector('#hour').setAttribute('transform', 'rotate(' + (hour * 30 + minute / 2) + ')')
  document.querySelector('#minute').setAttribute('transform', 'rotate(' + minute * 6 + ')')
  document.querySelector('.station time').textContent = time
  document.querySelector('.clock').removeAttribute('hidden')
  setTimeout(updateClock, 60000 - now.getTime() % 60000)
}
updateClock()

// Only filter the illustrative rows. No connection to a real workspace.
const workspaces = document.querySelector('.query fieldset')
const results = document.querySelector('.query tbody')
function filterResults() {
  const selected = Array.from(workspaces.querySelectorAll(':checked'), input => input.value)
  let count = 0
  for (const row of results.rows) {
    row.hidden = !selected.includes(row.cells[1].textContent)
    if (!row.hidden) count += Number(row.cells[3].textContent)
  }
  document.querySelector('.query output').textContent = selected.length
    ? count + ' incidents across ' + selected.length + (selected.length === 1 ? ' workspace' : ' workspaces')
    : 'Select a workspace to see results.'
}
workspaces.addEventListener('change', filterResults)
workspaces.hidden = false
filterResults()
