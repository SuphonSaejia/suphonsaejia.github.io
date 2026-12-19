# Suphon Saejia — Portfolio

Personal portfolio website of **Suphon Saejia**, Software Engineer (Flutter).

Live site: https://suphonsaejia.github.io/

## Edit content

All projects, work experience and skills live in [`assets/js/data.js`](assets/js/data.js).
Images are in `assets/img/` — reference them by file name without `.jpg`.
Side projects carry `personal: true`, which keeps them on the website but out of the presentation;
`web: true` shows a project's screenshots in a browser frame instead of phones.

The profile header, About section and certificates are in [`index.html`](index.html).

## Presentation mode

[`present.html`](present.html) shows the portfolio as full-screen slides for interviews
(https://suphonsaejia.github.io/present.html). Slides are built from the same `data.js`;
the slide order and the fixed slides (cover, about, skills, education, contact) are in
[`assets/js/present.js`](assets/js/present.js).

Keys: → / Space next, ← back, F full screen, G all slides, Home / End first / last.
Print the page (Save as PDF) to get one slide per page.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

Plain HTML, CSS and JavaScript — no build step. Hosted on GitHub Pages from the `main` branch.

After changing a CSS or JS file, bump the `?v=` number on its links in `index.html` and `present.html`
so browsers fetch the new file instead of a cached copy.
