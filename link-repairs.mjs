import {readFileSync} from 'node:fs'
const fixes = new Map(Object.entries(JSON.parse(readFileSync('content/link-repairs.json','utf8'))))

// Change destinations only. Keep the archived words and original source records intact.
const labels = new Map([
  ['http://www-sop.inria.fr/members/Alexis.Joly/Lifeclef2014.pdf','HAL record'],
  ['http://www.theplantlist.org/','The Plant List 1.1 (archived dataset)'],
  ['http://chelsa-climate.org/downloads/','CHELSA v1.1 climatologies'],
  ['http://www.cgiar-csi.org/data/global-aridity-and-pet-database','Global Aridity and PET Database']
])
export function repairLinks(html) {
  html = html.replace(/<a href="([^"]+)">[^<]*<\/a>/g,(anchor,href)=>{
    const url = href.split('#')[0]
    return fixes.has(url) && labels.has(url) ? `<a href="${url}">${labels.get(url)}</a>` : anchor
  })
  return html.replace(/href="(https?:\/\/[^"]+)"/g,(original,encoded)=>{
    const [url,...fragment]=encoded.replaceAll('&amp;','&').split('#')
    const replacement=fixes.get(url)
    if(!replacement)return original
    if(!/^https?:\/\/[^\s"<>]+$/.test(replacement)) throw Error('Invalid replacement for '+url)
    const suffix=fragment.length&&!replacement.includes('#')?'#'+fragment.join('#'):''
    return 'href="'+(replacement+suffix).replaceAll('&','&amp;')+'"'
  })
}
