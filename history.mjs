import {editArchiveCopy,checkArchiveCopy} from './archive-copy.mjs'
import {archiveContent,researchLinks} from './archive-content.mjs'
import {badge,theme} from './identity.mjs'
import {related} from './bibliography.mjs'
import {readFileSync, mkdirSync, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const read = path => JSON.parse(readFileSync('content/'+path+'.json','utf8'))
const attachments = read('attachments')
const escape = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug = name => name.split(' ')[0].toLowerCase().replace('+','')
export const taskPath = (year,task) => 'archive/'+year+'/'+(task ? slug(task.name) : year < 2014 ? 'plantclef' : 'index')+'.html'

// Early editions lead with news and workshop programmes, later ones with deadlines.
// Keep section anchors intact when moving that material behind the science.
function reader(record, file, year, tasks) {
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
  let heading = year < 2014 ? 'Run scores' : overview ? 'About this edition' : 'About the challenge'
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
  if (overview) {
    description = description
      .replace(/LifeCLEF is an international research initiative[^<]+It is part of /, 'LifeCLEF is part of ')
      .replace(/ \(Conference and Labs of the Evaluation Forum\), which organizes benchmark challenges[^<]+/, ', the Conference and Labs of the Evaluation Forum.')
      .replace(/<p>The 2026 edition of LifeCLEF proposes[^<]+<\/p>/, '')
      .replace(/The 2025 edition of LifeCLEF proposes[^<]+?\(i\) /, '')
      .replace(/<p>(<a href="[^"]+">AnimalCLEF 2025[\s\S]*?)<\/p>/, (_,items)=>
        '<ul><li>'+items.replace(/, \((?:i{1,3}|iv|v)\) /g, '</li><li>')+'</li></ul>')
      .replace(/<li>\([iv]+\) /g, '<li>')
      .replace(/<h3 (id="section-\d+")>LifeCLEF presentation at ECIR \d+<\/h3>/g, '<h3 $1>ECIR presentation</h3>')
      .replace(/A brief overview of the whole LifeCLEF lab (?:have beem|will be) presented at /g, 'The organizers presented LifeCLEF at ')
      .replace(/<a ([^>]+)>ECIR 2025<\/a> conference \(March 24 – March 28, 2024\)/,'<a $1>ECIR 2025</a>')
      .replace(/(ECIR \d+<\/a>) conference/g, '$1')
      .replaceAll('France,, France', 'France')
  }
  description = editArchiveCopy(description)
  if (overview) {
    // Earlier editions embedded their linked task lists in the opening paragraph.
    description = description.replace(/ The (202[0-4]) challenges covered the following tasks\. \(i\) (.*?)<\/p>/g, (_,year,items)=>{
      const tasks = items.trim().replace(/\.$/,'')
        .replace(/BirdCLEF(202[34])/g,'BirdCLEF $1')
        .replace(/<\/a>\s*:\s*/g,'</a> — ')
        .split(/, (?:and )?\((?:ii|iii|iv|v)\) /)
      return `</p><h3 id="challenges">Challenges in ${year}</h3><ul>${tasks.map(task=>`<li>${task}</li>`).join('')}</ul>`
    })
    if (year<=2017) {
      description = description.replace(/<p>(?:The three tasks used|These three tasks had)/,
        match=>`<h3 id="challenges">Challenges in ${year}</h3>${match}`)
    } else if (year<=2019) {
      const links = tasks.map(({name})=>`<li><a href="${slug(name)}.html">${escape(name)}</a></li>`)
      description = description.replace(/<h3 id="section-\d+">Contact/, match=>
        `<h3 id="challenges">Challenges in ${year}</h3><ul>${links.join('')}</ul>${match}`)
    }
    if (year<=2019) {
      description = description
        .replace('<td> Contact </td>', '<td id="contact"> Contact </td>')
        .replace('<td> Coordination </td>', '<td id="organizers"> Organizers </td>')
        .replace(/(<h3 id="section-\d+">Coordination<\/h3>)/, '<h3 id="organizers">Organizers</h3>$1')
    }
    // The early lab titles have no body. Preserve their incoming anchors.
    extra = extra.replace(/<h3 id="(section-\d+)">The (?:New )?Lab of CLEF Dedicated[^<]*<\/h3>\s*(?:<br\/>\s*)+/,
      '<span id="$1"></span>')
  }
  extra = editArchiveCopy(extra)
  // Some editions used bold paragraphs or table cells as subsection headings.
  const titles = new Map(record.sections)
  titles.set('organizers','Organizers')
  function anchor(id,label) {
    titles.set(id,label)
    return ' id="'+id+'"'
  }
  description = description
    .replace(/<p><strong>(Training|Test) set<\/strong>/g, (_,kind)=>
      `<p${anchor(kind.toLowerCase(),kind+' data')}><strong>${kind} set</strong>`)
    .replace(/<td><b>(Single plant training set|Vegetation plot test set|Image Data \((?:Training set|Validation and Test sets)\))<\/b>/g, (_,title)=>{
      const training = /training/i.test(title)
      const label = training ? 'Training data' : title.includes('Validation') ? 'Validation and test data' : 'Test data'
      return `<td${anchor(training?'training':'test',label)}><b>${title}</b>`
    })
  if (file==='seaclef' && year===2017) {
    const subjects = ['Coral reef fish','Salmon detection','Marine species','Whale identification']
    description = description.replace(/<p><strong>(\s*Task ([1-4])[^<]*)<\/strong>/g, (_,text,n)=>{
      const result = text.trim()==='Task '+n
      const id = (result?'result-':'task-')+n
      return `<p${anchor(id,'Task '+n+': '+subjects[n-1])}><strong>${text}</strong>`
    })
  }
  const sections = [description,extra].flatMap(part=>
    [...part.matchAll(/<(?:h[34]|p|td) id="([^"]+)">/g)]
      .map(([,id])=>[id,titles.get(id)]).filter(([,title])=>title))
  // The stereo task records list the test set before the training set.
  if (file==='birdclef-stereo') {
    const training = sections.findIndex(([,title])=>title.trim()==='Training set')
    const test = sections.findIndex(([,title])=>title.trim()==='Test set')
    if (test>=0 && training>test) sections.splice(test,0,...sections.splice(training,1))
  }
  return {removed,image,logo,heading,targets,description,extra,sections}
}

// Historical heading levels vary even within a series. Use the subject of
// each heading and explicit parents so nearby links cannot adopt unrelated items.
function contentsGroups({heading,isYear, sections, facts, resources, uploads, extra, description}) {
  const groups = new Map()
  function group(name) {
    const items = []
    groups.set(name, items)
    return (id, label, parent) => {
      const item = {id, label, children: []}
      const siblings = parent ? parent.children : items
      siblings.push(item)
      return item
    }
  }
  const main = group(isYear ? 'Edition' : 'Challenge')
  const data = group('Data')
  const scores = group('Evaluation & results')
  const people = group('People & credits')
  const files = group('Papers & resources')
  if (facts.length) main('facts','Summary')
  const separateTasks = description.includes('birdclef-stereo.html')
  const intro = main('description',isYear ? 'About this edition' : separateTasks ? 'Tasks' : heading==='Run scores' ? 'Run scores' : 'Background')
  if (separateTasks) {
    main('birdclef-main.html','Large-scale soundscapes',intro)
    main('birdclef-stereo.html','Stereo soundscapes',intro)
  }
  if (description.includes('id="challenges"')) main('challenges','Challenges')
  if (description.includes('id="contact"')) people('contact','Contact')
  let organizers, dataset, results, task, subtask, proceedings
  for (const [id,title] of sections) {
    const label = title.trim().replaceAll('❗','').trim().replace(/^(Subtask|Task)(\d)/i, '$1 $2')
    const key = label.toLowerCase()
    if (/^subtask \d/.test(key)) {
      subtask = main(id,label)
      continue
    }
    if (subtask && ['task overview','dataset','metric'].includes(key)) {
      main(id,key==='task overview' ? 'Overview' : label,subtask)
      continue
    }
    subtask = null
    if (id.startsWith('result-')) scores(id,label,results)
    else if (/^(tasks? description|challenge( description)?|description)$/.test(key)) {
      task = main(id,key==='tasks description' ? 'Tasks' : 'Task description')
    } else if (/^task \d/.test(key)) main(id,label,task)
    else if (key==='goal') main(id,'Goal',task)
    else if (key==='task overview') main(id,'Task overview')
    else if (/^tasks description and datasets/.test(key)) task = main(id,'Tasks and datasets')
    else if (/^cancelled subtask/.test(key)) main(id,'Bird counting (cancelled)')
    else if (/context$/.test(key)) main(id,'Competition context')
    else if (key==='challenges') main(id,'Challenges')
    else if (/^lifeclef presentation at ecir/.test(key)) main(id,'ECIR presentation')

    else if (/^(data|dataset|dataset description|data collection)$/.test(key)) {
      dataset = data(id,key==='data collection' ? 'Data collection' : 'Dataset')
    } else if (/^data collection and/.test(key)) dataset = data(id,'Dataset and task')
    else if (/^audio recordings/.test(key)) data(id,'Audio preprocessing and features',dataset)
    else if (/^training and test/.test(key)) data(id,'Training and test data',dataset)
    else if (/^training /.test(key)) data(id,'Training data',dataset)
    else if (key==='validation and test data') data(id,label,dataset)
    else if (/^test /.test(key)) data(id,'Test data',dataset)
    else if (/^observations data/.test(key)) data(id,'Species observations',dataset)
    else if (/^links$/.test(key)) data(id,'Data links',dataset)
    else if (key==='terms of use') data(id,'Terms of use',dataset)
    else if (key==='data format') data(id,'Data format',dataset)
    else if (/^(images|metadata|environmental|data availability|files|fish species)/.test(key)) data(id,label,dataset)

    else if (/^results (by|on) /.test(key)) scores(id,label)
    else if (key==='results') results = scores(id,'Results')
    else if (key==='main task') scores(id,'Main task results',results)
    else if (/^complementary results/.test(key)) {
      scores(id,key.includes('organs') ? 'Results by plant organ' : key.includes('images') ? 'Image results' : 'Additional results',results)
    } else if (/^late submission/.test(key)) scores(id,'Unofficial CMP results',results)
    else if (/leaderboard/.test(key)) scores(id,label.replace(/Leaderboard Evaluation/i,'leaderboard'),results)
    else if (/^(evaluation|metrics?)/.test(key)) scores(id,label)

    else if (/^organiz/.test(key)) organizers = people(id,'Organizers')
    else if (/^contacts?$/.test(key)) people(id,'Contact')
    else if (/coordination/.test(key)) people(id,'Coordination',organizers)
    else if (isYear && /^[a-z]+clef/.test(key) && !key.startsWith('lifeclef')) people(id,label,organizers)
    else if (/^machine learning/.test(key)) people(id,'Machine learning',organizers)
    else if (/^herpatology/.test(key)) people(id,'Herpetology',organizers)
    else if (/^clinical expert/.test(key)) people(id,'Clinical expert',organizers)
    else if (/^mycology/.test(key)) people(id,label,organizers)
    else if (/^credit/.test(key)) people(id,'Credits')
    else if (/^acknowledg/.test(key)) people(id,'Acknowledgements')
    else if (/^(technical|infrastructure) support/.test(key)) people(id,label)

    else if (/results dissemination/.test(key)) proceedings = files(id,'Lab reports and slides')
    else if (/^lifeclef lab overview/.test(key)) files(id,'Overview paper and slides',proceedings)
    else if (/^papers describing/.test(key)) files(id,'Challenge papers',proceedings)
    else if (/^all working notes/.test(key)) files(id,'Working notes',proceedings)
    else if (/brief overview/.test(key)) files(id,'Lab overview')
    else if (/^results publication/.test(key)) files(id,'Results paper')
    else if (/^other resources/.test(key)) files(id,'Other resources')
    else if (/^(references|citation)/.test(key)) files(id,label)
    else assert.fail('Unclassified archive heading: '+label)
  }
  if (extra && !/<h[34] /.test(extra)) {
    if (/discourage reuse/.test(extra)) data('edition-details','Dataset warning')
    else if (/After the competition/.test(extra)) data('edition-details','Data access')
    else files('edition-details',extra.includes('Challenge banner') ? 'Challenge banner' : 'Task reports and resources')
  }
  if (resources.length) files('resources','Key resources')
  if (uploads) files('uploads','Attachments')
  files('papers-section','Publications')
  return groups
}

function contentsMenu(groups) {
  const list = items => '<ul>'+items.map(({id,label,children})=>
    `<li><a href="${id.endsWith('.html')?'':'#'}${id}">${escape(label)}</a>${children.length?list(children):''}</li>`
  ).join('')+'</ul>'
  return [...groups].filter(([,items])=>items.length).map(([name,items])=>{
    const open = /^(People|Papers)/.test(name) ? '' : ' open'
    return `<details class="section-group"${open}><summary>${escape(name)}</summary>${list(items)}</details>`
  }).join('\n')
}

// Move whole top-level sections in menu order. Nested headings, lists, tables
// and figures travel with their section, including anchors inside table cells.
function orderedArticle(groups, description, extra) {
  const order = new Map()
  function visit(items, nested=false) {
    for (const {id,label,children} of items) {
      order.set(id,{rank:order.size,label,nested})
      visit(children,true)
    }
  }
  for (const items of groups.values()) visit(items)

  if (extra) {
    const details = order.get('edition-details')
    if (details) {
      description += `\n<h3 id="edition-details">${escape(details.label)}</h3>${extra}`
    } else {
      // Keep old links to the former "Additional information" wrapper working.
      description += '\n'+extra.replace(/<h3 id="[^"]+">/,'$&<span id="edition-details"></span>')
    }
  }
  const headings = [...description.matchAll(/<h3 id="([^"]+)">/g)]
  if (!headings.length) return description
  const intro = description.slice(0,headings[0].index)
  const blocks = headings.map(({1:id,index},i)=>{
    assert(order.has(id),'Missing menu entry for '+id)
    const {rank,nested} = order.get(id)
    let html = description.slice(index,headings[i+1]?.index)
    if (nested) html = html.replace('<h3 ', '<h4 ').replace('</h3>', '</h4>')
    return {html,rank}
  })
  return intro + blocks.sort((a,b)=>a.rank-b.rank).map(block=>block.html).join('')
}

// Distinguish institutional marks from the charts, equations and example images
// in the same imported articles. Several early editions have no credits heading.
function formatPartners(html) {
  const mark = /logo|-(?:CNRS|cornell|UM\.|planagroeco|electrical_engeneering|Prost-ed-|caltech|loCos4Cloud|labexNumev|cetamada|MaDICS|chorusplus)/i
  return html.replace(/<img [^>]*src="([^"]+)"[^>]*>/g, (tag,src)=>
    mark.test(src) ? tag.replace('<img ','<img class="partner-logo" ') : tag)
    // The 2026 credits used a five-column table for independent partner links.
    .replace(/<div class="scroll-table" tabindex="0"><table>[\s\S]*?<\/table><\/div>/g, table=>
      table.includes('partner-logo') ? table.replace(/<\/?(?:div|table|tbody|tr|td|br)\b[^>]*>/g,' ') : table)
    .replace(/(?:<a [^>]+>\s*(?:<img class="partner-logo" [^>]+>|[^<>]+)\s*<\/a>\s*|<img class="partner-logo" [^>]+>\s*){2,}/g, row=>
      row.includes('partner-logo') ? '<span class="partner-row">'+row.replace(/\u00a0/g,' ')+'</span>' : row)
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
    const lab = archive.find(y=>y.year===year).lab || 'LifeCLEF'
    const title = record.name+' '+year
    const intro = isYear ? edition.summary : task?.summary || (file.endsWith('stereo') ? 'Can stereo recordings improve the identification of birds in natural soundscapes?' : 'Identify bird species by their calls and songs in recordings of natural soundscapes.')
    const nav = lab==='ImageCLEF' ? [] : [{name:year+' overview',id:'index'},...edition.tasks.map(t=>({name:t.name,id:slug(t.name)}))]
    const facts = task ? [['Dataset',task.dataset],['Evaluation',task.metric],['Results',task.results]].filter(([,v])=>v) : []
    const {removed,image,logo,heading,targets,description,extra,sections} = reader(record,file,year,edition.tasks)
    const resources = [...(task?.resources || [])]
    for (const link of researchLinks(removed)) {
      if (![description,extra].some(part=>part.includes(link.url)) &&
          !resources.some(r=>r.url.replace(/\/$/,'')===link.url.replace(/\/$/,'') || r.label===link.label)) resources.push(link)
    }
    const uploads = record.uploads.map(u=>resource(u.href,u.label)).join('') + (logo?resource(logo,'LifeCLEF logo'):'')
    const groups = contentsGroups({heading,isYear,sections,facts,resources,uploads,extra,description})
    const article = formatPartners(orderedArticle(groups,description,extra))
    const current = file.startsWith('birdclef-') ? 'birdclef' : file
    const hasWarning = year===2018 && file==='geolifeclef'
    const previous = archive.find(y=>y.year===year-1)
    const next = archive.find(y=>y.year===year+1)
    page('archive/'+year+'/'+file,title,`
<div class="past-head" ${theme(record.name)}>
<div class="wrap">
<div class="trail" role="navigation" aria-label="Breadcrumb"><a href="../../index.html#archive">← Past editions</a>
${isYear || !nav.length?'': '<span aria-hidden="true">/</span><a href="index.html">LifeCLEF '+year+'</a>'}
${current!==file?'<span aria-hidden="true">/</span><a href="birdclef.html">BirdCLEF</a>':''}</div>
<h1>${badge(task?.name || record.name)}${escape(record.name)} <span>${year}</span></h1>
<p>${escape(intro)}</p>
<div class="mobile-art">${image}</div>
${nav.length ? `<div class="siblings" role="navigation" aria-label="LifeCLEF ${year} challenges">${nav.map(({name,id})=>`<a href="${id}.html" ${id===current?'class="selected"':''} ${id===file?'aria-current="page"':''}>${badge(name)}${escape(name)}</a>`).join('')}</div>` : ''}
</div></div>
<div class="wrap reading">
<div class="index-box" role="navigation" aria-label="Page sections">
<div class="quick-links">
${facts.some(([k])=>k==='Dataset')?'<a href="#fact-dataset">Data</a>':''}
${facts.some(([k])=>k==='Results')?'<a href="#fact-results">Results</a>':''}
${resources.length?'<a href="#resources">Resources</a>':''}
<a href="#papers-section">Papers</a></div>
<details open class="contents-list"><summary id="contents">On this page</summary>
${contentsMenu(groups)}
<a class="origin" href="${escape(record.source)}">View on ImageCLEF ${icon('out')}</a></details>
</div>
<article aria-label="${escape(title)}">
<div id="record">${image}</div>

${hasWarning?'<p class="warning">The organizers advise against reusing this dataset because of errors in coastal patches.</p>':''}
${facts.length?`<h2 id="facts">Challenge summary</h2><dl aria-label="Challenge summary">${facts.map(([k,v])=>`<div id="fact-${k.toLowerCase()}"><dt>${k}</dt><dd>${escape(v)}</dd></div>`).join('')}</dl>`:''}
<h2 id="description">${targets}${heading}</h2>
<div class="legacy">${article}</div>
${resources.length?`<h2 id="resources">Key resources</h2><div class="resource-links">${resources.map(r=>resource(r.url,r.label)).join('')}</div>`:''}
${uploads?`<h2 id="uploads">Attachments</h2><div class="resource-links">${uploads}</div>`:''}
${related(year,isYear?null:current,icon).replace(/ +\n/g,'\n')}
</article>
</div>
<div class="wrap adjacent" role="navigation" aria-label="Adjacent editions">
${previous?`<a href="../../${taskPath(year-1)}">← ${previous.lab || "LifeCLEF"} ${year-1}</a>`:''}
<a href="${next?'../../'+taskPath(year+1):'../../index.html'}">${next?.lab || "LifeCLEF"} ${year+1} →</a>
</div>`,escape(intro))
  }
  checkArchiveCopy()
}
