import {badge,buildIdentity,theme} from './identity.mjs'
import {repairLinks} from './link-repairs.mjs'
import {bibliography} from './bibliography.mjs'
import {buildHistory,taskPath} from './history.mjs'
import {readFileSync, writeFileSync} from "node:fs"
import assert from "node:assert/strict"

const load = name => JSON.parse(readFileSync('content/'+name+'.json', 'utf8'))
const [challenges, archive, teams, credits] = ['challenges','archive','teams','credits'].map(load)
buildIdentity(challenges.map(c=>c.id))
const source = 'https://www.imageclef.org/LifeCLEF2027'
const clef = 'https://clef2027.clef-initiative.eu/'
const paths = {
  out: 'M5 19 19 5M6 5h13v13',
  right: 'M3 12h18m-8-8 8 8-8 8',
  down: 'M12 3v18m-8-8 8 8 8-8',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  menu: 'M2 7h20M2 17h20',
  focus: 'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4',
  sound: 'M2 11v2m4-6v10m4-14v18m4-14v10m4-8v6m4-4v2',
  photo: 'M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 8h.1',
  text: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',
  search: 'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'
}
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
const link = (url, label) => `<a href="${url}">${label} ${icon('out')}</a>`
const details = (title, body) => `<details><summary>${badge(title)}${title}</summary>${body}</details>`
const people = name => teams[name].map(p=>`<p><b>${p.name}</b><br>${p.affiliation}</p>`).join('')
const logo = '<a class="brand" href="index.html"><img src="assets/lifeclef-white.svg" width="86" height="55" alt="LifeCLEF home"></a>'
function page(file, title, body, description) {
 const base = '../'.repeat(file.split('/').length-1)
 const brand = logo.replace('href="','href="'+base).replace('src="','src="'+base)
 const home = file==='index' ? '' : base+'index.html'
 writeFileSync('docs/'+file+'.html', `<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · LifeCLEF</title>
<meta name="description" content="${description || 'Explore LifeCLEF 2027 biodiversity challenges, participation information and past editions from 2014 to 2026.'}">
<link rel="icon" href="${base}assets/mark.svg"><link rel="stylesheet" href="${base}style.css">
<script defer src="${base}site.js"></script></head>
<body class="${home?'inner':'home'}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="Main">${['Challenges','Schedule','Archive','About'].map(n=>`<a href="${home}#${n.toLowerCase()}">${n}</a>`).join('')}</nav>
<a class="conference" href="${clef}">CLEF 2027 ${icon('out')}</a>
<button id="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
</div></header>
<main id="main" tabindex="-1">${repairLinks(body)}</main>
<footer><div class="wrap bar">${brand} <a href="${base}publications.html">Publications</a> ${link(source,'Original LifeCLEF site')} <a href="#main">Back to top ↑</a></div></footer>
</body></html>\n`)
}

const cards = challenges.map(c=>`
<a class="card" ${theme(c.name)} href="${c.id}.html">
<img src="assets/${c.id}.webp" width="618" height="410" alt="">
<div><span class="emblem">${badge(c.name)}</span><h3>${c.name} ${icon('right')}</h3>
<p>${c.summary}</p><small>${icon(({Audio:'sound',Images:'photo',Text:'text'})[c.type])} ${c.type}</small></div></a>`).join('')

const years = archive.map(y=>`
<div class="year"><h3><a href="${taskPath(y.year)}" aria-label="LifeCLEF ${y.year} overview">${y.year} ${icon('right')}</a></h3>
<div>${y.tasks.map(t=>`<a href="${taskPath(y.year,t)}" aria-label="${t.name} ${y.year}">${badge(t.name)}${t.name}</a>`).join('')}</div></div>`).join('')
page('index','Biodiversity challenges 2027',`
<div class="hero"><div class="wrap">
<div class="eyebrow">Biodiversity research lab</div>
<h1>LifeCLEF <span>2027</span></h1>
<p>Advancing automated species identification and biodiversity monitoring through international machine learning challenges.</p>
<div class="actions"><a class="button" href="#challenges">Explore challenges ${icon('down')}</a>
<a href="#schedule">${icon('calendar')} View schedule</a></div>
<aside aria-label="Keel-billed toucan">${icon('focus')} <i lang="la">Ramphastos sulfuratus</i></aside>
</div></div>
<section class="wrap" id="challenges">
<div class="row"><h2>2027 challenges</h2>
<div class="switch" role="group" aria-label="View challenges">
${['grid','list'].map(v=>`<button aria-controls="challenge-cards" data-mode="${v}" aria-label="${v} view" aria-pressed="${v==='grid'}">${icon(v)}</button>`).join('')}</div></div>
<div class="cards" id="challenge-cards">${cards}</div>
<p class="note">Challenge descriptions are provisional. Full 2027 task specifications are coming soon.</p>
</section>
<section id="schedule"><div class="wrap split">
<div><h2>Schedule &amp; participation</h2><p>Registration for the LifeCLEF lab is free. Conference registration is separate.</p>
<a class="button" href="https://clef-labs-registration.dipintra.it/registrationForm.php">Lab registration ${icon('out')}</a></div>
<div>
<div class="date">Challenge deadlines <b>TBD</b></div>
<div class="date">Working notes due <b>TBD</b></div>
<div class="date">${link(clef,'CLEF conference')}<b>14–17 September 2027<br>Bucharest, Romania</b></div>
${details('How do I participate?',`<p>Register for the lab to receive updates. Choose a challenge and follow its instructions for dataset access and submissions once those are published.</p>`)}
${details('What are working notes?',`<p>Each team must submit a paper describing its runs in enough detail for others to reproduce them. Working notes are published in the CEUR Workshop Proceedings.</p><p>${link(clef+'calls/','Submission instructions')}</p>`)}
</div></div></section>
<section class="wrap" id="archive">
<div class="row"><h2>Past editions</h2>
<label>${icon('search')}<input type="search" aria-label="Search archive by year or challenge" aria-describedby="archive-status" placeholder="Search year or challenge"></label></div>
<p class="note" id="archive-status" role="status">${archive.length} editions · ${archive.flatMap(y=>y.tasks).length} challenges</p>
<a class="all-papers" href="publications.html">Browse publications ${icon('right')}</a>
${years}
</section>
<section id="about"><div class="wrap split">
<div><div class="about-heading"><h2>About LifeCLEF</h2>
<img src="assets/lifeclef-color.svg" width="64" height="41" alt=""></div>
<p>Since 2014, LifeCLEF has brought researchers together to test how well computers recognize life in images, sound and text. Shared datasets and evaluation methods let teams compare their results on the same ecological questions.</p>
<p>LifeCLEF is part of the ${link('https://www.clef-initiative.eu/','CLEF initiative')}.</p>
<img src="assets/forest.webp" width="618" height="410" loading="lazy" alt=""></div>
<div><h3>Organizing team</h3>${Object.keys(teams).map(k=>details(k,people(k))).join('')}
${details('Partners & credits','<div class="credits">'+credits.map(c=>link(c.url,c.name)).join('')+'</div><p>Photography from Pexels. These photos are independent of the competition datasets.</p><div class="credits">'+load("photos").map(p=>link(p.url,p.subject+" by "+p.name)).join("")+'</div>')}
</div></div></section>`)

for(const c of challenges){
 const team=Object.keys(teams).find(k=>k.startsWith(c.name))
 const previous=archive[0].tasks.find(t=>t.name===c.name)
 assert(team && previous && /^[a-z]+$/.test(c.id))
 page(c.id,c.name+' 2027',`<section class="wrap">
 <a href="index.html#challenges">← All challenges</a>
 <div class="split task" ${theme(c.name)}><div><img class="task-logo" src="assets/${c.id}-logo.svg" alt=""><div class="eyebrow">LifeCLEF 2027 · ${c.type}</div>
 <h1>${c.name}</h1><h2 class="question">${c.question}</h2><p>${c.description}</p>
 <p class="note">Provisional overview based on <a href="${taskPath(2026,previous)}">the 2026 task</a>. The 2027 specifications are still being prepared.</p></div>
 <img src="assets/${c.id}.webp" width="618" height="410" alt=""></div>
 <div class="split"><div><h2>Task details</h2>
 ${['Dataset & access','Evaluation & rules','Submission deadline'].map(k=>`<div class="date">${k}<b>TBD</b></div>`).join('')}
 <a class="button" href="index.html#schedule">How to participate ${icon('right')}</a></div>
 <div><h2>Organizers</h2>${people(team)}</div></div></section>`)
}

writeFileSync('docs/publications.json',bibliography(page, icon, archive))
buildHistory(archive, page, icon)
