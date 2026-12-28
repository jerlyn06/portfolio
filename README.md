# Portfolio

Static portfolio site hosted on GitHub Pages. Perspectives are authored as Markdown and rendered in the browser; no build step or package installation is required.

## Publishing a perspective

1. Create a Markdown file in `perspectives/`, for example `perspectives/article-slug.md`. Keep only the article body in the file; do not add YAML front matter.
2. Add an object to `perspectives/index.json` with the matching slug, title, ISO publication date, author-provided summary, and optional original URL:

   ```json
   [
     {
       "slug": "article-slug",
       "title": "Article title",
       "date": "YYYY-MM-DD",
       "summary": "Author-provided summary.",
       "original_url": ""
     }
   ]
   ```

3. Commit and push to `main`. The homepage, archive, and previous/next article links update from the index automatically.

The reusable article URL is `perspective.html?article=article-slug`. Marked and DOMPurify are self-hosted in `assets/vendor/`; their pinned versions and license texts are included alongside the browser builds.

To preview locally, serve the repository over HTTP (for example, `python3 -m http.server`) because browsers restrict `fetch()` from `file://` pages.

## Publishing a talk

Add talk metadata to `speaking/index.json` and set `featured_id` to the talk shown on the homepage. Talk resources are listed only when present; a resource can include a `download` filename to make the browser download the original file.
