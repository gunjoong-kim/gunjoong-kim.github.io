# Gunjoong Kim

[Personal website](https://gunjoong-kim.page/) built with Jekyll and [Academic Pages](https://github.com/academicpages/academicpages.github.io).

Run `bundle install` and `bundle exec jekyll serve` to preview locally.
Run `JEKYLL_ENV=production bundle exec jekyll build` to check the generated files in `_site/`.

- Edit the profile and Google Tag Manager ID in `_config.yml`.
- Edit the homepage and CV in `_pages/`. Replace the downloadable CV in `files/`.
- Add papers to `_publications/`. Use the publication date for `date` and the actual page update date for `last_modified_at`, especially for forthcoming papers. Set `doi` to a full URL or `To appear`.
- Jekyll generates `/sitemap.xml`. The smaller `/sitemap.txt` lists the homepage and main navigation links for Search Console testing.

## Publication metadata
Use stable filenames for papers. Each filename without the extension becomes an anchor on `/publications/`. Legacy `/publication/` URLs redirect to that entry and are excluded from the sitemap.

Add a published article's DOI URL and its plain-text `abstract` to the publication front matter. The expandable abstract is omitted for `To appear` and compact CV entries.

To connect another paper to Google Scholar, copy the suffix after the colon in its `citation_for_view` parameter into `scholar_id`. Add that key with an empty object under `papers` in `_data/scholar.json`. The public profile's first page must contain the entry. Counts link to citing articles. Empty entries link to the paper's Scholar page.

The Scholar workflow checks the public profile on Mondays and can be run manually from Actions. It requires permission to push the cache to the default branch and request a GitHub Pages build. If Scholar blocks a request or a tracked row is missing, the workflow fails without replacing the cached counts. For local updates, install `beautifulsoup4` and run `python3 _scripts/update_scholar.py`.

## Publication tags

Set `project` in each paper’s front matter to a key under `projects` in `_data/publication_tags.yml`. Reuse the original project key for invited highlights. The `categories` list controls display order. Omit fields that do not apply.

## Publication types

Set `pub_type` in each paper to `Conference`, `Journal`, `Workshop`, `Poster`, or `Magazine`. The type filter lists the values present in the collection.

## Log

The Log lists papers with HTTPS DOI links by online publication date.
For a personal update, add an entry to `_data/log.yml` using the following format.

```yaml
- date: 2026-12-22 00:00:00 +0000
  note: "Your update in Markdown."
```

For month-only dates, use the first day and add `month_only: true`.
Add optional `story` and `photos` fields to a note or conference entry.
Store web-ready images in event folders under `images/log/`, e.g. `images/log/2025-mobicom/`. Thumbnails open at full size when clicked.

```yaml
- date: 2025-11-04 00:00:00 +0000
  note: "MobiCom 2025 in Hong Kong."
  story: |
    First paragraph in Markdown.

    Second paragraph with a [link](https://www.sigmobile.org/mobicom/2025/).
  photos:
    - file: 2025-mobicom/hong-kong.jpg
      alt: "Hong Kong skyline from the waterfront"
      caption: "Victoria Harbour"
    - file: 2025-mobicom/vega-talk.webp
      alt: "Presenting Vega at MobiCom"
```
