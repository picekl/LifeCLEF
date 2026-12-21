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

Use a natural history field guide as the reference. The proposed leaf mark, DM Sans typography and large wildlife image identify the lab. Keep the left side of the hero quiet for the title and use the lime accent for the edition and primary action. On phones the bird sits above the copy. A small scientific caption gives the hero a specific subject. It does not identify a benchmark species.

| Element | Implementation |
| --- | --- |
| Text and surfaces | Ink #11261F, evergreen #0B241C, white, mist #F3F6F2 |
| Accent | #C0F675 against dark green, dark text on lime controls |
| Typography | Local variable DM Sans. Body 16px with 1.55 line height. Fluid headings and spaced uppercase labels |
| Grid | Centered up to 1400px. Five columns above 1100px, then three, two at 830px and one at 640px |
| Controls | Arrow up-right for external destinations, right for a detail page, down for section navigation. Show text labels or accessible names |
| Motion | Small hover lift and smooth scrolling when reduced motion is off. No automatic slideshow |

## Editorial boundaries

The [2027 overview](https://www.imageclef.org/LifeCLEF2027) supplies names, dates, organizer affiliations, partner links and registration guidance. The five research summaries adapt the corresponding [2026 challenges](https://www.imageclef.org/LifeCLEF2026). Specific species, datasets, scoring and dates need organizer confirmation. Preserve TBD until verified. Contacts currently link back to the original site through the footer.

The [archive index](content/archive.json) maps 13 years and 52 task links to ImageCLEF. Each local record retains its original URL. See [migration notes](MIGRATION.md). For SnakeCLEF 2022 the annual menu resolves to the correct year while the old body pointed to 2021. BirdCLEF+ follows the 2026 overview despite a different title on its task page.

The WebP images are AI-generated illustrations for this concept. Replace with approved, attributed field photographs if available. The custom leaf is a proposed mark pending brand review. DM Sans is bundled with its [OFL license](docs/assets/OFL.txt).
