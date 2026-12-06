# TENETS — a sourcebook of first principles

An original, static study sourcebook for eight thinkers who reshaped the questions of God,
self, nature, history, and freedom. Live at **https://foxgray1101-ship-it.github.io/tenets/**.

Each thinker has a page with:

- the position in brief;
- its main tenets, stated as claims rather than slogans;
- a glossary of the technical vocabulary;
- works and public-domain reading links;
- a life-in-context timeline;
- the standard misreadings;
- a reading path;
- short quotations from public-domain translations;
- sources and further reading.

## The eight

**Christian mysticism & theosophy**
- Meister Eckhart (c. 1260–1328) — the Godhead beyond God, detachment, the ground of the soul.
- Jacob Böhme (1575–1624) — the Ungrund, the Yes and the No, the signature of things.
- Emanuel Swedenborg (1688–1772) — correspondences, the Divine Human, heaven as a state.

**German idealism**
- Immanuel Kant (1724–1804) — the Copernican turn, the categorical imperative, autonomy.
- J. G. Fichte (1762–1814) — the self-positing I, striving, recognition.
- F. W. J. Schelling (1775–1854) — nature as visible spirit, the dark ground, positive philosophy.
- G. W. F. Hegel (1770–1831) — dialectic, Geist, ethical life, the whole.

**The will and the world**
- Arthur Schopenhauer (1788–1860) — will and representation, suffering, compassion, denial.

## Why this is not built from Anna's Archive

The request that prompted this project pointed at Anna's Archive. That site distributes
copyrighted scans without authorization; this repository does not scrape it, mirror it,
download from it, or link to it.

What is used instead:

- **Public-domain primary texts** from Project Gutenberg, Wikisource, and the Internet
  Archive (Hegel's German *Phänomenologie*, Baillie's English translation, Kant's
  *Critique of Pure Reason*, Swedenborg's *Heaven and Hell*, Schopenhauer's *World as Will
  and Idea*, and so on).
- **Scholarly reference entries** from the Stanford Encyclopedia of Philosophy and the
  Internet Encyclopedia of Philosophy.
- **Original prose** written for this sourcebook. Modern translations and critical editions
  are cited for orientation, not reproduced.

## Method

- Summaries are original and deliberately selective. A page is an orientation, not a
  substitute for the primary text.
- Disputed readings are flagged in "Common misreadings".
- Quotations are short, attributed, and taken from public-domain translations; source links
  are provided.
- Where no public-domain English translation exists, the page links a German original or a
  scholarly overview rather than a pirated edition.
- No claim is made to completeness. Eight thinkers are included because they form a
  coherent set of problems, not because they exhaust the tradition.

## Structure

```
index.html            hub
thinkers/<slug>.html  one page per thinker
sources.html          all public-domain and reference links
method.html           method, limits, copyright
style.css             the whole design (no framework, no external fonts)
src/content/*.js      the editable content
tools/build.js        static site generator
```

## Build

```bash
node tools/build.js
python3 -m http.server 8080
```

No dependencies, no build step at runtime, no external fonts or scripts.

## License

The prose, structure, and design are MIT licensed (see `LICENSE`). Primary texts remain in
the public domain or under the terms of their host archives. Quotations are used briefly
and attributed. This is an independent study aid; it is not affiliated with any publisher,
estate, or archive.
