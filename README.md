# The Lombardi Method

An interactive study journal on turning research into a drawing, built after the practice of Mark Lombardi (1951–2000). Plain HTML, CSS and JavaScript — no build step, no dependencies, no tracking.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Cover: the premise, the five steps, the case study, the workshop invitation, two dispatches |
| `method.html` | The five steps in full — Observe, Investigate, Connect, Compose, Narrate — each with a field exercise and a caution |
| `case-study.html` | A close reading of *George W. Bush, Harken Energy, and Jackson Stephens, ca. 1979–90*, with a schematic (not a reproduction) and sources |
| `workshop.html` | The worktable: build a network of your own |
| `blog.html` | Dispatches — the index, rendered from `js/posts.js` |
| `post.html` | One dispatch, chosen by `?id=` |
| `css/styles.css` | The whole design: paper, ink, hairlines, one rust accent |
| `js/workshop.js` | The workshop's logic |
| `js/posts.js` | The dispatches' text, as HTML strings |
| `js/post.js` | Renders a single dispatch |

## The workshop

Everything happens in the browser:

- add actors of four kinds — individual, organisation, event, document;
- switch to **Draw connection**, click two names, and write the verb;
- mark a line **solid** (a record states it) or **dashed** (a report alleges it), and set its direction;
- drag names, zoom, delete with the panel button or the Delete key;
- the reading panel counts relations, finds the most connected actor, and counts how many actors still have no source;
- the sheet is saved to `localStorage`; **Export .svg** downloads a standalone drawing with its styles inline.

Nothing is uploaded. Clearing site data or using a private window erases the sheet.

## Editing

- Text lives in the HTML files; the dispatches live in `js/posts.js`.
- Colours, type and spacing are CSS custom properties at the top of `css/styles.css`.
- Typefaces are Spectral and Archivo from Google Fonts, with system serif and sans fallbacks.

## Note on sources

The site is a teaching project, not an investigation. Facts about Lombardi's life, the 2003 *Global Networks* exhibition and the 2001 FBI inquiry follow Robert Hobbs and Judith Richards, *Mark Lombardi: Global Networks* (Independent Curators International, 2003), and the published obituaries, reviews and reporting listed on the case-study page. The diagram on the case-study page is a schematic drawn for this journal, not a reproduction of the artwork, and records reported relationships rather than wrongdoing.

Not affiliated with the artist's estate, his galleries, or any museum.
