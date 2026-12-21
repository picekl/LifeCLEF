# LifeCLEF migration backlog for subagents

The [migration report](MIGRATION.md) covers the completed historical import. The three historical agents delivered 2014–2017, 2018–2021 and 2022–2025. The integrator delivered 2026 and all 71 local source pages. See MIGRATION.md for the integrated bibliography, recovered results and link audit.

## Editorial work

Each assignment owns the paths listed. Read DESIGN.md and content/archive.json first. Return changed files, sources, checks and unresolved questions. Leave generated HTML to the integrator. Work locally without publishing or modifying ImageCLEF.

- [ ] **A · Current edition editor** — Own content/challenges.json and content/2027.json. Compare the 2027 overview and all five linked pages with the provisional copy. Capture dates with time zones, registration, working notes, datasets, rules, metrics and submission links. Record a source URL and verification date per confirmed fact. Use null for missing values. Done when all five tasks have a status and every unsupported claim has been removed or explicitly marked provisional.
- [ ] **B · People and credits editor** — Own content/teams.json, content/credits.json and review/credits.md. Check names, accents, affiliations, profile URLs and credit links. Confirm the spelling of Moummad’s given name and the preferred BirdCLEF title. Flag insecure or dead links. Propose a lab contact route. Done when each group and partner on the 2027 source is accounted for and discrepancies are listed.
- [x] **C · Historical pilot** — Imported 2026, defined the year and task records and added coverage checks in check.mjs. Original schedules, organizers, rules and citations live in content/records.
- [x] **D · Publications and results** — Indexed 328 publications and recovered 18 missing results. No verifiable result found for the 2017 GeoLifeCLEF pilot.
- [ ] **E · Visual identity** — Own review/media.md and proposed assets in media-candidates/. Check existing LifeCLEF brand requirements and source field photography with documented reuse permissions. Record creator, license, original URL, crop, attribution and subject for each choice. Done when every image has an approved replacement or a documented placeholder and the mark has a review decision.
- [ ] **F · Accessibility and interaction** — Own docs/style.css and docs/site.js. Test at 320, 390, 768, 1024 and 1440px, 200% zoom, keyboard only and reduced motion. Check menu focus, list switching, search reset, no matches and expanded organizer panels. Done when controls are reachable, motion respects preferences, focus is visible, and the longest task title fits. Send markup changes to G.

## Integration and verification

- [ ] **G · Template integrator** — Year-specific paths and local archive templates are complete. Finish moving 2027 fields into edition data and test annual rollover without breaking existing links.
- [x] **H1–H3 · Historical migration** — All 12 assigned editions are integrated. See MIGRATION.md for discrepancies and limitations.
- [x] **I · Research integration** — Added the searchable bibliography, JSON export and annual and task citations.
- [ ] **J · Release QA** — Local reachability and checksum tests pass. Review flagged external destinations and complete accessibility review and production-prefix testing before release.

## Maintainer decisions

- [ ] Approve the five task summaries, dates, identity, media, archive redistribution rights and contact policy.
- [ ] After approval, release via the README procedure. Verify direct URLs, register the new address in existing navigation and keep the original archive reachable. Record the deployed revision and rollback steps.
