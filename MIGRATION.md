# Historical archive migration

The [homepage archive](docs/index.html#archive) now opens local copies for every indexed edition from 2014 through 2026. Each copy links back to its original source. Historical deadlines, competition rules and event information are preserved in context. The 2027 pages remain provisional.

## ImageCLEF plant tasks before LifeCLEF

The [2011](docs/archive/2011/plantclef.html), [2012](docs/archive/2012/plantclef.html) and [2013](docs/archive/2013/plantclef.html) pages cover only ImageCLEF Plant Identification. PlantCLEF is the search and bibliography alias. Each record links to the original task page, the official Pl@ntNet packages and a CEUR overview. The official hosts retain the images and scoring tools.

The local pages contain curated summaries and scores for 21, 30 and 33 runs respectively. The 2013 tables report the same runs by background and plant part. The importer drops server filenames and converts decimal commas to points. To refresh, save the three task URLs from content/archive.json as 2011.html, 2012.html and 2013.html in a cache directory, then run `python3 scripts/plant_results.py CACHE_DIR` with Beautiful Soup installed. Check the summaries and package URLs in content/history separately.

## LifeCLEF coverage

| Edition | Tasks | Additional pages | Curated resources | Tasks with results notes |
| --- | ---: | ---: | ---: | ---: |
| [2014](docs/archive/2014/index.html) | 3 | 0 | 10 | 3 |
| [2015](docs/archive/2015/index.html) | 3 | 0 | 8 | 3 |
| [2016](docs/archive/2016/index.html) | 3 | 0 | 10 | 3 |
| [2017](docs/archive/2017/index.html) | 4 | 0 | 14 | 3 |
| [2018](docs/archive/2018/index.html) | 3 | 0 | 12 | 3 |
| [2019](docs/archive/2019/index.html) | 3 | 0 | 9 | 3 |
| [2020](docs/archive/2020/index.html) | 4 | 0 | 13 | 4 |
| [2021](docs/archive/2021/index.html) | 4 | 2 | 16 | 4 |
| [2022](docs/archive/2022/index.html) | 5 | 2 | 16 | 5 |
| [2023](docs/archive/2023/index.html) | 5 | 2 | 17 | 5 |
| [2024](docs/archive/2024/index.html) | 5 | 0 | 16 | 5 |
| [2025](docs/archive/2025/index.html) | 5 | 0 | 19 | 5 |
| [2026](docs/archive/2026/index.html) | 5 | 0 | 13 | 5 |
| **13 editions** | **52** | **6** | **173** | **51** |

The six additional pages cover the main and stereo BirdCLEF tasks. The 71 source pages include annual overviews, full task descriptions, schedules, credits, organizers, rules, tables and citations where present. The original upload tables contained 168 entries on 33 pages. Counting both linked and embedded material, 288 ImageCLEF file URLs map to 287 local files including 30 PDFs, six ZIPs, 21 text files and two spreadsheets.

Results notes include cautions and partial results. The 2017 GeoLifeCLEF pilot has no verified result. The 18 newly recovered results link to the relevant CEUR task overviews. AnimalCLEF 2026 uses four final test species in its summary, while the preliminary description lists two. A task may still have an external leaderboard, publications or results in its original description. The searchable index filters by task name and edition.

## Source decisions

- The final published evaluations informed several summaries when preliminary figures differed. Examples include 960 evaluated species for BirdCLEF 2020 and the distinction between the initial and development sets for SnakeCLEF 2021. The source copy retains the historical wording.
- The 2018 GeoLifeCLEF warning about corrupted coastal patches appears before the summary. BirdCLEF 2019 records the cancellation of the counting task.
- BirdCLEF 2022 gives conflicting target counts. PlantCLEF 2022 and 2023 cite 80,000 training species on the task pages despite broader figures on the annual overviews. GeoLifeCLEF 2025 gives different survey counts. Review those differences before aggregating across years.
- Local links correct the 2017 SeaCLEF reference to 2016, the 2022 annual SnakeCLEF link, and a malformed link to LifeCLEF 2024. The FishCLEF 2015 attachment table identified the correct server filename for a missing occurrence chart also used in 2016. The GUARDEN logo had WebP bytes under a PNG extension.
- External images are represented by links or the associated linked labels. Large third-party datasets, proceedings and competition platforms stay on their original hosts. See [the external link audit](review/links.md) for availability checks. Some old links may be retired or require sign-in.
- Drupal styling, JavaScript, expired video meeting links and signed query parameters were removed. The importer renders 63 math expressions to MathML. Original scientific claims and typographical inconsistencies in historical prose have not been independently validated.
- The local mirror contains original author names, public contact information and third-party material. Review redistribution permissions and contact preferences before a public launch. No changes were made to ImageCLEF or GitHub.

## Maintaining the archive

Run `node build.mjs && node check.mjs` from the repository root. No network or Python dependencies are required for an ordinary rebuild. Checks cover the 81-page site, local file hashes, source identity, reachability, internal navigation and fragment destinations.

- [archive.json](content/archive.json) sets the historical task order and original URLs.
- [history](content/history) holds edited summaries and resource links. Null values omit unverified fields.
- [records](content/records) holds cleaned source HTML, heading maps and attachment links. Treat the HTML as trusted build input and review changes.
- [attachments.json](content/attachments.json) maps server URLs to files in [the mirror](docs/archive/files). [file-hashes.json](content/file-hashes.json) stores SHA-256 checksums.
- [history.mjs](history.mjs) generates the historical pages. Keep the year and task slugs stable.

### Optional source refresh

Keep raw Drupal snapshots outside the repository. Use a dedicated cache with one YYYY.html per annual source and check-YYYY-i.html per indexed task, where i is zero-based in archive.json order. Save the six BirdCLEF subpages by their URL basename with .html appended. Their URLs are recorded in content/records under each year's birdclef-main and birdclef-stereo files. Do not mix other pages into the cache.

With Python, Beautiful Soup 4.14.3, latex2mathml 3.78.1 and curl available, run the following against the prepared cache. The asset step fetches missing files only. Review source and hash changes before accepting a new snapshot.

```sh
python3 scripts/assets.py "$CACHE_DIR"
python3 scripts/records.py "$CACHE_DIR"
python3 scripts/normalize.py
node build.mjs
node check.mjs
```

## Publications

The [bibliography](docs/publications.html) includes 310 CEUR working notes and 21 Springer records. The latter comprise 13 lab overviews and eight ECIR previews from Crossref. The CEUR volumes in annual order from 2011 through 2026 are 1177, 1178, 1179, 1180, 1391, 1609, 1866, 2125, 2380, 2696, 2936, 3180, 3497, 3740, 4038 and 4283. Two cross-task papers appear at edition level. The search covers author, year, title and task. Metadata is available as [JSON](docs/publications.json). The publishers host the linked publications.

Edit content/publications.json and content/overviews.json, then rebuild and check. Run python3 scripts/links.py to refresh the external review. Mail addresses are excluded. HTTP success does not establish that the linked content is unchanged.

## Link repairs

[Decisions and evidence](review/decisions.md) cover the 144 URLs flagged in the [original audit](review/baseline.json). The archived records retain their original URLs. The build applies verified destination changes to rendered links, including descriptive label corrections for changed formats. For an updated audit, edit the four decision files in review, run `python3 scripts/decisions.py`, then rebuild and check. Use `python3 scripts/links.py --reuse` to check newly introduced links or omit the option to refresh all responses. An authoritative replacement can still block automated requests.
