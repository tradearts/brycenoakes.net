# brycenoakes.net

Bryce Noakes’s personal portfolio. Static HTML, CSS and JavaScript on GitHub Pages.
The Trade Arts website has a separate repository and publishing workflow.

## Preview

Run `python3 -m http.server 8088 --bind 127.0.0.1` from this directory and open
[the homepage](http://127.0.0.1:8088/). No package installation or build is needed.

## Content

- `index.html` contains a photographic triptych, a four-piece selection of artwork and workshop projects, design and manufacturing services, profile, experience and contact details.
- `work/index.html` lists all eight projects, with category filters. Six projects have local stories. Anaconda and Spaceship point to Trade Arts.
- `work/*/index.html` contains the artwork gallery and case studies. Keep the legacy studio-practice redirect, sitemap and links between stories in sync.
- `cv/index.html` links to the printable `cv.html` and the public one-page `bryce-noakes-cv.pdf`. Requests for the separate screen portfolio go to Bryce by email.
- `styles.css` serves every portfolio page. The printable CV uses its own inline styles. The previous `career.css` is retained for cached pages.
- `script.js` handles project filters and full-screen photo viewer with arrow keys and touch gestures. The cover, navigation, project cards, photographs and direct links work without scripts.
- `fonts/` contains the Latin variable Inter webfont (Fontsource) and SIL Open Font License. See [image sources](IMAGE-SOURCES.md) for photographs and credits.

## Checks

Before a release, verify the active revision and compare the public site with the intended base.
Check the homepage, CV and project routes at phone, tablet and desktop widths.
Verify direct PDF download, email-request destination, direct mobile navigation, keyboard controls,
photo enlargement, no-script fallback, linked studio pages, page titles and visible credits.
