// SVG reconstructions of the LifeCLEF / FGVC brand board. The palette was sampled from the Figma viewer.
import {writeFileSync} from 'node:fs'
const clef = 'M91 93C74 59 0 64 0 123C0 181 75 186 93 150L71 136C60 158 28 151 28 123C28 92 59 89 71 108ZM106 112H134V188H178V212H106ZM150 72H220V96H178V110H212V132H178V148H220V172H150ZM236 148H336V214H312V172H294V206H272V172H236Z'
const life = 'M54 0H64V70L54 69ZM89 83H111V93H95ZM123 0H127V66H123ZM150 0H190V4H154V26H184V30H154V66H150ZM206 0H246V4H210V33H242V37H210V62H246V66H206Z'
const svg = (box,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>\n`
const marks={
 fungi:['#a28a64','M11 42C11 1 69 1 69 42Q69 44 66 44Q40 42 14 44Q11 44 11 42ZM28 49Q28 72 41 71Q54 71 54 49M24 32h.2M29 24h.2'],
 plant:['#96b349','M21 66C14 14 47 28 60 7C78 41 58 72 21 66ZM10 73Q38 59 54 28'],
 snake:['#51a7a8','M57 70C77 55 80 13 53 12Q24 9 16 35C14 40 6 46 12 53Q20 62 37 52C46 47 62 49 61 32L58 28M35 39Q41 38 44 32M17 56Q11 68 6 61M11 63L10 58'],
 bird:['#d9bf44','M6 73Q22 45 62 19M13 64Q20 40 27 35L29 41V31C41 19 64 4 72 13Q79 19 58 35Q20 71 13 64Z'],
 geolife:['#c56630','M40 62Q3 23 30 11C47 3 65 19 57 37Q52 49 40 62ZM46 27a6 6 0 1 1-12 0a6 6 0 1 1 12 0M20 55H18L8 72H61L71 55H63'],
 animal:['#6b6a96','M26 61C22 45 43 31 55 45C73 66 36 76 29 66ZM18 33C9 25 4 35 13 43C21 52 28 41 18 33ZM34 19C29 8 18 14 23 26C29 37 39 31 34 19ZM54 23C57 9 44 6 42 19C39 33 51 35 54 23ZM69 35C75 23 63 18 57 30C51 42 63 47 69 35Z'],
 marine:['#768ee6','M40 9L28 15L35 17Q28 28 32 38H48Q52 28 45 17L52 15ZM32 38Q37 50 21 53Q6 56 6 69Q10 57 29 58Q22 62 23 70Q25 62 40 59Q55 62 57 70Q58 62 51 58Q70 57 74 69Q74 56 59 53Q43 50 48 38M36 43h.2M44 43h.2'],
 pest:['#51a7a8','M24 22Q40 15 56 22C70 43 65 64 40 65C15 64 10 43 24 22ZM24 22Q30 2 50 11L56 22M34 8Q29 1 20 2M46 8Q51 1 60 2M40 20V64M22 23H15L7 16M17 36H11L5 45M18 48L13 52L16 62L10 70M58 23H65L73 16M63 36H69L75 45M62 48L67 52L64 62L70 70M44 31a4 4 0 1 1-8 0a4 4 0 1 1 8 0M30 40a3 3 0 1 1-6 0a3 3 0 1 1 6 0M56 40a3 3 0 1 1-6 0a3 3 0 1 1 6 0M36 54l-5-4-1 4 5 4ZM44 54l5-4 1 4-5 4Z']
}
function markFor(name) {
  const challenge = name?.toLowerCase().split('clef')[0]
  const historicalAliases = {fathomnet: 'marine', fish: 'marine', sea: 'marine', experlife: 'plant'}
  return marks[historicalAliases[challenge] ?? challenge]
}

export function badge(name) {
  const mark = markFor(name)
  if (!mark) return ''
  const [color, path] = mark
  return `<svg aria-hidden="true" class="species" style="--accent:${color}" viewBox="0 0 80 80"><path d="${path}"/></svg>`
}

export function theme(name) {
  const mark = markFor(name)
  return mark ? `style="--accent:${mark[0]}"` : ''
}

export function buildIdentity(challengeIds) {
  const save = (name, body) => writeFileSync('docs/assets/'+name+'.svg', body)
  for (const [variant, ink, accent] of [['white', '#fff', '#fff'], ['color', '#000', marks.plant[0]]]) {
    save('lifeclef-'+variant, svg('0 0 336 214', `<path fill="${ink}" d="${clef}"/><path fill="${accent}" d="${life}"/>`))
  }
  save('mark', svg('-22 -82 380 380', `<rect x="-22" y="-82" width="380" height="380" rx="60" fill="#0b241c"/><path fill="white" d="${clef}"/><path fill="${marks.plant[0]}" d="${life}"/>`))
  for (const id of challengeIds) {
    const [color, path] = marks[id]
    const symbol = `<path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`
    save(id+'-logo', svg('0 0 385 80', symbol+`<path transform="translate(94 -31) scale(.5)" d="${clef}"/><text x="211" y="35" font-family="Helvetica Neue,Arial,sans-serif" font-weight="300" font-size="40" fill="${color}">${id.toUpperCase()}</text>`))
  }
}
