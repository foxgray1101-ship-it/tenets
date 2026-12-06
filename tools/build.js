/* Build the TENETS static sourcebook. */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const THINKERS = require(path.join(ROOT, "src", "content"));
const TRADITIONS = require(path.join(ROOT, "src", "content", "traditions"));

const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const paras = (arr) => (arr || []).map(p => `<p>${esc(p)}</p>`).join("\n");

function head(title, desc, prefix) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="color-scheme" content="light dark" />
<link rel="stylesheet" href="${prefix}style.css" />
<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml" />
</head>
<body>
<header class="site"><div class="wrap">
  <a class="brand" href="${prefix}index.html">TENETS<span>.</span></a>
  <nav class="top">
    <a href="${prefix}index.html">Thinkers</a>
    <a href="${prefix}sources.html">Sources</a>
    <a href="${prefix}method.html">Method</a>
  </nav>
</div></header>
`;
}

function foot(prefix) {
  return `<footer class="site"><div class="wrap">
  <span>TENETS — an original sourcebook of first principles.</span>
  <span><a href="${prefix}sources.html">Sources</a> · <a href="${prefix}method.html">Method &amp; copyright</a></span>
</div></footer>
</body></html>`;
}

function nav(prefix, current) {
  return `<header class="site"><div class="wrap">
  <a class="brand" href="${prefix}index.html">TENETS<span>.</span></a>
  <nav class="top">
    <a href="${prefix}index.html"${current === "thinkers" ? ' aria-current="page"' : ""}>Thinkers</a>
    <a href="${prefix}sources.html"${current === "sources" ? ' aria-current="page"' : ""}>Sources</a>
    <a href="${prefix}method.html"${current === "method" ? ' aria-current="page"' : ""}>Method</a>
  </nav>
</div></header>`;
}

function pageShell(title, desc, body, prefix, current) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<meta name="color-scheme" content="light dark" />
<link rel="stylesheet" href="${prefix}style.css" />
<link rel="icon" href="${prefix}favicon.svg" type="image/svg+xml" />
</head>
<body>
${nav(prefix, current)}
${body}
${foot(prefix)}
</body></html>`;
}

/* ---------------- hub ---------------- */
const traditionGroups = TRADITIONS.map(t => ({
  ...t,
  members: THINKERS.filter(x => x.tradition === t.id)
}));

const totalTenets = THINKERS.reduce((n, t) => n + t.tenets.length, 0);
const totalWorks = THINKERS.reduce((n, t) => n + t.works.length, 0);

let hub = `<main>
<section class="hero"><div class="wrap">
  <p class="kicker">A sourcebook of first principles</p>
  <h1>The questions that<br><em>would not stay closed.</em></h1>
  <p class="lede">Eight thinkers who rebuilt the map of God, self, nature, history and freedom — presented as study guides, not slogans. Each page gives the position in brief, its main tenets, the key terms, the works, the life in context, the common misreadings, and a reading path.</p>
  <div class="meta">
    <span>${THINKERS.length} thinkers</span>
    <span>${totalTenets} tenets</span>
    <span>${totalWorks} works indexed</span>
    <span>Public-domain reading links</span>
  </div>
</div></section>
<section><div class="wrap">
  <h2 class="section-title">The sourcebook</h2>
  <p class="section-note">Read a page as a first orientation, then go to the primary text. The summaries are original; quotations are short and drawn from public-domain translations.</p>
`;

for (const g of traditionGroups) {
  if (!g.members.length) continue;
  hub += `  <div class="tradition">
    <h2>${esc(g.name)}</h2>
    <p>${esc(g.note)}</p>
    <div class="grid">
`;
  for (const t of g.members) {
    hub += `      <a class="card" href="thinkers/${t.slug}.html">
        <p class="name">${esc(t.name)}</p>
        <p class="dates">${esc(t.dates)}</p>
        <p class="tag">${esc(t.tagline)}</p>
        <span class="go">Main tenets →</span>
      </a>
`;
  }
  hub += `    </div>
  </div>
`;
}

hub += `  <div class="note-box">
    <h3>What this is — and is not</h3>
    <p>This is an independent study sourcebook: condensed, comparative, and deliberately opinionated about what matters in each system. It is not a substitute for the primary texts, a peer-reviewed commentary, or a neutral encyclopedia. Disputed readings are flagged on each page.</p>
    <p><a href="method.html">Read the method and copyright note →</a></p>
  </div>
</div></section>
</main>`;

fs.writeFileSync(path.join(ROOT, "index.html"), pageShell(
  "TENETS — a sourcebook of first principles",
  "Condensed, original study guides to the main tenets of Hegel, Swedenborg, Kant, Fichte, Schelling, Schopenhauer, Böhme and Eckhart.",
  hub, "", "thinkers"));

/* ---------------- thinker pages ---------------- */
if (!fs.existsSync(path.join(ROOT, "thinkers"))) fs.mkdirSync(path.join(ROOT, "thinkers"));

THINKERS.forEach((t, idx) => {
  const prev = THINKERS[(idx - 1 + THINKERS.length) % THINKERS.length];
  const next = THINKERS[(idx + 1) % THINKERS.length];
  const tradition = TRADITIONS.find(x => x.id === t.tradition) || { name: "" };

  let body = `<main><article><div class="wrap">
<p class="crumb"><a href="../index.html">TENETS</a> / ${esc(tradition.name)}</p>
<header class="page">
  <h1>${esc(t.name)}</h1>
  <p class="dates" style="font-family:var(--sans);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint)">${esc(t.dates)} · ${esc(t.era)}</p>
  <p class="tagline">${esc(t.tagline)}</p>
  <div class="chips">${(t.tags || []).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
</header>

<h2 class="sec">The position in brief</h2>
<div class="summary">
${paras(t.summary)}
</div>

<h2 class="sec">Main tenets</h2>
<p class="sec-note">The load-bearing claims of the system, stated as plainly as the material allows.</p>
<ol class="tenets">
${t.tenets.map(x => `<li><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></li>`).join("\n")}
</ol>

<h2 class="sec">Key terms</h2>
<dl class="terms">
${t.terms.map(x => `<div><dt>${esc(x.term)}${x.original ? ` <i>${esc(x.original)}</i>` : ""}</dt><dd>${esc(x.def)}</dd></div>`).join("\n")}
</dl>`;

  if (t.works && t.works.length) {
    body += `
<h2 class="sec">Works</h2>
<div class="table-wrap"><table>
<thead><tr><th>Year</th><th>Work</th><th>Reading link</th></tr></thead>
<tbody>
${t.works.map(w => `<tr>
  <td class="year">${esc(w.year)}</td>
  <td><strong>${esc(w.title)}</strong>${w.note ? `<span class="src">${esc(w.note)}</span>` : ""}</td>
  <td>${w.url ? `<a href="${esc(w.url)}" rel="noopener">${esc(w.source || "Open")}</a>` : ""}</td>
</tr>`).join("\n")}
</tbody></table></div>`;
  }

  if (t.timeline && t.timeline.length) {
    body += `
<h2 class="sec">Life in context</h2>
<ul class="timeline">
${t.timeline.map(x => `<li><span class="y">${esc(x.year)}</span><span class="e">${esc(x.event)}</span></li>`).join("\n")}
</ul>`;
  }

  if (t.misreadings && t.misreadings.length) {
    body += `
<h2 class="sec">Common misreadings</h2>
<div class="misread">
${t.misreadings.map(x => `<div><p class="claim">${esc(x.claim)}</p><p class="fix">${esc(x.correction)}</p></div>`).join("\n")}
</div>`;
  }

  if (t.reading && t.reading.length) {
    body += `
<h2 class="sec">Where to start</h2>
<ol class="reading">
${t.reading.map(x => `<li><strong>${esc(x.title)}</strong>${x.note ? ` — ${esc(x.note)}` : ""}</li>`).join("\n")}
</ol>`;
  }

  if (t.quotes && t.quotes.length) {
    body += `
<h2 class="sec">In their own words</h2>
<p class="sec-note">Short quotations from public-domain translations, with the source linked.</p>
${t.quotes.map(q => `<blockquote>“${esc(q.text)}”<cite>${esc(q.source)}${q.url ? ` · <a href="${esc(q.url)}" rel="noopener">text</a>` : ""}</cite></blockquote>`).join("\n")}`;
  }

  body += `
<h2 class="sec">Sources &amp; further reading</h2>
<ul class="sources">
${t.sources.map(s => `<li><span class="label">${esc(s.label)}</span>${s.note ? `<span class="note">${esc(s.note)}</span>` : ""}${s.url ? `<a class="url" href="${esc(s.url)}" rel="noopener">${esc(s.url)}</a>` : ""}</li>`).join("\n")}
</ul>

<div class="pager">
  <a class="prev" href="${prev.slug}.html">← ${esc(prev.name)}</a>
  <a class="next" href="${next.slug}.html">${esc(next.name)} →</a>
</div>
</div></article></main>`;

  fs.writeFileSync(path.join(ROOT, "thinkers", `${t.slug}.html`), pageShell(
    `${t.name} — main tenets | TENETS`,
    `${t.name} (${t.dates}): ${t.tagline} Main tenets, key terms, works, timeline and public-domain reading links.`,
    body, "../", "thinkers"));
});

/* ---------------- sources ---------------- */
let src = `<main><article><div class="wrap">
<p class="crumb"><a href="index.html">TENETS</a> / Sources</p>
<header class="page"><h1>Sources</h1>
<p class="tagline">Public-domain editions, scholarly reference entries, and the exact links used on each page.</p></header>
<div class="note-box">
  <h3>Copyright and access</h3>
  <p>Primary texts are linked only where a public-domain or openly licensed edition exists. Quotations are short, attributed, and taken from those editions. Modern critical editions and translations are cited for orientation but not reproduced.</p>
  <p>No text, scan, or file from a shadow library is used or linked. See <a href="method.html">Method</a>.</p>
</div>`;

for (const t of THINKERS) {
  src += `<h2 class="sec">${esc(t.name)} <span style="font-family:var(--sans);font-size:.7rem;letter-spacing:.1em;color:var(--ink-faint)">${esc(t.dates)}</span></h2>
<ul class="sources">
${t.sources.map(s => `<li><span class="label">${esc(s.label)}</span>${s.note ? `<span class="note">${esc(s.note)}</span>` : ""}${s.url ? `<a class="url" href="${esc(s.url)}" rel="noopener">${esc(s.url)}</a>` : ""}</li>`).join("\n")}
</ul>`;
}

src += `</div></article></main>`;
fs.writeFileSync(path.join(ROOT, "sources.html"), pageShell(
  "Sources — TENETS", "Public-domain editions and scholarly references used for the TENETS sourcebook.",
  src, "", "sources"));

/* ---------------- method ---------------- */
const method = `<main><article><div class="wrap">
<p class="crumb"><a href="index.html">TENETS</a> / Method</p>
<header class="page"><h1>Method &amp; copyright</h1>
<p class="tagline">How these pages were made, what they claim, and what they deliberately do not.</p></header>

<h2 class="sec">What this sourcebook is</h2>
<div class="summary">
<p>A set of condensed, original introductions to eight thinkers. Each page isolates the load-bearing claims of a system, defines its vocabulary, gives the works and life in context, names the standard misreadings, and proposes a reading path.</p>
<p>The aim is orientation. A good page should let you open a primary text with a map in hand: you should know what the author is trying to solve, which distinctions are doing the work, and where the argument is likely to be difficult.</p>
</div>

<h2 class="sec">What it is not</h2>
<ul class="reading">
<li><strong>Not a substitute for primary texts.</strong> The summaries compress; compression always distorts. Read the works.</li>
<li><strong>Not neutral.</strong> Every exposition selects. Where a reading is contested, the page says so.</li>
<li><strong>Not peer-reviewed.</strong> It is a study aid, not scholarship. The linked encyclopedia entries and editions are the scholarly floor.</li>
<li><strong>Not a complete canon.</strong> Eight thinkers are included because they form a coherent set of problems: God, self, nature, history, freedom. Others are mentioned in the reading paths.</li>
</ul>

<h2 class="sec">Copyright</h2>
<p>The prose on this site is original and released under the MIT license. Quotations are short and drawn from public-domain translations; the source and edition are linked. Modern translations and critical editions are cited for identification only and are not reproduced.</p>
<p>This project does not use, scrape, mirror, or link to Anna's Archive or any other shadow library. Those sites distribute copyrighted scans without authorization. Public-domain works are available legitimately from Project Gutenberg, Wikisource, the Internet Archive, and university repositories; those are the editions linked here.</p>

<h2 class="sec">Selection of sources</h2>
<p>Each page links (a) at least one public-domain primary text where available, (b) a Stanford Encyclopedia of Philosophy entry or equivalent scholarly reference, and (c) a specialist library or archive for further reading. Where no public-domain English translation exists, the page links the German original or a scholarly overview rather than a pirated edition.</p>

<h2 class="sec">Corrections</h2>
<p>This is a living document. Corrections, better public-domain links, and disagreements are welcome through the repository's issue tracker.</p>
</div></article></main>`;
fs.writeFileSync(path.join(ROOT, "method.html"), pageShell(
  "Method & copyright — TENETS", "How the TENETS sourcebook was written, its limits, and its copyright policy.",
  method, "", "method"));

/* ---------------- assets ---------------- */
if (!fs.existsSync(path.join(ROOT, "thinkers"))) fs.mkdirSync(path.join(ROOT, "thinkers"));
fs.writeFileSync(path.join(ROOT, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#1d1a16"/><path d="M14 46V18h36v6H21v5h24v5H21v6h29v6z" fill="#f5efe3"/><rect x="47" y="46" width="5" height="5" fill="#a54a3f"/></svg>`);
fs.writeFileSync(path.join(ROOT, ".nojekyll"), "");

console.log(`built ${THINKERS.length} thinker pages, hub, sources, method`);
