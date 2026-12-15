# brycenoakes.net

Bryce Noakes’s personal portfolio. Static HTML, CSS and JavaScript on GitHub Pages.
The Trade Arts website has a separate repository and publishing workflow.

## Preview

Run `python3 -m http.server 8088 --bind 127.0.0.1` from this directory and open
[the homepage](http://127.0.0.1:8088/). No package installation or build is needed.

## Content

- `index.html` contains the five-image cover selection, nine project cards, profile, experience and contact details. Seven stories are local. Anaconda and Spaceship point to Trade Arts.
- `work/*/index.html` contains the case studies. Keep the legacy studio-practice redirect, sitemap and links between stories in sync.
- `cv/index.html` links to the printable `cv.html` and the public one-page `bryce-noakes-cv.pdf`. Requests for the separate screen portfolio go to Bryce by email.
- `styles.css` serves every portfolio page. The printable CV uses its own inline styles. The previous `career.css` is retained for cached pages.
- `script.js` handles the mobile menu, manual gallery, project filters and photo enlargement. The first feature, navigation, project cards, photographs and direct links work without scripts.
- `fonts/` contains the Latin variable Inter webfont (Fontsource) and SIL Open Font License. See [image sources](IMAGE-SOURCES.md) for photographs and credits.

## Checks

Before a release, verify the active revision and compare the public site with the intended base.
Check the homepage, CV and project routes at phone, tablet and desktop widths.
Verify direct PDF download, email-request destination, mobile navigation, keyboard controls,
photo enlargement, no-script fallback, linked studio pages, page titles and visible credits.
