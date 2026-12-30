import {archiveContent,researchLinks} from './archive-content.mjs'
import {badge,theme} from './identity.mjs'
import {related} from './bibliography.mjs'
import {readFileSync, mkdirSync, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const read = path => JSON.parse(readFileSync('content/'+path+'.json','utf8'))
const attachments = read('attachments')
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug = name => name.split(' ')[0].toLowerCase().replace('+','')
export const taskPath = (year,task) => 'archive/'+year+'/'+(task ? slug(task.name) : 'index')+'.html'

// Early editions lead with news and workshop programmes, later ones with deadlines.
// Keep section anchors intact when moving that material behind the science.
function reader(record, file, year) {
  const overview = file === 'index'
  let {html,removed} = archiveContent(record)
  html = html.replace(/<h2>\s*<\/h2>/g,'')
  let banner, logo
  if (overview) {
    html = html.replace(/<p><img alt="logolifeclef" loading="lazy" src="([^"]+)"\/><\/p>/, (_,src)=>{
      logo = src
      return ''
    })
  } else {
    html = html.replace(/^(?:(?:<p>|<\/p>|<br\/>|\s)|<h3 [^>]+>(?:<b>)?[^<]+(?:<\/b>)?\s*<\/h3>)*(<img [^>]*src="([^"]+)"\/>)/, (start,img,src)=>{
      banner = src
      return start.replace(img,'')
    })
  }
  const photo = file.startsWith('bird') ? 'bird' : file==='pestclef' ? 'pest' : 'forest'
  const art = banner || '../../assets/'+photo+'.webp'
  const image = `<img class="edition-art${banner?'':' landscape'}" src="${art}" alt="${banner?escape(record.name+' '+year):''}"/>`
  html = html.replace(/^(?:<p>\s*(?:<br\/>\s*)*<\/p>|<br\/>|\s)+/,'')
  const start = html.search(/<h3 [^>]+>\s*(?:Motivation|Context|Usage scenario|Overview|Challenges)\b/i)
  const split = overview && year>=2025 ? html.indexOf('<h3 ') : 0
  const lead = html.slice(0,split)
  let extra = html.slice(split,Math.max(split,start)).trim()
  let description = lead + html.slice(Math.max(split,start))
  let heading = overview ? 'About this edition' : 'About the challenge'
  const anchors = []
  if (!overview) {
    // A standalone subtitle can precede the schedule and the banner.
    extra = extra.replace(/^<h3 id="([^"]+)">([\s\S]*?)<\/h3>/, (tag,id,title)=>{
      const text = title.replace(/<\/?b>/g,'').trim()
      if (!/^(?:FungiCLEF|SnakeCLEF|Image-based|multi-species|Discovery and|FathomNetCLEF|Knowledge Graph|Identify Multi)/i.test(text) || text.includes('<')) return tag
      if (text !== record.name+' '+year) heading = text[0].toUpperCase()+text.slice(1)
      anchors.push(id)
      return ''
    })
  }
  description = description.replace(/^<h3 id="([^"]+)">\s*(?:Motivation|Context|Usage scenario|Overview)\s*<\/h3>/i, (_,id)=>{
    anchors.push(id)
    return ''
  })
  const targets = anchors.map(id=>`<span id="${id}"></span>`).join('')
  extra = extra.replace(/>banniere<\/a>/i,'>Challenge banner</a>')
  extra = extra.trim()
  if (!extra.replace(/<[^>]+>/g,'').trim() && !extra.includes('<img')) extra = ''
  const sections = part => record.sections.filter(([id])=>part.includes('id="'+id+'"'))
    .map(([id,text])=>`<a href="#${id}">${escape(text.startsWith('Late submission') ? 'Unofficial CMP results' : text)}</a>`).join('')
  return {removed,image,logo,heading,targets,description,extra,first:sections(description),last:sections(extra)}
}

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
    const intro = isYear ? edition.summary : task?.summary || (file.endsWith('stereo') ? 'Can stereo recordings improve the identification of birds in natural soundscapes?' : 'Identify bird species by their calls and songs in recordings of natural soundscapes.')
    const nav = [{name:'Overview',id:'index'},...edition.tasks.map(t=>({name:t.name,id:slug(t.name)}))]
    const facts = task ? [['Dataset',task.dataset],['Evaluation',task.metric],['Results',task.results]].filter(([,v])=>v) : []
    const {removed,image,logo,heading,targets,description,extra,first,last} = reader(record,file,year)
    const resources = [...(task?.resources || [])]
    for (const link of researchLinks(removed)) {
      if (![description,extra].some(part=>part.includes(link.url)) &&
          !resources.some(r=>r.url.replace(/\/$/,'')===link.url.replace(/\/$/,'') || r.label===link.label)) resources.push(link)
    }
    const uploads = record.uploads.map(u=>resource(u.href,u.label)).join('') + (logo?resource(logo,'LifeCLEF logo'):'')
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
<div class="mobile-art">${image}</div>
<p>${escape(intro)}</p>
<div class="siblings" role="navigation" aria-label="LifeCLEF ${year} challenges">${nav.map(({name,id})=>`<a href="${id}.html" ${id===current?'class="selected"':''} ${id===file?'aria-current="page"':''}>${badge(name)}${escape(name)}</a>`).join('')}</div>
</div></div>
<div class="wrap reading">
<div class="index-box" role="navigation" aria-labelledby="contents">
<h2 id="contents">On this page</h2>
<a href="#record">Overview</a>
${first}
${facts.length?'<a href="#facts">Challenge summary</a>':''}
${extra?'<a href="#edition-details">Additional information</a>'+last:''}
${resources.length?'<a href="#resources">Key resources</a>':''}
${uploads?'<a href="#uploads">Attachments</a>':''}
<a href="#papers-section">Publications</a>
<a class="origin" href="${escape(record.source)}">View on ImageCLEF ${icon('out')}</a>
</div>
<article aria-label="${escape(title)}">
<div id="record">${image}</div>
<h2>${targets}${heading}</h2>
${hasWarning?'<p class="warning">The organizers advise against reusing this dataset because of errors in coastal patches.</p>':''}
<div class="legacy">${description}</div>
${facts.length?`<h2>Challenge summary</h2><dl id="facts" aria-label="Challenge summary">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>`:''}
${extra?`<h2 id="edition-details">Additional information</h2><div class="legacy">${extra}</div>`:''}
${resources.length?`<h2 id="resources">Key resources</h2><div class="resource-links">${resources.map(r=>resource(r.url,r.label)).join('')}</div>`:''}
${uploads?`<h2 id="uploads">Attachments</h2><div class="resource-links">${uploads}</div>`:''}
${related(year,isYear?null:current,icon).replace(/ +\n/g,'\n')}
</article>
</div>
<div class="wrap adjacent" role="navigation" aria-label="Adjacent editions">
${previous?`<a href="../${year-1}/index.html">← LifeCLEF ${year-1}</a>`:''}
<a href="${next?'../'+(year+1)+'/index.html':'../../index.html'}">LifeCLEF ${year+1} →</a>
</div>`,escape(intro))
  }
}
