# Mehrab Hamidi — personal website

Live site: https://mehrabhamidi99.github.io/

A static research portfolio for GitHub Pages. Edit the files in `content/`; GitHub Actions builds and publishes the site when changes reach `main`. You do not need to edit HTML for routine updates.

## Edit directly on GitHub

1. Open this repository and navigate to the relevant file in `content/`.
2. Click the pencil (Edit). For a new blog post, choose **Add file → Create new file**.
3. Edit, then commit to `main` (or use a branch and merge a pull request).
4. Watch **Actions → Deploy site**. The build checks local links and publishes to the existing `gh-pages` branch. GitHub Pages then serves the update; allow a few minutes.

Keep **Settings → Pages → Deploy from a branch → gh-pages / (root)**, as used by this repository. No new hosting service or custom domain is needed.

## Add a product

Copy the CitePeek entry in `content/products.yml` and update its details, links, and image paths. Put the icon and screenshot in `portfolio/static/` and refer to them under `/assets/portfolio/`. The homepage shows products in file order at `/#products`.

## Update the Personal page

Edit `personal` in `content/profile.yml` to change the gallery, channel, or hobbies. Put web copies with metadata removed in `portfolio/static/personal/` and use paths under `/assets/portfolio/personal/`.

Each entry uses `image` for the enlarged view and an optional `thumbnail` in the grid. Keep their proportions the same. Set `size` to the preview width and height in pixels if they differ from 780 × 520. The homepage also features the last photo in Iran’s gallery, `home_photo`. Use a signed-out screenshot of the public YouTube channel for `channel_image`. The root `photos/` folder holds local originals and is ignored by Git.

## Add news

Add an entry to `content/news.yml`. Keep indentation and quote dates. The newest entries appear first automatically; the homepage shows the latest three.

```yaml
- date: '2026-11-16'
  category: Research
  title: A short headline
  text: One or two sentences about the update.
  url: https://example.com/your-announcement
```

`url` is optional. Use a real link before publishing. Future-dated entries remain hidden until a build on or after that date. The site is not rebuilt daily automatically; run **Actions → Deploy site → Run workflow** to publish a scheduled entry.

## Add a blog post

Copy `content/blog/_template.md` to a new file such as `content/blog/2026-11-16-my-new-post.md`. Files starting with `_` are templates and never publish.

```markdown
---
title: My new research note
summary: A one-sentence preview for the blog and homepage.
date: '2026-11-16'
category: Research notes
slug: my-new-post
draft: false
---
Write your opening paragraph here.

## A section heading

Use **bold**, *italics*, and [links](https://example.com).

- First point
- Second point
```

The URL is `/blog/my-new-post/`. Keep the slug stable after publishing so shared links continue to work. Set `draft: true` to keep work private from the built website. **The repository itself is public, so committed drafts are still publicly readable on GitHub.** Future-dated posts wait for a subsequent build. Markdown supports fenced code blocks, headings, lists, images, and tables. Put new public images in `portfolio/static/` and reference `/assets/portfolio/filename.jpg`.

## Add a publication

Copy an entry in `content/publications.yml`. Use a unique lowercase `id`, a numeric `year`, and one of `Conference`, `Workshop`, `Journal`, `Preprint`, or `Thesis` for `type`. Set `selected: true` for a homepage feature. Use `status: Accepted` for a confirmed conference acceptance in the following year. Remove the status when the proceedings appear. Publication links accept `https://…` or a local `/…` path. Titles containing a colon should be quoted.

The build preserves author order and highlights Mehrab's name. It sorts by year, keeping file order within the same year. Distinguish preprints from accepted publications and workshops from main conferences.

## Update bio, skills, CV, and contact

Edit `content/profile.yml` for the homepage and on-page CV details. The CV page links to `assets/pdf/cv-one-page.pdf` and `assets/pdf/cv-extended.pdf`. Older PDF URLs remain available for existing links.

The separate Overleaf checkout in `cv/` is ignored by the website repository. To refresh the PDFs from that checkout, run `./cv/build.sh` and copy `cv/output/pdf/cv-one-page.pdf` and `cv/output/pdf/cv-extended.pdf` to `assets/pdf/`. The GitHub Pages build only needs the exported PDFs.

The original portrait is kept in `assets/img/Mila_09_262739.jpg`. `portfolio/static/portrait-mila.jpg` is the smaller web copy.

Use the sun/moon button in the header to switch between light and dark themes. Light mode is the default. Your explicit light/dark choice is remembered across pages and visits, regardless of the browser or operating-system theme.

The two initial blog notes summarize public coauthored work. They can be revised or unpublished by setting `draft: true`.

## Preview locally

Python 3.11 or newer:

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements-site.txt
.venv/bin/python scripts/build_site.py
.venv/bin/python scripts/check_site.py
.venv/bin/python -m http.server 8000 --directory _site
```

Open http://localhost:8000. Re-run the build after content or template changes, then refresh the browser. Stop the server with Ctrl+C. `_site/` is generated; do not edit or commit it.

## Structure

- `content/`: editable profile, publications, products, news, and Markdown posts.
- `portfolio/templates/`: page layouts and shared components.
- `portfolio/static/`: stylesheet, small progressive-enhancement script, and portrait.
- `scripts/build_site.py`: validates content and generates pages, RSS, sitemap, and selected assets.
- `scripts/check_site.py`: checks generated pages and local links before deployment.
- `requirements-site.txt`: pinned build dependencies.
- `.github/workflows/deploy.yml`: builds, checks, and publishes.

The previous al-folio/Jekyll files are retained as historical source, but are **not used or copied into the deployed site**. Old template-specific automation is retained in `legacy-workflows/`, outside GitHub Actions. CodeQL is preserved. You no longer need Ruby, Jekyll, Node, Docker, or the old `Gemfile` to build this portfolio.

## Content provenance

- [SGD and initialization](https://arxiv.org/abs/2611.30467) was accepted at [ICLR 2027](https://mitliagkas.github.io/publications/). The announcement uses the [conference decision date](https://iclr.cc/Conferences/2027/Dates).
- The CitePeek icon and preview come from the [plugin website](https://mehrabhamidi99.github.io/zotero-citepeek/).

Earlier additions checked on 16 November 2026

- [Navigating Potholes](https://arxiv.org/abs/2605.16134): arXiv preprint, submitted 15 May 2026.
- [T-GRAB](https://doi.org/10.1145/3770854.3785699): KDD 2026 publication, also listed on [Mila](https://mila.quebec/en/directory/mehrab-hamidi). The [earlier arXiv version](https://arxiv.org/abs/2507.10183) records the KDD 2025 workshop oral.
- [VPT interpretability](https://arxiv.org/abs/2407.12161): Mechanistic Interpretability Workshop at ICML 2024.
- Thesis title and year follow the title page of the existing `assets/pdf/Thesis.pdf` (December 2024).
- Education, experience, scholarship, and tools follow the existing site/CV. No hiring outcomes, citation counts, or unpublished publications are claimed.


## Affiliation logos

The homepage affiliation strip links to Mila, Université de Montréal, McGill, and Sharif. SVG files are stored locally in `portfolio/static/logos/` so the live site does not depend on third-party image hosting. Monochrome display keeps the logos legible in both themes; their original artwork is retained.

Asset sources:

- Mila: [official website SVG](https://mila.quebec/sites/default/themes/mila_v1/logo.svg).
- UdeM: the `udem-logo-udem` SVG embedded in the [official website stylesheet](https://www.umontreal.ca/typo3temp/udemlessc/lessphp_9477013ded911f281ce354ea476ce0ead34a363a.css?1769692499).
- McGill: [white logo hosted by Mila](https://mila.quebec/sites/default/themes/mila_v1/assets/images/logos/mcgill-logo-white.svg), where McGill is an institutional partner.
- Sharif: [university emblem on Persian Wikipedia](https://fa.wikipedia.org/wiki/پرونده:Sharif_logo.svg), [original SVG](https://upload.wikimedia.org/wikipedia/fa/a/a9/Sharif_logo.svg). The university websites timed out when sourcing the asset.

Institution names and marks identify research and educational affiliations. Rights to the marks remain with their respective institutions.
