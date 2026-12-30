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

const contents = document.querySelector('.contents-list')
if (contents) {
  const narrow = matchMedia('(max-width: 850px)')
  const updateContents = () => { contents.open = !narrow.matches }
  updateContents()
  narrow.addEventListener('change', updateContents)
  function showLocation() {
    const links = contents.querySelectorAll('a[href^="#"]')
    for (const link of links) {
      if (link.hash !== location.hash) {
        link.removeAttribute('aria-current')
        continue
      }
      link.setAttribute('aria-current', 'location')
      const parent = link.closest('.section-group')
      if (parent) parent.open = true
    }
  }
  showLocation()
  window.addEventListener('hashchange', showLocation)
}

// Provide the original resolution for figures while preserving existing links.
const result = document.querySelector('#fact-results')
const figures = document.querySelectorAll('.legacy img:not(a img)')
for (const [index, image] of figures.entries()) {
  const chart = /results?|score|chart|graph|mapofficial|precision|metric|leaderboard/i.test(image.src + ' ' + image.alt)
  if (!chart && image.closest('table')) continue
  const link = document.createElement('a')
  link.href = image.src
  link.className = 'full-figure'
  link.setAttribute('aria-label', 'Open full-size ' + (chart ? 'results figure ' : 'image ') + (index + 1) +
    (image.alt && !chart ? ' · ' + image.alt : ''))
  if (chart && result) link.setAttribute('aria-describedby', result.id)
  image.replaceWith(link)
  link.append(image)
}

// Allow keyboard scrolling on narrow screens without adding a tab stop to every table.
function updateTable(box) {
  const wide = box.scrollWidth > box.clientWidth
  box.previousElementSibling.hidden = !wide
  if (wide) box.tabIndex = 0
  else box.removeAttribute('tabindex')
  const first = box.querySelector('tr > :first-child')
  box.classList.toggle('pin-column', wide && first && first.clientWidth < box.clientWidth * .5)
}
const tableObserver = new ResizeObserver(entries => {
  for (const {target} of entries) {
    updateTable(target)
  }
})
document.querySelectorAll('.scroll-table').forEach((box, index) => {
  box.setAttribute('role', 'group')
  box.setAttribute('aria-label', 'Archived table ' + (index + 1))
  const hint = document.createElement('small')
  hint.textContent = 'Scroll sideways for more columns ↔'
  hint.hidden = true
  box.before(hint)
  tableObserver.observe(box)
  box.querySelectorAll('img').forEach(image => image.addEventListener('load', () => {
    updateTable(box)
  }, {once: true}))
})

const modes = document.querySelectorAll('[data-mode]')
if (modes.length) {
  const phone = matchMedia('(max-width: 640px)')
  function showMode(value) {
    document.querySelector('.cards').classList.toggle('list', value === 'list')
    modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === value))
  }
  const key = () => 'lifeclef-view-' + (phone.matches ? 'phone' : 'wide')
  function restoreMode() {
    let choice
    try { choice = sessionStorage.getItem(key()) } catch {}
    showMode(choice || (phone.matches ? 'list' : 'grid'))
  }
  restoreMode()
  phone.addEventListener('change', restoreMode)
  for (const mode of modes) {
    mode.onclick = () => {
      showMode(mode.dataset.mode)
      try { sessionStorage.setItem(key(), mode.dataset.mode) } catch {}
    }
  }
}

function searchTerms(value) {
  return value.toLowerCase().replace(/([a-z+])(20\d{2})/g, '$1 $2')
    .replace(/birdclef\+/g, 'birdclef').replace(/marineclef/g, 'fathomnetclef')
    .trim().split(/\s+/)
}

const search = document.querySelector('#archive input[type=search]')
if (search) {
  const picker = document.querySelectorAll('.year-picker button')
  const rows = document.querySelectorAll('.year')
  let selected = rows[0].dataset.year
  function filterArchive() {
    const tokens = searchTerms(search.value)
    const active = search.value.trim() ? 'All' : selected
    document.querySelector('#archive-results').classList.toggle('compact', active === 'All')
    for (const button of picker) button.setAttribute('aria-pressed', button.textContent === active)
    let years = 0, count = 0
    for (const row of rows) {
      const year = row.dataset.year
      let matches = 0
      for (const task of row.querySelectorAll(':scope > div a')) {
        const label = task.getAttribute('aria-label').toLowerCase()
        task.hidden = !tokens.every(t => (row.dataset.lab.toLowerCase()+' '+label+' '+task.textContent.toLowerCase()).includes(t))
        if (!task.hidden) matches++
      }
      row.hidden = !matches || (active !== 'All' && active !== year)
      if (!row.hidden) {
        years++
        count += matches
      }
    }
    document.querySelector('#archive-status').textContent = count
      ? (active === 'All' ? years+' edition'+(years===1?'':'s') : document.querySelector('.year:not([hidden])').dataset.lab+' '+active)+' · '+count+' challenge'+(count===1?'':'s')
      : 'No matches. Try a challenge name or a year from 2011 to 2026.'
  }
  for (const button of picker) button.onclick = () => {
    selected = button.textContent
    search.value = ''
    filterArchive()
  }
  document.querySelector('.archive-tools').hidden = false
  search.oninput = filterArchive
  window.addEventListener('pageshow', filterArchive)
  filterArchive()
}

const papers = document.querySelector('#papers')
if (papers) {
  const normalize = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/expertlifeclef/g,'experlifeclef').replace(/marineclef/g,'fathomnetclef')
    .replace(/[’‘']/g,'').replace(/[^\p{L}\p{N}+]+/gu,' ')
    .replace(/([a-z+])(20\d{2})/g,'$1 $2')
  const records = [...document.querySelectorAll('.paper')].map(el=>{
    const heading = el.closest('.paper-group').querySelector('h3').textContent
    const text = normalize([heading,el.dataset.kind,el.dataset.competition,el.textContent].join(' '))
    const url = el.querySelector('a').href.toLowerCase()
    return {el,text,url}
  })
  const selected = {competition:new Set(), year:new Set()}
  const filters = document.querySelectorAll('.paper-filters')
  const reset = document.querySelector('#reset-papers')
  for (const group of filters) {
    const choices = selected[group.dataset.key]
    group.open = window.matchMedia('(min-width: 721px)').matches
    group.hidden = false
    for (const button of group.querySelectorAll('button')) {
      button.onclick = () => {
        const value = button.dataset.filter
        if (!value) choices.clear()
        else if (choices.has(value)) choices.delete(value)
        else choices.add(value)
        filterPapers()
      }
    }
  }
  reset.onclick = () => {
    papers.value = ''
    selected.competition.clear()
    selected.year.clear()
    filterPapers()
    papers.focus()
  }
  function filterPapers(){
    // Keep identifiers intact so similar DOI suffixes and PDF paths stay distinct.
    const tokens = papers.value.toLowerCase().replace(/\bdoi:\s*/g,'').split(/\s+/)
      .flatMap(term=>/^(https?:|10\.\d+\/)|\.(pdf|org)$/.test(term) ? term : normalize(term).split(/\s+/))
      .filter(Boolean)
    for (const group of filters) {
      const choices = selected[group.dataset.key]
      group.querySelector('summary span').textContent = choices.size > 1 ? choices.size+' selected' : [...choices].join('')
      for (const button of group.querySelectorAll('button')) {
        const value = button.dataset.filter
        button.setAttribute('aria-pressed', value ? choices.has(value) : !choices.size)
      }
    }
    const {competition,year} = selected
    reset.hidden = !papers.value && !competition.size && !year.size
    let total=0
    for(const {el,text,url} of records){
      const matches = (!competition.size || competition.has(el.dataset.competition))
        && (!year.size || year.has(el.closest('.volume').dataset.year))
      el.hidden=!matches || !tokens.every(term=>text.includes(term) || url.includes(term))
      if(!el.hidden) total++
    }
    for(const group of document.querySelectorAll('.paper-group, .volume')){
      group.hidden=!group.querySelector('.paper:not([hidden])')
    }
    document.querySelector('#papers-status').textContent=total?total+' publication'+(total===1?'':'s'):'No publications match.'
  }
  papers.oninput=filterPapers
  window.addEventListener('pageshow',filterPapers)
}

const challengeMenu = document.querySelector('.task-nav details')
if (challengeMenu) {
  const closeMenu = event => {
    if (!challengeMenu.contains(event.target)) challengeMenu.open = false
  }
  document.addEventListener('click', closeMenu)
  document.addEventListener('focusin', closeMenu)
  challengeMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      challengeMenu.open = false
      challengeMenu.querySelector('summary').focus()
    }
  })
}
