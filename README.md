Visit **[jrfaeder.github.io/faeder-lab](https://jrfaeder.github.io/faeder-lab)** 🚀

# Faeder Lab website

The design is modeled on the [Koes Research Group website](https://bits.csb.pitt.edu/) of David Koes at the University of Pittsburgh.
Jekyll site, deployed to GitHub Pages by GitHub Actions.
The underlying code, including the `_cite` publication pipeline, started from Greene Lab's [Lab Website Template](https://github.com/greenelab/lab-website-template) and keeps its BSD 3-Clause license (`LICENSE.md`).

## Common edits

| To change… | Edit |
|---|---|
| A lab member (add, update, photo) | `_members/<first-last>.md`; photos go in `images/team/` (square, ~700 px). A `coadvisor:` with `name` and `url` adds a linked "(joint with …)" line under the member's name on the Team page. |
| Someone leaves the lab | Delete their `_members/` file and add them to `_data/alumni.yaml` |
| News | Add `_posts/YYYY-MM-DD-short-title.md` |
| Software list | `_data/projects.yaml` (`group: featured` puts a tool in the top row) |
| Highlighted papers, or descriptions/tags on papers | `_data/sources.yaml` (use the DOI exactly as ORCID stores it, including case) |
| Research text and figure placement | `research/index.md` |
| Research figures | `_data/research_figures.yaml` contains captions, source links, credits, alt text, and PNG dimensions. For each key keep `images/research/<key>.png` and a 960 px wide `<key>-preview.webp` with the same aspect ratio. |
| Tab icon | `images/faeder-lab.svg` uses a tighter viewport for tabs. The PNG fallback and touch icon are in `images/faeder-lab.png`. The social preview still uses `images/share.jpg`. |
| Colors | `_styles/-theme.scss` |
| Home page | `index.md` and `_styles/home.scss`. The PI, three latest posts, highlighted papers and featured tools come from the existing member, news and data files. |
| Publication years and duplicate Scopus records | See the ORCID notes below. |

**Publications are automatic.** They come from James Faeder's ORCID record (`_data/orcid.yaml`).
GitHub Actions regenerates `_data/citations.yaml` weekly and on every push, so never edit that file by hand.
`_cite/cite.py` has a small lab customization that removes Web of Science placeholders and preprint/published duplicates.
To hide a paper, add `- id: <doi>` with `remove: true` to `_data/sources.yaml`.

The Research page lists the publications by year. Direct links such as [2022](https://jrfaeder.github.io/faeder-lab/research/#2022) jump to a year. The year filter can also be combined with text search.

For works without a citable ID, `_cite/plugins/orcid.py` reads the ORCID publication date. It leaves undated works in an **Undated** group. When the publication date contains only a year, January 1 is a sorting value and only the year is displayed. For Scopus-only records, the optional `scopus` mapping in `_data/orcid.yaml` uses the Scopus EID to supply missing metadata or match a duplicate to an existing DOI. This avoids fuzzy matching of chemical formulas.

Member roles: `principal-investigator`, `postdoc`, `phd`, `masters`, `undergrad` (defined in `_data/types.yaml`).

## Previewing locally

Use Ruby 3.4 (CI uses 3.4; Ruby 4.0 currently breaks the `jekyll-spaceship` plugin).

```bash
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

Regenerating citations locally needs Python with `pip install -r _cite/requirements.txt`, and `manubot` on your PATH:

```bash
python _cite/cite.py
python -m unittest discover -s _cite  # offline regression tests, Python 3.11+
```
