# LifeCLEF

The static website brings together the provisional 2027 challenges, [past editions](docs/index.html#archive) from 2014 through 2026, the ImageCLEF plant tasks from 2011 through 2013 and a [searchable bibliography](docs/publications.html). The historical pages and their ImageCLEF attachments are part of the site. Third-party datasets and papers generally stay with their publishers.

## Preview and check

Run these commands from the root of the `picekl/LifeCLEF` clone. The generator needs only Node.js built-ins. CI uses Node.js 24. Python 3 is optional for serving the preview.

```sh
node --check docs/site.js
node build.mjs
node check.mjs
python3 -m http.server 8745 --bind 127.0.0.1 --directory docs
```

Open [the local homepage](http://127.0.0.1:8745/). You can also open [docs/index.html](docs/index.html) directly. Rebuilding does not fetch remote sources or run the external link audit.

## Make changes

- Edit [challenge summaries](content/challenges.json), [teams](content/teams.json) and [credits](content/credits.json) in the source files. [build.mjs](build.mjs) contains the current edition templates, conference dates, registration links and pending details.
- Use [history.mjs](history.mjs) for the archive and [bibliography.mjs](bibliography.mjs) for the publications index. See the [migration report](MIGRATION.md) for historical records, attachment hashes, source refresh steps and link repairs. Review imported HTML before rebuilding.
- Maintain [styles](docs/style.css), [browser interactions](docs/site.js) and [visual assets](docs/assets) directly. Preserve the mirrored files in [docs/archive/files](docs/archive/files) and the empty `docs/.nojekyll` marker.
- Rebuild, validate and commit the generated HTML and `docs/publications.json` alongside the source changes. Keep local URLs relative so direct links work under the project prefix. See the [design brief](DESIGN.md) and [task list](TASKS.md) for editorial decisions.

[Check website](.github/workflows/check.yml) runs on pull requests targeting `main`, pushes to `main` and manual dispatch. The read-only job verifies the browser script syntax, rebuilds the site, validates local links, archive coverage, publication references and attachment hashes, and flags any changed or new output. It does not publish or modify the repository. External destinations are reviewed separately in the [link audit](review/links.md).

## GitHub Pages release

The proposed public URL is [picekl.github.io/LifeCLEF/](https://picekl.github.io/LifeCLEF/). This setup uses branch publishing from `main` and `/docs`.

1. Review the provisional 2027 descriptions, registration links, historical contact details and permissions for mirrored files and imagery. Check the visibility of the repository as well as the site. A public repository exposes source and review files outside `docs/` too.
2. Push the reviewed release to `main` and verify **Validate static site** passes. For subsequent changes, require this check before merging pull requests if you want to block failed builds. Branch publishing runs independently of the validation job.
3. In the repository’s **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/docs**, and save. Follow [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Monitor the [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) as the mirror grows.
4. Check the deployment in Actions. Open the published homepage, a nested page such as `archive/2014/plantclef.html`, a mirrored attachment and `publications.html`. Test navigation back to the current edition and both search fields before updating any legacy links.

To restore an earlier version, revert the release changes on `main`, including their generated files, and check the new Pages deployment. For an initial release without a prior version, use the repository’s Pages settings to unpublish.
