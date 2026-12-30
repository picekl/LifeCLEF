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
const registration = 'https://clef-labs-registration.dipintra.it/registrationForm.php'
const calendar = clef+'dates/'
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
<meta name="description" content="${description || 'Explore LifeCLEF 2027 biodiversity challenges, participation information and the archive including ImageCLEF plant tasks from 2011.'}">
<link rel="icon" href="${base}assets/mark.svg"><link rel="stylesheet" href="${base}style.css">
<script defer src="${base}site.js"></script></head>
<body id="top" class="${home?'inner':'home'}">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="Main">${['Challenges','Schedule','Archive','About'].map(n=>`<a href="${home}#${n.toLowerCase()}">${n}</a>`).join('')}</nav>
<a class="conference" href="${clef}">CLEF conference ${icon('out')}</a>
<button id="menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
</div></header>
<main id="main" tabindex="-1">${repairLinks(body)}</main>
<footer><div class="wrap bar">${brand} <a href="${base}publications.html">Publications</a> ${link(source,'Original LifeCLEF site')} <a href="#top">Back to top ↑</a></div></footer>
</body></html>\n`)
}

const cards = challenges.map(c=>`
<a class="card" ${theme(c.name)} href="${c.id}.html">
<img src="assets/${c.id}.webp" width="618" height="410" alt="">
<div><span class="emblem">${badge(c.name)}</span><h3>${c.name} ${icon('right')}</h3>
<p>${c.summary}</p><small>${icon(({Audio:'sound',Images:'photo',Text:'text',Multimodal:'grid'})[c.type])} ${c.type}</small></div></a>`).join('')

const yearPicker = archive.map(({year})=>`<button type="button" aria-pressed="false" aria-controls="archive-results">${year}</button>`).join('')
const years = archive.map(({year,tasks,lab="LifeCLEF"})=>{
 const highlight = load('history/'+year).summary.split('. ')[0].replace(/\.$/, '')
 return `
<article class="year" data-year="${year}" data-lab="${lab}">
<a class="edition-cover" href="${taskPath(year)}${lab==="ImageCLEF"?"#fact-results":""}">
<h3>${lab} <span>${year}</span></h3>
<p>${highlight}.</p>
<strong>${lab==="ImageCLEF"?"Results":"Edition overview"} ${icon('right')}</strong></a>
<div>${tasks.map(t=>`<a href="${taskPath(year,t)}" aria-label="${lab==="ImageCLEF"?"Plant Identification · ":""}${t.name} ${year}, ${t.topic}" ${theme(t.name)}>
${badge(t.name)}<span><b>${lab==="ImageCLEF"?"Plant Identification":t.name}</b>${t.topic}</span>${icon('right')}</a>`).join('')}</div>
</article>`
}).join('')
page('index','Biodiversity challenges 2027',`
<div class="hero"><div class="wrap">
<div class="eyebrow">Biodiversity research lab</div>
<h1>LifeCLEF <span>2027</span></h1>
<p>Study biodiversity with machine learning. Choose from five challenges using images, sound or text.</p>
<div class="actions"><a class="button" href="#challenges">Explore challenges ${icon('down')}</a>
<a href="#schedule">${icon('calendar')} View schedule</a></div>
<aside aria-label="Keel-billed toucan">${icon('focus')} <i lang="la">Ramphastos sulfuratus</i></aside>
</div></div>
<section class="wrap" id="challenges">
<div class="row"><h2>2027 challenges</h2>
<div class="switch" role="group" aria-label="View challenges">
${['grid','list'].map(v=>`<button aria-controls="challenge-cards" data-mode="${v}" aria-label="${v} view" aria-pressed="${v==='grid'}">${icon(v)}</button>`).join('')}</div></div>
<p class="note">Topics are provisional. Datasets, rules and deadlines will follow.</p>
<div class="cards" id="challenge-cards">${cards}</div>
</section>
<section id="schedule"><div class="wrap split">
<div><h2>Schedule &amp; participation</h2>
<p>Select your task under LifeCLEF on the registration form. Teams register once, free of charge. Conference registration is separate.</p>
<p>Each team must submit a paper explaining how to reproduce its results. CLEF calls this a working note.</p>
<a class="button" href="${registration}">Register your team ${icon('out')}</a>
</div>
<div>
<h3>2027 dates</h3>
<div class="date">Lab registration closes <b>16 April</b></div>
<div class="date">Challenge submissions <b>To be announced</b></div>
<div class="date">Working notes due <b>21 May</b></div>
<div class="date">${link(calendar,'CLEF conference')}<b>7–10 September<br>Bucharest, Romania</b></div>
</div></div></section>
<section class="wrap" id="archive">
<div class="row"><h2>Past editions</h2>
<a class="all-papers" href="publications.html">Browse publications ${icon('right')}</a></div>
<div class="archive-tools" hidden>
<label>${icon('search')}<input type="search" aria-label="Search archive by year or challenge" aria-describedby="archive-status" placeholder="Search year or challenge"></label>
<div class="year-picker" role="group" aria-label="Browse by year"><button type="button" aria-pressed="false" aria-controls="archive-results">All</button>${yearPicker}</div></div>
<p class="note" id="archive-status" role="status">${archive.length} editions · ${archive.flatMap(y=>y.tasks).length} challenges</p>
<div id="archive-results">${years}</div>
</section>
<section id="about"><div class="wrap split">
<div class="about-intro"><div class="about-heading"><h2>About LifeCLEF</h2>
<img src="assets/lifeclef-color.svg" width="64" height="41" alt=""></div>
<p>Since 2014, LifeCLEF has brought ecologists and machine learning researchers together to study biodiversity. Teams use shared datasets and evaluation criteria to compare their methods.</p>
<p>LifeCLEF is part of the ${link('https://www.clef-initiative.eu/','CLEF initiative')}.</p>
<img src="assets/forest.webp" width="618" height="410" loading="lazy" alt=""></div>
<div class="about-team"><h3>Organizing team</h3>${people('Overall coordination')}</div>
<div class="about-partners">
<h3>Partners &amp; credits</h3>
<div class="credits">${credits.map(c=>link(c.url,c.name)).join('')}</div>
</div></div></section>`)

for(const c of challenges){
 const team=Object.keys(teams).find(k=>k.startsWith(c.name))
 const previous=archive[0].tasks.find(t=>t.name===c.name)
 assert(team && previous && /^[a-z]+$/.test(c.id))
 page(c.id,c.name+' 2027',`<section class="wrap challenge">
 <div class="task-nav"><a href="index.html#challenges">← All challenges</a>
 <details><summary>Switch challenge</summary><div>${challenges.filter(t=>t!==c).map(t=>`<a href="${t.id}.html">${badge(t.name)}${t.name}</a>`).join('')}</div></details></div>
 <div class="split task" ${theme(c.name)}><div>
 <div class="eyebrow">${badge(c.name)}LifeCLEF 2027 · Task ${c.number} · ${c.type}</div>
 <h1>${c.name}</h1><h2 class="question">${c.question}</h2>
 <p>${c.description}</p></div>
 <img src="assets/${c.id}.webp" width="618" height="410" alt=""></div>
 <div class="split task-details"><div><h2>Data and evaluation</h2>
 <p>This task is a preview. The organizers will confirm the dataset, scoring rules and deadline.</p>
 <a href="${taskPath(2026,previous)}">Explore the 2026 task ${icon('right')}</a>
 <h2>Registration</h2>
 <p>Register once per team, free of charge. Under LifeCLEF, select <strong>Task ${c.number} · ${c.name}</strong>.</p>
 <a class="button" href="${registration}">Register your team ${icon('out')}</a>
 <p>Teams must submit a paper describing their methods. <a href="index.html#schedule">Dates and requirements</a></p></div>
 <div><h2>Organizers</h2>${people(team)}${link(source,'Contact the organizers')}</div></div></section>`)
}

writeFileSync('docs/publications.json',bibliography(page, icon, archive))
buildHistory(archive, page, icon)
