// UI layer only. All ranking logic lives in search.js — this file
// just renders it.

const index = buildIndex(CORPUS);

const homeScreen = document.getElementById("home");
const resultsScreen = document.getElementById("results-screen");
const qHome = document.getElementById("q-home");
const qResults = document.getElementById("q-results");
const clearBtn = document.getElementById("clear-btn");
const statsEl = document.getElementById("results-stats");
const listEl = document.getElementById("results-list");
const sortRelevanceBtn = document.getElementById("sort-relevance");
const sortDateBtn = document.getElementById("sort-date");

let sortMode = "relevance"; // "relevance" | "date"
let lastQueryTerms = [];
let lastResults = [];

function runQuery(text) {
  if (!text.trim()) {
    showHome();
    return;
  }
  showResults();

  const t0 = performance.now();
  const { queryTerms, results } = search(index, text);
  const elapsedMs = performance.now() - t0;

  lastQueryTerms = queryTerms;
  lastResults = results;
  render(elapsedMs);
}

function showHome() {
  homeScreen.style.display = "flex";
  resultsScreen.style.display = "none";
}

function showResults() {
  homeScreen.style.display = "none";
  resultsScreen.style.display = "block";
}

function sortedResults() {
  const copy = lastResults.slice();
  if (sortMode === "relevance") {
    copy.sort((a, b) => b.score - a.score);
  } else {
    copy.sort((a, b) => new Date(b.doc.date) - new Date(a.doc.date));
  }
  return copy;
}

function render(elapsedMs) {
  const list = sortedResults();
  const count = list.length;

  statsEl.textContent =
    count + (count === 1 ? " card pulled" : " cards pulled") +
    " · " + elapsedMs.toFixed(2) + " ms · sorted " +
    (sortMode === "relevance" ? "by relevance" : "by date");

  if (count === 0) {
    listEl.innerHTML =
      '<div class="no-results">' +
      '<p class="display">Nothing in this drawer</p>' +
      "<p>No cards in the sample index match that. Try a different word.</p>" +
      "</div>";
    return;
  }

  const maxScore = Math.max(...list.map((r) => r.score), 0.0001);
  listEl.innerHTML = list.map((r) => renderCard(r, maxScore)).join("");

  // Wire up "why this card" toggles after render.
  listEl.querySelectorAll(".explain-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = panel.classList.toggle("open");
      btn.textContent = open ? "hide why" : "why this card?";
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

function renderCard(result, maxScore) {
  const { doc, score, matches } = result;
  const pct = Math.round((score / maxScore) * 100);
  const panelId = "explain-" + doc.id;

  const explainRows = matches
    .map(
      (m) =>
        '<div class="explain-row"><span class="term">' +
        escapeHtml(m.term) +
        "</span><span>" +
        m.count +
        (m.count === 1 ? " hit" : " hits") +
        (m.inTitle ? '<span class="flag"> · in title</span>' : "") +
        "</span></div>"
    )
    .join("");

  return (
    '<article class="card">' +
    '<div class="card-top">' +
    '<span class="call-number">' + escapeHtml(doc.callNumber) + "</span>" +
    '<span class="stamp">' + pct + "% match</span>" +
    "</div>" +
    '<h2 class="card-title">' + highlightTerms(doc.title, lastQueryTerms) + "</h2>" +
    '<p class="card-url">' + escapeHtml(doc.url) + "</p>" +
    '<p class="card-snippet">' + highlightTerms(doc.content, lastQueryTerms) + "</p>" +
    '<div class="card-footer">' +
    '<span class="card-tags"><i class="ti ti-tag" aria-hidden="true"></i>' + escapeHtml(doc.category) +
    '<span class="card-date"> · ' + doc.date + "</span></span>" +
    '<button class="explain-toggle" aria-controls="' + panelId + '" aria-expanded="false">why this card?</button>' +
    "</div>" +
    '<div id="' + panelId + '" class="explain-panel">' + (explainRows || "No term-level detail available.") + "</div>" +
    "</article>"
  );
}

// -- wiring --

qHome.addEventListener("input", () => {
  qResults.value = qHome.value;
  runQuery(qHome.value);
});

qResults.addEventListener("input", () => {
  qHome.value = qResults.value;
  runQuery(qResults.value);
});

clearBtn.addEventListener("click", () => {
  qHome.value = "";
  qResults.value = "";
  showHome();
  qHome.focus();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const val = chip.getAttribute("data-q");
    qHome.value = val;
    qResults.value = val;
    runQuery(val);
  });
});

sortRelevanceBtn.addEventListener("click", () => {
  sortMode = "relevance";
  sortRelevanceBtn.classList.add("active");
  sortDateBtn.classList.remove("active");
  sortRelevanceBtn.setAttribute("aria-selected", "true");
  sortDateBtn.setAttribute("aria-selected", "false");
  render(0);
});

sortDateBtn.addEventListener("click", () => {
  sortMode = "date";
  sortDateBtn.classList.add("active");
  sortRelevanceBtn.classList.remove("active");
  sortDateBtn.setAttribute("aria-selected", "true");
  sortRelevanceBtn.setAttribute("aria-selected", "false");
  render(0);
});

qHome.focus();
