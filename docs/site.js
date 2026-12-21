const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
function toggleNav(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}

// Keep the links immediately after the disclosure button in mobile tab order.
const compact = window.matchMedia('(max-width: 830px)')
function placeNavigation() {
  const active = document.activeElement
  const wasInNav = nav.contains(active)
  if (compact.matches) menu.after(nav)
  else document.querySelector('header .brand').after(nav)
  toggleNav(false)
  if (wasInNav) (compact.matches ? menu : active).focus()
  if (active === menu && !compact.matches) nav.querySelector('a').focus()
}
placeNavigation()
compact.addEventListener('change', placeNavigation)
menu.onclick = () => toggleNav(!nav.classList.contains('open'))
nav.onclick = event => {
  if (event.target.closest('a')) toggleNav(false)
}
function closeOutside(event) {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) {
    toggleNav(false)
  }
}
document.addEventListener('click', closeOutside)
document.addEventListener('focusin', closeOutside)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false)
    menu.focus()
  }
})

// Allow keyboard scrolling on narrow screens without adding a tab stop to every table.
const tableObserver = new ResizeObserver(entries => {
  for (const {target} of entries) {
    if (target.scrollWidth > target.clientWidth) target.tabIndex = 0
    else target.removeAttribute('tabindex')
  }
})
document.querySelectorAll('.scroll-table').forEach((box, index) => {
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', 'Archived table ' + (index + 1))
  tableObserver.observe(box)
  box.querySelectorAll('img').forEach(image => image.addEventListener('load', () => {
    if (box.scrollWidth > box.clientWidth) box.tabIndex = 0
  }, {once: true}))
})

const modes = document.querySelectorAll('[data-mode]')
for (const mode of modes) {
  mode.onclick = () => {
    document.querySelector('.cards').classList.toggle('list', mode.dataset.mode === 'list')
    modes.forEach(b => b.setAttribute('aria-pressed', b === mode))
  }
}

const search = document.querySelector('#archive input[type=search]')
function filterArchive() {
  const tokens = search.value.toLowerCase().trim().split(/\s+/)
  let years = 0, count = 0
  for (const row of document.querySelectorAll('.year')) {
    const year = row.querySelector('h3').textContent
    let matches = 0
    for (const task of row.querySelectorAll(':scope > div a')) {
      const label = year+' '+task.textContent.toLowerCase()
      task.hidden = !tokens.every(t => label.includes(t))
      if (!task.hidden) matches++
    }
    row.hidden = !matches
    if (matches) years++
    count += matches
  }
  document.querySelector('[role=status]').textContent = count
    ? years+' edition'+(years===1?'':'s')+' · '+count+' challenge'+(count===1?'':'s')
    : 'No matches. Try a challenge name or a year from 2014 to 2026.'
}
if (search) {
  search.oninput = filterArchive
  window.addEventListener('pageshow', filterArchive)
}

const papers = document.querySelector('#papers')
if (papers) {
  const normalize = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
  const records = [...document.querySelectorAll('.paper')].map(el=>[el,normalize(el.textContent)])
  function filterPapers(){
    const tokens = normalize(papers.value).trim().split(/\s+/)
    let total=0
    for(const [el,text] of records){
      el.hidden=!tokens.every(term=>text.includes(term))
      if(!el.hidden) total++
    }
    for(const group of document.querySelectorAll('.volume')){
      group.hidden=!group.querySelector('.paper:not([hidden])')
    }
    document.querySelector('[role=status]').textContent=total?total+' publication'+(total===1?'':'s'):'No publications match. Try another author, challenge or year.'
  }
  papers.oninput=filterPapers
  window.addEventListener('pageshow',filterPapers)
}
