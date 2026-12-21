import {badge,theme} from './identity.mjs'
import {related} from './bibliography.mjs'
import {readFileSync, mkdirSync, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const read = path => JSON.parse(readFileSync('content/'+path+'.json','utf8'))
const attachments = read('attachments')
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug = name => name.split(' ')[0].toLowerCase().replace('+','')
export const taskPath = (year,task) => 'archive/'+year+'/'+(task ? slug(task.name) : 'index')+'.html'

export function buildHistory(archive, page, icon) {
  const local = new Map(Object.entries(attachments).map(([url,file])=>[decodeURI(url),'../files/'+file]))
  const records = []
  for (const {year,url,tasks} of archive) {
    const edition = read('history/'+year)
    assert.equal(edition.year,year)
    assert.equal(edition.source,url)
    assert.deepEqual(edition.tasks.map(t=>[t.name,t.source]),tasks.map(t=>[t.name,t.url]))
    mkdirSync('docs/archive/'+year,{recursive:true})
    for(const entry of readdirSync('content/records/'+year).filter(f=>f.endsWith('.json'))) {
      const file = entry.slice(0,-5)
      const record = read('records/'+year+'/'+file)
      const task = edition.tasks.find(t=>slug(t.name)===file)
      if(!file.startsWith('birdclef-')) assert.equal(record.source,(task||edition).source)
      local.set(record.source,'../'+year+'/'+file+'.html')
      records.push({year,edition,record,file,task})
    }
  }

  function resource(url, label) {
    const dest = local.get(decodeURI(url.replace('http://www.imageclef.org/', 'https://www.imageclef.org/'))) || url
    assert(/^(https?:\/\/|\.\.\/)/.test(dest),dest)
    return `<a href="${escape(dest)}">${escape(label)} ${icon(dest.startsWith('..')?'right':'out')}</a>`
  }

  for(const {year,edition,record,file,task} of records) {
    const isYear = file==='index'
    const title = record.name+' '+year
    const intro = isYear ? edition.summary : task?.summary || 'A soundscape recognition task in the '+year+' BirdCLEF challenge.'
    const nav = [{name:'Overview',id:'index'},...edition.tasks.map(t=>({name:t.name,id:slug(t.name)}))]
    const facts = task ? [['Dataset',task.dataset],['Evaluation',task.metric],['Results',task.results]].filter(([,v])=>v) : []
    const resources = task?.resources || []
    const jump = record.sections.map(([id,text])=>`<a href="#${id}">${escape(text)}</a>`).join('')
    const uploads = record.uploads.map(u=>resource(u.href,u.label)).join('')
    const current = file.startsWith('birdclef-') ? 'birdclef' : file
    const hasWarning = year===2018 && file==='geolifeclef'
    const previous = archive.find(y=>y.year===year-1)
    const next = archive.find(y=>y.year===year+1)
    page('archive/'+year+'/'+file,title,`
<div class="past-head" ${theme(record.name)}>
<div class="wrap">
<div class="trail" role="navigation" aria-label="Breadcrumb"><a href="../../index.html#archive">← Past editions</a>
${isYear?'': '<span aria-hidden="true">/</span><a href="index.html">LifeCLEF '+year+'</a>'}
${current!==file?'<span aria-hidden="true">/</span><a href="birdclef.html">BirdCLEF</a>':''}</div>
<h1>${badge(record.name)}${escape(record.name)} <span>${year}</span></h1>
<p>${escape(intro)}</p>
<div class="siblings" role="navigation" aria-label="LifeCLEF ${year} challenges">${nav.map(({name,id})=>`<a href="${id}.html" ${id===current?'class="selected"':''} ${id===file?'aria-current="page"':''}>${badge(name)}${escape(name)}</a>`).join('')}</div>
</div></div>
<div class="wrap reading">
<div class="index-box" role="navigation" aria-labelledby="contents">
<h2 id="contents">On this page</h2>
${facts.length?'<a href="#facts">Challenge summary</a>':''}
${resources.length?'<a href="#resources">Key resources</a>':''}
<a href="#papers-section">Publications</a>
<a href="#record">Original description</a>
${jump}
${uploads?'<a href="#uploads">Attachments ('+record.uploads.length+')</a>':''}
<a class="origin" href="${escape(record.source)}">View on ImageCLEF ${icon('out')}</a>
</div>
<article aria-label="${escape(title)}">
${hasWarning?'<p class="warning">The organizers advise against reusing this dataset because of errors in coastal patches.</p>':''}
${facts.length?`<dl id="facts" aria-label="Challenge summary">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>`:''}
${resources.length?`<h2 id="resources">Key resources</h2><div class="resource-links">${resources.map(r=>resource(r.url,r.label)).join('')}</div>`:''}
${related(year,isYear?null:current,icon)}
<h2 id="record">Original description</h2>
<p class="notice">Archived from ${year}. Dates, registration instructions and external links reflect that edition.</p>
<div class="legacy">${record.html}</div>
${uploads?`<h2 id="uploads">Attachments</h2><div class="resource-links">${uploads}</div>`:''}
</article>
</div>
<div class="wrap adjacent" role="navigation" aria-label="Adjacent editions">
${previous?`<a href="../${year-1}/index.html">← LifeCLEF ${year-1}</a>`:''}
<a href="${next?'../'+(year+1)+'/index.html':'../../index.html'}">LifeCLEF ${year+1} →</a>
</div>`,escape(intro))
  }
}
