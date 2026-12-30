# LifeCLEF design brief

## A participant should be able to choose a challenge in one visit

Lead with the current year, five scientific questions and the route to registration. A returning researcher can go straight to Archive and type “PlantCLEF 2017”. Keep earlier editions accessible after each annual rollover. The rendered prototype is [docs/index.html](docs/index.html).

| Screen | First decision | Information that follows |
| --- | --- | --- |
| Home | Explore the five tasks or check dates | Grid or list, data type, registration, working notes, archive and people |
| Challenge | Is this my research problem? | Question, scope, prior edition, pending specifications, organizers and registration |
| Archive | Which year or task do I need? | Local annual overview and task links, with original names |
| Archive detail | Can I reproduce the published result? | Dataset version, license, metric, leaderboard, papers, citations and source |

## Visual direction

Use a natural history field guide as the reference. The stacked LifeCLEF mark, DM Sans typography and large wildlife image identify the lab. Keep the left side of the hero quiet for the title and use the plant-green palette for the edition and primary action. On phones the bird sits above the copy. A small scientific caption gives the hero a specific subject. It does not identify a benchmark species.

| Element | Implementation |
| --- | --- |
| Text and surfaces | Ink #11261F, evergreen #0B241C, white, mist #F3F6F2 |
| Accent | Plant green #96B349 for primary controls and lighter green #C8D99A for highlights on dark backgrounds |
| Typography | Local variable DM Sans. Body 16px with 1.55 line height. Fluid headings and spaced uppercase labels |
| Grid | Centered up to 1400px. Five columns above 1100px, then three, two at 830px and one at 640px |
| Controls | Arrow up-right for external destinations, right for a detail page, down for section navigation. Show text labels or accessible names |
| Motion | Small hover lift and smooth scrolling when reduced motion is off. No automatic slideshow |

## Editorial boundaries

The [2027 overview](https://www.imageclef.org/LifeCLEF2027) supplies affiliations, contacts and the working note requirement. Use the [CLEF lab registration form](https://clef-labs-registration.dipintra.it/registrationForm.php) for task numbers and preliminary topics. The [conference calendar](https://clef2027.clef-initiative.eu/dates/) lists 7–10 September in Bucharest, while the LifeCLEF overview still lists 14–17 September. The site follows the conference calendar for conference and lab dates. Checked 30 December 2026. Challenge deadlines, datasets and scoring remain pending. Link the working note instructions only once CLEF publishes participant guidance.

Phones default to the compact list through 640px. The view selection lasts for the tab session, separately for narrow and wide layouts. Historical pages lead with research summaries and expose shortcuts on narrow screens.

The historical reader applies [reviewed wording changes](content/archive-copy.json) to matching text fragments at build time. Keep the imported records intact. The build flags unused edits and changes to numeric values. Review the rendered sentences around links and emphasis, since those elements split a sentence into separate fragments.

The [archive index](content/archive.json) maps 16 years and 55 task links to ImageCLEF. Each local record retains its original URL. See [migration notes](MIGRATION.md). For SnakeCLEF 2022 the annual menu resolves to the correct year while the old body pointed to 2021. BirdCLEF+ follows the 2026 overview despite a different title on its task page.

See the [photography credits and crop details](review/media.md) for the seven Pexels photographs. DM Sans is bundled with its [OFL license](docs/assets/OFL.txt).

The [LifeCLEF / FGVC Figma board](https://www.figma.com/design/GeaZ4sETFTARkAxEEnXLjs/LifeCLEF---FGVC?node-id=0-1) supplies the visual reference. The SVGs were redrawn from the public viewer and use sampled colors. The MarineCLEF squid also identifies FathomNetCLEF and older marine events. The plant icon identifies ExperLifeCLEF in the archive.
