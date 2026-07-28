// The actual "search engine" part: tokenizing, indexing, and scoring.
// No DOM code lives in this file on purpose — it's the part someone
// could lift out and reuse against a different corpus or a different
// page entirely.

const STOPWORDS = new Set([
  "the", "a", "an", "of", "and", "to", "in", "is", "for", "on", "with",
  "that", "this", "it", "as", "are", "by", "from", "at", "into", "its",
  "than", "then", "or", "be", "was", "were", "but", "not"
]);

function tokenize(text) {
  const matches = text.toLowerCase().match(/[a-z0-9]+/g);
  return matches || [];
}

function meaningfulTokens(text) {
  return tokenize(text).filter((t) => !STOPWORDS.has(t));
}

/**
 * Build a search index over a list of documents.
 * Each document needs at least { title, content }.
 * Returns { docs, idf } — docs get `.terms` and `.tf` attached,
 * `idf` maps term -> inverse document frequency across the corpus.
 */
function buildIndex(rawDocs) {
  const docs = rawDocs.map((d) => {
    const terms = meaningfulTokens(d.title + " " + d.content);
    const tf = {};
    terms.forEach((t) => {
      tf[t] = (tf[t] || 0) + 1;
    });
    return { ...d, terms, tf };
  });

  const docFreq = {};
  docs.forEach((d) => {
    new Set(d.terms).forEach((t) => {
      docFreq[t] = (docFreq[t] || 0) + 1;
    });
  });

  const N = docs.length;
  const idf = {};
  Object.keys(docFreq).forEach((t) => {
    idf[t] = Math.log((N + 1) / (docFreq[t] + 1)) + 1;
  });

  return { docs, idf };
}

const TITLE_MATCH_BOOST = 0.18;

/**
 * Score one document against a set of already-tokenized query terms.
 * Returns { score, matches } where matches is a per-term breakdown
 * (used for the "why this card" explain panel in the UI).
 */
function scoreDocument(index, doc, queryTerms) {
  let score = 0;
  const matches = [];

  queryTerms.forEach((term) => {
    const termFreq = doc.tf[term] || 0;
    if (termFreq === 0) return;

    const inverseFreq = index.idf[term] || Math.log(index.docs.length + 1) + 1;
    const tf = termFreq / doc.terms.length;
    let contribution = tf * inverseFreq;

    const inTitle = doc.title.toLowerCase().includes(term);
    if (inTitle) contribution += TITLE_MATCH_BOOST * inverseFreq;

    score += contribution;
    matches.push({ term, count: termFreq, inTitle, contribution });
  });

  matches.sort((a, b) => b.contribution - a.contribution);
  return { score, matches };
}

/**
 * Run a query against a built index. Returns results sorted by
 * descending relevance, each shaped as { doc, score, matches }.
 * Documents that don't match any query term are excluded.
 */
function search(index, queryText) {
  const queryTerms = meaningfulTokens(queryText);
  if (queryTerms.length === 0) return { queryTerms, results: [] };

  const results = index.docs
    .map((doc) => {
      const { score, matches } = scoreDocument(index, doc, queryTerms);
      return { doc, score, matches };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  return { queryTerms, results };
}

function highlightTerms(text, queryTerms) {
  if (!queryTerms.length) return escapeHtml(text);
  const escaped = queryTerms
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .filter(Boolean);
  if (!escaped.length) return escapeHtml(text);

  const pattern = new RegExp("(" + escaped.join("|") + ")", "gi");
  return escapeHtml(text).replace(pattern, (m) => "<mark>" + m + "</mark>");
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
