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
  assert(p.title && p.year>=2014 && p.year<=2026 && /^https?:/.test(p.url),p.title)
  assert(!entries.has(p.url),p.url)
  entries.add(p.url)
}
function item(p,icon){
  return `<li class="paper"><small>${badge(p.task)}${p.year} · ${escape(p.kind||p.task||'LifeCLEF')}</small>
  <a href="${escape(p.url)}">${escape(p.title)} ${icon('out')}</a>
  ${p.authors?'<p>'+escape(p.authors)+'</p>':''}</li>`
}
export function bibliography(page,icon,archive){
  page('publications','Publications',`
  <div class="past-head"><div class="wrap"><a href="index.html#archive">← Past editions</a>
  <h1>Publications</h1><p>Browse LifeCLEF lab overviews, conference previews and working notes from the challenges.</p></div></div>
  <section class="wrap library">
  <div class="row"><label>${icon('search')}<input type="search" id="papers" placeholder="Title, author, challenge or year" aria-label="Search publications by title, author, challenge or year" aria-describedby="papers-status"></label>
  <a href="publications.json" download>Download bibliography (JSON) ↓</a></div>
  <p class="note" role="status" id="papers-status">${papers.length} publications</p>
  ${archive.map(({year})=>`<div class="volume" id="year-${year}" tabindex="-1"><h2><a href="archive/${year}/index.html" aria-label="LifeCLEF ${year} overview">${year} ${icon('right')}</a></h2>
  <ul role="list">${papers.filter(p=>p.year===year).map(p=>item(p,icon)).join('')}</ul></div>`).join('')}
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
