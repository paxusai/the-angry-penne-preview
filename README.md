# The Angry Penne · concept website

A sample website for The Angry Penne, a chef-run Italian restaurant at Victoria Plaza, 2nd Floor, Saipan, made by Pacific Nexus AI.
**Concept preview, not the restaurant's official site.**

Live preview: https://paxusai.github.io/the-angry-penne-preview/

## Run it

The site is plain HTML, CSS and JavaScript, so there's no build step. Open `index.html` through any static file server, for example:

```
npx serve .
```

## Where things are

- `index.html`: page structure and copy
- `assets/css/styles.css`: styles
- `assets/js/data.js`: menu, prices, gallery and ratings. To change a dish or a price, edit this file.
- `assets/js/opener.js`: the opening sequence. A penne fills with sauce as the page loads, the heat climbs from *dolce* (mild) to *piccante* (spicy) to *arrabbiata* (angry), and then the view dives through the penne into the homepage. It plays once per visit and is skipped for links to a section. Add `?intro` to the address to replay it.
- `assets/js/app.js`: interactions (menu filters, search, carousel, lightbox, open/closed status)
- `assets/img/`: photos

## Before launch

[VERIFICATION.md](VERIFICATION.md) lists every source, along with what still has to be confirmed with the restaurant. That covers current prices, permission for the photos, the neighborhood name and the logo.
