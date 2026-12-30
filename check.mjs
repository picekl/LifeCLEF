import {repairLinks} from './link-repairs.mjs'
import {readFileSync, existsSync, readdirSync,statSync} from 'node:fs'
import {resolve,dirname,relative} from 'node:path'
import {archiveContent} from './archive-content.mjs'
import {taskPath} from './history.mjs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const read = file => readFileSync(file, 'utf8')
const history = JSON.parse(read('content/archive.json'))
const tasks = JSON.parse(read('content/challenges.json'))
const sources = history.flatMap(y => [...(y.lab==="ImageCLEF"?[]:[y.url]), ...y.tasks.map(t => t.url)])
assert.deepEqual(history.map(y=>y.year), Array.from({length:16},(_,i)=>2026-i))
assert.equal(sources.length,68)
assert.equal(new Set(sources).size,68)
const home = read('docs/index.html')
assert.equal(new Set(tasks.map(t=>t.id)).size,5)
for (const {year,tasks} of history) {
  for(const t of [null,...tasks]) assert(home.includes('href="'+taskPath(year,t)+'"'))
}
for (const [year,count] of [[2011,21],[2012,30],[2013,33]]) {
  const page = read('docs/'+taskPath(year))
  assert(page.includes('ImageCLEF Plant Identification'))
  const tables = [...page.matchAll(/<tbody>(.*?)<\/tbody>/gs)]
  assert.equal(tables.length,year===2013?3:1)
  for(const [,body] of tables) assert.equal(body.match(/<tr>/g).length,count)
  assert.equal(page.match(/href="https:\/\/lab.plantnet.org[^"]+zip"/g).length,year===2013?3:1)
}
const registration = 'href="https://clef-labs-registration.dipintra.it/registrationForm.php"'
assert(home.includes(registration))
assert.deepEqual(tasks.map(t=>t.number).sort(),[1,2,3,4,5])
for (const task of tasks) {
  const page = read('docs/'+task.id+'.html')
  assert(page.includes(registration) && page.includes('Task '+task.number+' · '+task.name),task.id)
}
const visited = new Set()
const files = new Set()
function checkPage(page) {
  if(visited.has(page)) return
  visited.add(page)
  const html = read(page)
  assert.equal(html.match(/<h1>/g)?.length,1,page)
  assert(!/\b(token|pwd|password|cftoken)=|<iframe|javascript:|<script(?! defer src=)|\son\w+=["']/i.test(html),page)
  assert(!/href="https?:\/\/www.imageclef.org\/system\/files\//.test(html),page)
  for (const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(?:https?:\/\/|ftp:\/\/|mailto:)/i.test(url)) continue
    const [file,fragment] = url.split('#')
    const dest = file?resolve(dirname(page),file):page
    assert(!url.startsWith('/') && !relative('docs',dest).startsWith('..') && existsSync(dest),page+' '+url)
    if (fragment) assert(read(dest).includes('id="'+fragment+'"'),page+' '+url)
    if (dest.endsWith('.html')) checkPage(dest)
    else files.add(dest)
  }
}
checkPage(resolve('docs/index.html'))
for (const [,file] of read('docs/style.css').matchAll(/url\(([^)]+)\)/g)) assert(existsSync('docs/'+file),file)
const all = readdirSync('docs',{recursive:true}).filter(x=>x.endsWith('.html'))
assert.equal(visited.size,all.length,'Unreachable HTML')
assert.equal(visited.size,81)
const omittedLinks = new Set()
const omittedImages = new Set()
const records=all.filter(p=>p.startsWith('archive/')).map(p=>{
  const r=JSON.parse(read('content/records/'+p.slice(8,-5)+'.json'))
  const page=read('docs/'+p)
  assert(page.includes('href="'+r.source+'"') && r.html.length>100,p)
  const article=page.slice(page.indexOf('<article'),page.indexOf('</article>'))
  assert(article.includes('id="record"') && !page.includes('Original description'),p)
  assert(article.indexOf('class="edition-art') < article.indexOf('class="legacy"'),p)
  assert(article.lastIndexOf('<h2')===article.indexOf('<h2 id="papers-section">') && article.includes('id="papers-section"'),p)
  assert(page.includes('class="quick-links"') && page.includes('href="#papers-section"'),p)
  if (article.includes('id="facts"')) {
    assert(article.indexOf('id="facts"') < article.indexOf('class="legacy"'),p)
    for (const id of ['fact-results','fact-dataset']) {
      if (article.includes('id="'+id+'"')) assert(page.includes('href="#'+id+'"'),p)
    }
  }
  const menu = page.slice(page.indexOf('class="contents-list"'),page.indexOf('<article'))
  const groups = [...menu.matchAll(/<details class="section-group"[^>]*><summary>([^<]+)<\/summary>(.*?)<\/details>/gs)]
  const order = [p.endsWith('/index.html') ? 'Edition' : 'Challenge','Data','Evaluation &amp; results','People &amp; credits','Papers &amp; resources']
  const names = groups.map(([,name])=>name)
  assert.deepEqual(names,order.filter(name=>names.includes(name)),p+' menu order')
  assert.equal(names[0],order[0],p)
  assert.equal(names.at(-1),order.at(-1),p)
  const links = [...menu.matchAll(/href="#([^"]+)"/g)].map(([,id])=>id)
  assert.equal(new Set(links).size,links.length,p+' repeated section')
  const articleIds = [...article.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>id)
  const shortcuts = [...page.split('class="quick-links">')[1].split('</div>')[0].matchAll(/href="#([^"]+)"/g)].map(([,id])=>id)
  for (const ids of [links,shortcuts]) {
    assert.deepEqual(articleIds.filter(id=>ids.includes(id)),ids,p+' navigation and reading order')
  }
  for (const [,id] of article.matchAll(/<(?:h[34]|td|p) id="([^"]+)">/g)) {
    assert(links.includes(id),p+' menu '+id)
  }
  if (names[0]==='Edition') {
    assert(groups[0][2].includes('>Challenges</a>'),p+' challenges')
    const people = groups.find(([,name])=>name==='People &amp; credits')
    assert(people?.[2].includes('>Organizers</a><ul>'),p+' organizer hierarchy')
    assert(!people[2].includes('LifeCLEF '),p+' misplaced lab report')
  }
  for (const [,name,list] of groups) {
    if (list.includes('>Private leaderboard</a>')) {
      assert.equal(name,'Evaluation &amp; results',p)
      assert(list.includes('>Results</a><ul>'),p+' leaderboard hierarchy')
    }
  }
  const {html,removed} = archiveContent(r)
  assert(!/how to participate|how to register|participation requirements|submission deadline|tentative timeline|registration opens|>\s*(tentative )?schedule\s*</i.test(article),p)
  for(const [id,title] of r.sections) {
    const anchor='id="'+id+'"'
    const retained=html.includes(anchor)
    if (/^(results|organizers|evaluation|motivation|dataset|acknowledg|credits|task description|metric)/i.test(title)) assert(retained,p+' '+title)
    assert.equal(article.includes(anchor),retained,p+' '+id)
  }
  for(const [,url] of removed.matchAll(/href="([^"]+)"/g)) omittedLinks.add(url.split('#')[0].replaceAll('&amp;','&'))
  for(const [,file] of removed.matchAll(/src="\.\.\/files\/([^"]+)"/g)) omittedImages.add(file)
  for(const [,url] of repairLinks(html).matchAll(/(?:href|src)="([^"]+)"/g)) assert(article.includes('"'+url+'"'),p+' '+url)
  return r
})
const urls=new Set(records.map(r=>r.source))
assert.equal(urls.size,74)
for (const url of sources) assert(urls.has(url),url)
const assets = new Set(Object.values(JSON.parse(read('content/attachments.json'))))
const hashes=JSON.parse(read('content/file-hashes.json'))
assert.equal(assets.size,Object.keys(hashes).length)
for(const file of assets) {
  const path = resolve('docs/archive/files',file)
  assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),hashes[file],file)
  assert(statSync(path).size>0 && (files.has(path) || omittedImages.has(file)),file)
}
console.log(visited.size,'reachable pages,',urls.size,'historical sources,',assets.size,'local files. All internal links and fragments passed.')
const publications = JSON.parse(read('docs/publications.json'))
const index = read('docs/publications.html')
const cited = new Set()
for (const p of publications) {
  const year = history.find(y=>y.year===p.year)
  assert(year && p.authors && p.title && !cited.has(p.url),p.title)
  cited.add(p.url)
  const task = year.tasks.find(t=>t.name===p.task)
  assert(task || !p.task,p.task)
  const href = 'href="'+p.url.replaceAll('&','&amp;')+'"'
  assert(index.includes(href),p.url)
  assert(read('docs/'+taskPath(year.year,task)).includes(href),p.url)
}
console.log(cited.size,'unique publications with author metadata and matching archive pages.')
const repairs=JSON.parse(read('content/link-repairs.json'))
const rendered=new Set()
for(const path of visited){
  for(const [,url] of read(path).matchAll(/href="(https?:[^"]+)"/g)){
    rendered.add(url.split('#')[0].replaceAll('&amp;','&'))
  }
}
for(const [from,to] of Object.entries(repairs)){
  assert(!rendered.has(from),'Old URL retained: '+from)
  assert(rendered.has(to.split('#')[0]) || omittedLinks.has(from),'Missing destination: '+to)
}
console.log(Object.keys(repairs).length,'repaired URL mappings checked.')
