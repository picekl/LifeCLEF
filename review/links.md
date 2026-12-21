# External link review

Checked 838 distinct HTTP and HTTPS destinations across 78 generated pages and `content/overviews.json` and `content/publications.json`.
The [full report](links.json) records the source files, UTC check time, outcome and final HTTP status for each URL.

| Outcome | URLs |
| --- | ---: |
| connection | 10 |
| direct | 615 |
| http-error | 43 |
| not-found | 4 |
| redirected | 124 |
| restricted-or-unsupported | 23 |
| timeout | 7 |
| tls | 12 |

## How to interpret these checks

The checker sends HEAD requests to public addresses and retries unsuccessful responses with a size-limited range request where possible, following up to eight redirects. It skips fragments and never downloads datasets. A 2xx response confirms that a server responded. It cannot confirm that a resource is still correct, available without login or licensed for reuse.

Review 404 and 410 responses first. Some servers reject HEAD requests, require authentication or block automated traffic. DNS, TLS and connection failures may be temporary. Preserve original citations while investigating replacements.

Run `python3 scripts/links.py` from the repository root for a fresh check, or add `--reuse` to check only new URLs. Requires Beautiful Soup and curl.

## Destinations to review

| Outcome | Destination | Sources |
| --- | --- | ---: |
| not-found 404 | `http://clef2018.clef-initiative.eu/index.php?page=Pages%2Fprogramme.html` | 1 |
| not-found 404 | `http://lifeclef.org/2014` | 3 |
| not-found 404 | `http://medgift.hevs.ch:8080/ImageClefEvents/` | 6 |
| not-found 404 | `https://www.ecir2021.eu/` | 1 |
| connection  | `https://web.archive.org/web/20191022162230/http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/main/` | 1 |
| connection  | `https://web.archive.org/web/20191022162237/http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2017/short/` | 1 |
| connection  | `https://web.archive.org/web/20201021014751/http://sabiod.univ-tln.fr/ICML4B2013_book.pdf` | 1 |
| connection  | `https://web.archive.org/web/20210918192119/http://clef2014.clef-initiative.eu/index.php?page=Pages/instructions_for_authors.html` | 1 |
| connection  | `https://web.archive.org/web/20220303174829/https://www.fsa.usda.gov/programs-and-services/aerial-photography/imagery-programs/naip-imagery/` | 3 |
| connection  | `https://web.archive.org/web/20240330134540/http://sabiod.univ-tln.fr/icml2013/challenge_description.html` | 1 |
| connection  | `https://web.archive.org/web/20240424053150/http://clef2021.clef-initiative.eu/index.php?page=Pages/programme.html` | 1 |
| connection  | `https://web.archive.org/web/20240719051615/https://sabiod.univ-tln.fr/` | 4 |
| connection  | `https://web.archive.org/web/20240719053120/http://sabiod.univ-tln.fr/nips4b/challenge1.html` | 1 |
| connection  | `https://web.archive.org/web/20250614020100/http://clef2021.clef-initiative.eu/` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000015600XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000018114XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000026690XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000027113XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000027409XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000028620XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000032898XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000040940XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000050898XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000065953XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000065958XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000067108XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000069181XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000069409XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000070068XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000073372XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000087600XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000090565XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000091749XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000092484XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000092909XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000093748XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000110159XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000111130XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000116877XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000116894XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000132765XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000133409XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000133683XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000155003XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000155936XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000155955XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000156540XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000158123XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:cel-img:000191950XS.jpg` | 1 |
| http-error 503 | `http://www.tela-botanica.org/appli:identiplante` | 2 |
| http-error 503 | `http://www.tela-botanica.org/appli:pictoflora` | 2 |
| http-error 503 | `http://www.tela-botanica.org/site:accueil?langue=en` | 2 |
| http-error 503 | `https://doi.org/10.57745/ZDNOGF` | 1 |
| http-error 503 | `https://earthexplorer.usgs.gov/` | 1 |
| http-error 999 | `https://www.linkedin.com/in/daniellabiffiphd` | 2 |
| http-error 999 | `https://www.linkedin.com/in/julienchamp/?originalSubdomain=fr` | 3 |
| http-error 999 | `https://www.linkedin.com/in/vojtech-cermak-24a173114` | 1 |
| restricted-or-unsupported 403 | `http://ptak.felk.cvut.cz/personal/sulcmila/models/LifeCLEF2018/` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.1145/2390832.2390843` | 2 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.1svgnx` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.bpst9c` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.d9vgqp` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.feenmn` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.ftdyfi` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.pzgnxq` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.vqsrdc` | 2 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.wrhgft` | 2 |
| restricted-or-unsupported 403 | `https://doi.org/10.15468/dl.xsqc29` | 1 |
| restricted-or-unsupported 403 | `https://doi.org/10.5066/F7F76B1X` | 1 |
| restricted-or-unsupported 403 | `https://learnopencv.com/mean-average-precision-map-object-detection-model-evaluation-metric/` | 1 |
| restricted-or-unsupported 403 | `https://www.birds.cornell.edu/home/` | 1 |
| restricted-or-unsupported 403 | `https://www.birds.cornell.edu/home/staff/holger-klinck/` | 6 |
| restricted-or-unsupported 403 | `https://www.birds.cornell.edu/home/staff/stefan-kahl-2/` | 6 |
| restricted-or-unsupported 403 | `https://www.gbif.org` | 1 |
| restricted-or-unsupported 403 | `https://www.gbif.org/` | 6 |
| restricted-or-unsupported 403 | `https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c` | 1 |
| restricted-or-unsupported 403 | `https://www.unige.ch/` | 7 |
| restricted-or-unsupported 403 | `https://www.unige.ch/medecine/isg/en/staff/andrew-durso/` | 6 |
| restricted-or-unsupported 403 | `https://www.unige.ch/medecine/isg/staff/current-members/isabelle-bolon` | 3 |
| restricted-or-unsupported 403 | `https://www.unige.ch/medecine/isg/staff/current-members/rafael-ruiz-de-castaneda` | 3 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2018/` | 1 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/GLC_2018.csv` | 1 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/PL_complete.csv` | 1 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/PL_trusted.csv` | 1 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/noPlant.csv` | 1 |
| timeout  | `http://otmedia.lirmm.fr/LifeCLEF/GeoLifeCLEF2019/rasters%20GLC19/` | 1 |
| timeout  | `http://sabiod.org/SBCP` | 3 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-PubTestMetadata.csv` | 1 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-TrainMetadata-HM.csv` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-TrainMetadata-iNat.csv` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-ValMetadata.csv` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-pubtest.tar.gz` | 1 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-large_size.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-medium_size.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-train-small_size.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-trainHMP.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-large_size.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-medium_size.tar.gz` | 2 |
| tls  | `https://ptak.felk.cvut.cz/plants/plants/SnakeCLEF2023/SnakeCLEF2023-val-small_size.tar.gz` | 2 |
