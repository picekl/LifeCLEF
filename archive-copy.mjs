// Reviewed edits apply only to exact text fragments in the historical reader.
// The imported HTML remains the source for markup, links and scientific data.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const edits = new Map(Object.entries(JSON.parse(readFileSync('content/archive-copy.json','utf8'))))
const unused = new Set(edits.keys())
const numbers = text => (text.match(/\d+(?:[.,]\d+)*/g) || []).sort()
for (const [before, after] of edits) {
  assert.deepEqual(numbers(after), numbers(before), 'Check numeric values in '+before)
  assert(!/[<>]/.test(after))
}

export function editArchiveCopy(html) {
  return html.replace(/<math\b[^>]*>[\s\S]*?<\/math>|<[^>]+>|[^<]+/gi, part=>{
    if (part.startsWith('<')) return part
    const key = part.trim().replace(/\s+/g,' ')
    if (!edits.has(key)) return part
    unused.delete(key)
    return part.replace(part.trim(),()=>edits.get(key))
  })
    .replace(/<p>\s*<\/p>/g,'')
    .replace('<strong>Please DO NOT</strong> download the full Xeno-canto', 'The organizers asked teams <strong>not to download</strong> the full Xeno-canto')
    .replace(/or (<a href="[^"]+\/100737">)not<\/a> even though/, 'but may be absent from $1other recordings</a>, even though')
}

export function checkArchiveCopy() {
  assert.equal(unused.size,0,'Unused archive edits: '+[...unused].map(s=>s.slice(0,55)).join('\n'))
}
