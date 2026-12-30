import {badge} from './identity.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const data = file => JSON.parse(readFileSync('content/'+file+'.json','utf8'))
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const overview = data('overviews')
const papers = [...overview,...data('publications')].sort((a,b)=>b.year-a.year)
assert.equal(new Set(overview.filter(p=>p.kind==='Lab overview').map(p=>p.year)).size,13)
const entries = new Set()
for (const p of papers) {
  assert(p.title && p.year>=2011 && p.year<=2026 && /^https?:/.test(p.url),p.title)
  assert(!entries.has(p.url),p.url)
  entries.add(p.url)
}
const filterAliases = new Map([
  ['BirdCLEF+', 'BirdCLEF'],
  ['ExperLifeCLEF', 'PlantCLEF'],
  ['ExpertLifeCLEF', 'PlantCLEF']
])
const category = p => filterAliases.get(p.task) ?? p.task ?? 'LifeCLEF'
const competitions = [...new Set(papers.filter(p=>p.task).map(category))].sort()
function item(p,icon,filterable=false){
  const title = escape(p.title)
  const linkText = filterable
    ? title.replace(/\S+$/,word=>`<span class="title-end">${word} ${icon('out')}</span>`)
    : title+' '+icon('out')
  const metadata = filterable
    ? ` data-competition="${escape(category(p))}" data-kind="${escape(p.kind || 'Participant paper')}"`
    : ''
  return `<li class="paper"${metadata}><small>${badge(p.task)}${p.year} · ${escape(p.year<2014?'ImageCLEF Plant Identification':p.task||p.kind||'LifeCLEF')}</small>
  <a href="${escape(p.url)}">${linkText}</a>
  ${p.authors?'<p>'+escape(p.authors)+'</p>':''}</li>`
}
function filterGroup(key,label,values){
  return `<details class="paper-filters" data-key="${key}" hidden>
    <summary>${label}<span></span></summary>
    <div role="group" aria-label="Filter by ${label.toLowerCase()}">
      <button type="button" data-filter="" aria-pressed="true">All</button>
      ${values.map(value=>`<button type="button" data-filter="${escape(value)}" aria-pressed="false">${key==='competition'?badge(value):''}${escape(value)}</button>`).join('')}
    </div>
  </details>`
}
function sections(year,icon){
  const rows = papers.filter(p=>p.year===year)
  const groups = [
    ['Overviews', rows.filter(p=>p.kind?.endsWith('overview'))],
    ['Conference preview', rows.filter(p=>p.kind==='ECIR preview')],
    ['Participant papers', rows.filter(p=>!p.kind)]
  ]
  assert.equal(groups.flatMap(([,items])=>items).length,rows.length)
  return groups.filter(([,items])=>items.length).map(([title,items])=>
    `<div class="paper-group${title==='Overviews'?' overviews':''}"><h3>${title}</h3>
    <ul role="list">${items.map(p=>item(p,icon,true)).join('')}</ul></div>`).join('')
}
export function bibliography(page,icon,archive){
  page('publications','Publications',`
  <div class="past-head library-head"><div class="wrap"><a href="index.html#archive">← Past editions</a>
  <h1>Publications</h1><p>Browse LifeCLEF papers and earlier ImageCLEF plant task overviews.</p></div></div>
  <section class="wrap library">
  <div class="row"><label>${icon('search')}<input type="search" id="papers" placeholder="Author, title, DOI…" aria-label="Search publications by author, title, competition, year, paper type, DOI or URL" aria-describedby="papers-status"></label>
  <a href="publications.json" download>Download all ${papers.length} (JSON) ↓</a></div>
  ${filterGroup('competition','Competition',['LifeCLEF',...competitions])}
  ${filterGroup('year','Year',archive.map(({year})=>String(year)))}
  <div class="row"><p class="note" role="status" id="papers-status">${papers.length} publications</p>
  <button type="button" id="reset-papers" hidden>Clear filters</button></div>
  ${archive.map(({year,lab="LifeCLEF"})=>`<div class="volume" id="year-${year}" data-year="${year}" tabindex="-1"><div class="volume-nav"><h2><a href="archive/${year}/${lab==="ImageCLEF"?"plantclef":"index"}.html" aria-label="${lab} ${year} overview">${year} ${icon('right')}</a></h2><a href="#papers">Search publications ↑</a></div>
  <div>${sections(year,icon)}</div></div>`).join('')}
  </section>`,'LifeCLEF research papers by edition, author and challenge.')
  return JSON.stringify(papers,null,2)+'\n'
}
export function related(year,task,icon){
  const key = name=>name?.toLowerCase().split(' ')[0].replace('+','')
  const rows=papers.filter(p=>p.year===year && (task?key(p.task)===key(task):!p.task))
  return `<h2 id="papers-section">Publications</h2>
  ${rows.length?`<ul class="related" role="list">${rows.map(p=>item(p,icon)).join('')}</ul>`:''}
  <a class="all-papers" href="../../publications.html#year-${year}">All ${year} papers ${icon('right')}</a>`
}
