# My LLM Wiki

This is a lightweight GitHub Pages wiki for AI-assisted notes, project docs, and learning records.

## How it works

- `index.html` renders the page.
- `assets/styles.css` controls the design.
- `assets/app.js` loads and filters articles.
- `assets/wiki-data.json` stores article data.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. Open the repository on GitHub.
3. Go to **Settings -> Pages**.
4. Choose **GitHub Actions** as the source, or use the included workflow.
5. Wait for the deploy action to finish.

## Add articles

Edit `assets/wiki-data.json` and add an object:

```json
{
  "title": "Article title",
  "category": "Category",
  "summary": "Short summary",
  "body": "Main article text",
  "tags": ["Tag 1", "Tag 2"]
}
```

## Next step

Add a script that reads Markdown notes or GitHub repository files, sends them to an LLM, and writes new records into `assets/wiki-data.json`.
