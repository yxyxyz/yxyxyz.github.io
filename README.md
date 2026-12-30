# Yuxin Yang · yuxiny.xyz

Static academic website for GitHub Pages. No build step or external dependencies.

Run `python3 -m http.server 8765 --bind 127.0.0.1` from the repository root
and open [the local homepage](http://127.0.0.1:8765/).

- `index.html` contains the research introduction and contact information.
- `publications.html` lists papers in reverse chronological order. Each paper
  has its own `.row` and an illustration in `assets/` with a matching canvas ID.
- `blog.html` contains research notes and their illustrations.
- `main.css` and `main.js` provide the shared layout, theme switch, bilingual
  quotations, and canvas drawing helpers. Each page loads only its own artwork.
- English prose uses DejaVu Sans when installed, with Verdana and Geneva as fallbacks.
  Navigation, contact links, and publication years use locally hosted [Courier Prime](https://fontsource.org/fonts/courier-prime)
  (Fontsource 5.2.5, Latin WOFF2). The [SIL Open Font License](assets/fonts/courier-prime/OFL.txt)
  is included alongside the fonts.
