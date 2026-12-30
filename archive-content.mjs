// Presentation only. The imported HTML and attachments remain in content/records.
const logistics = [
  /^(?:tentative )?(?:schedule|timeline|programme)|^news$|^registration|^how to (?:register|participate)/i,
  /^(?:participation requirements|submission instructions|task participation|run format$|submission format$|frequently asked|kaggle competition|testing$|rules$|reward$|prizes$)/i,
  /^(?:publication(?: track)?$|(?:CEUR )?working notes|CLEF conference|LifeCLEF 2026 at CLEF|competition information)/i,
  /^LifeCLEF \d{4} Workshop|^(?:Monday|Wednesday|Thursday) \d|^\d.*(?:session|poster|break)/i,
]

export function archiveContent(record) {
  const titles = new Map(record.sections)
  const blocks = record.html.split(/(?=<h[34] id="section-\d+">)/)
  const kept = [], removed = []
  for (const block of blocks) {
    const id = block.match(/^<h[34] id="(section-\d+)">/)?.[1]
    const title = titles.get(id) || ''
    if (logistics.some(pattern=>pattern.test(title))) removed.push(block)
    else kept.push(block)
  }
  // Some pages have participation notices inside scientific sections.
  function omit(text) {
    removed.push(text)
    return ''
  }
  const html = kept.join('')
    // PlantCLEF 2019's late entry is a results correction, including two charts.
    .replace('Late submission out of the official evaluation campaign','Unofficial CMP results')
    .replace('The CMP team encountered a bug when creating the run files. Here are the results that the team could have obtained with their methods explained in their working note. Officially the Holmes team remains the winning team of the challenge.', 'Holmes won the official competition. The charts below show the scores CMP could have achieved without an error in the generation of its run files.')
    .replace(/(?:The dataset for the video-based fish identification task will be released in two times: )?The participants will first have access to the training set and a few months later, they will be provided with the (?:testing|whole test) set\.\s*/gi,'')
    .replace(/ Each run file has to be named as "teamname_runX.run".*?The run file has to contain as much lines as the total number of species recommendations/, 'The output contained one line per species recommendation')
    .replace(' and a maximum of XX recommendations per occurrence','')
    .replace(/ \(will be announced later\)/gi,'')
    .replace('<b>The final performance will be provided only on the LifeCLEF web.</b><br/>','')
    .replace(/<br\/>\s*<b>Test Platform:<\/b> TBA/,'')
    .replace('<li>Species x Country relevance TBD</li>','')
    .replace('The ONNX model will have to have &lt;1 GB and will have to be uploaded together with a script for running the inference (run.py).','The ONNX model size limit was 1 GB.')
    .replace('10.02.2015 The public packages','The public packages')
    .replace(/(is|are) now available/g,'$1 available')
    .replace(/The participants must provide a run file[^.]*?TeamName_runX\.XML[^.]*\. The run file must must contain/, 'The XML output included')
    .replace(/The participants must provide a run file [^<]+?TeamName_whalerun_X\.txt[^.]*\. The run file must contain as much lines as the number of discovered matches, each match being a triplet of the form:/, 'The whale identification output listed one match per line in this format:')
    .replace('Ax example of XML run file is', 'An example XML file is')
    .replace(/<p>[\s\S]*?<\/p>/g, paragraph=>{
      const text = paragraph.replace(/<[^>]+>/g,'').trim()
      if (/^(?:For each submitted run|Optionally, you can add|The participants are required to participate|Being part of scientific research, the participants|The evaluation process will require you to submit|News: 21\/05|Tweets by @LifeCLEF)/i.test(text)) return omit(paragraph)
      return paragraph
        .replace(/The download link of training data is now available through the <a [^>]+>registration interface<\/a>\./i,omit)
        .replace(/The test set as well as the list of the XX candidate species[^<]+registration\)\./,omit)
        .replace(/Each participating group is allowed to submit up to 4 runs?[^.]*\./gi,omit)
        .replace(/\s*\(see next section on how to do that\)/gi,'')
        .replace(/\s*\(Links will be announced\.?\)/gi,'')
        .replace(/\s*\(to be published soon\)/gi,'')
    })
    .replace(/<li>(?:(?!<\/li>)[\s\S])*?working notes submission procedure\.\s*(?:<\/p>)?<\/li>/gi,omit)
    .replace(/<li>LifeCLEF<\/li>\s*<\/ul>/g,'</ul>')
    .replace(/<td>\s*News\s*<\/td>/gi,'<td>Data and publications</td>')
    .replace(/<a [^>]*>Tweets by @LifeCLEF<\/a>/g,omit)
  return {html,removed:removed.join('\n')}
}

// Salvage research links embedded in workshop programmes and registration steps.
export function researchLinks(removed) {
  const links = new Map()
  for (const line of removed.split(/\n|<li>/)) {
    for (const [,url] of line.matchAll(/href="([^"]+)"/g)) {
      let label
      if (/^\.\.\/files\/.*\.pdf$|docs\.google\.com\/presentation/.test(url)) {
        label = line.split('<a href=')[0].replace(/<[^>]*>/g,'').trim()
          .replace(/^\d+:\d+\s*[-→]\s*\d+:\d+\s*|^\d+’\s*/,'').replace(/\s*-\s*$/,'')
          .replaceAll('&amp;','&')
      } else if (/(?:crowdai\.org|aicrowd\.com)\/challenges\//i.test(url)) label='AIcrowd challenge'
      else if (/kaggle\.com\/competitions\//i.test(url)) label='Kaggle competition'
      else if (/huggingface\.co\/spaces\//i.test(url)) label='Hugging Face competition'
      else if (/example_output\.xml/.test(url)) label='Sample detection output'
      else if (/sabiod\.org\/SBCP/.test(url)) label='Stereo recordings'
      else if (/otmedia\.lirmm\.fr\/LifeCLEF/.test(url)) label='GeoLifeCLEF data'
      if (label) links.set(url,label)
    }
  }
  return Array.from(links,([url,label])=>({url,label}))
}
