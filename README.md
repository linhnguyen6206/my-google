# Stacks — a little search index

A standalone, self-contained "mini Google": type a query, get ranked
results with highlighted snippets, over a fixed 14-page sample corpus
(no crawling — this is a UI + ranking demo, not a live search engine).

## Run it

No build step, no server needed — just open the file:

```
open index.html
```

(or double-click it in Explorer/Finder). Everything runs client-side.

## How it's organized

- `data.js` — the sample corpus (14 short pages across 8 topics)
- `search.js` — the actual search engine: tokenizing, TF‑IDF indexing,
  scoring, and highlighting. No DOM code in here on purpose, so it's
  the part you could lift out and point at different data.
- `app.js` — UI wiring: renders result cards, handles the search box,
  the relevance/date sort toggle, and the "why this card?" panel.
- `index.html` / `styles.css` — the page and its visual design.

## How ranking works

Each query term is scored per document as
`(term frequency in doc) × (inverse document frequency across the corpus)`,
with a small boost when the term also appears in the title. Results
below a score of 0 (no matching terms) are excluded. Click "why this
card?" under any result to see the term-by-term score breakdown.

## Design note

Rather than a generic blue-link search page, this leans into a
card-catalog / reading-room look — deep pine green, aged paper, brass
details, and an ink-stamp-style relevance indicator on each result
card. It's a deliberate choice tied to the "index" concept, not a
default.

## Extending it

- Add more documents to `CORPUS` in `data.js` — no other changes
  needed, the index rebuilds from whatever's there.
- Swap in a different corpus entirely (e.g. paste in real page text)
  by replacing `data.js`, keeping the same `{ title, url, date,
  category, callNumber, content }` shape.
- `search.js` has no dependencies, so it also works fine loaded on
  its own in a different page or a Node script (see the ranking logic
  demo in the project history for an example test harness).
