# BaseQ Labs

The portfolio website of BaseQ Labs, a small design studio.

![BaseQ Labs on a laptop and a phone](preview/hero.jpg)

## Overview

- **Introduction:** a scroll-driven reading of the studio line, one word in focus at a time, followed by a choice of Work, Journal or About.
- **Work:** a pannable wall of projects with a cursor-led spotlight. Each project opens into a case-study page.
- **Journal:** a grid of posts sharing the wall's spotlight. Each post opens into a long-form reading layout.
- **About:** a single passage of large type that brightens word by word as the reader scrolls.
- **Brand mark:** the Base Q wordmark closes into the BQ monogram as the page scrolls, with the B and Q moving together like two doors. The monogram also serves as the favicon.

The site supports light and dark modes and is adapted for phones.

![A project page on a laptop and the introduction on a phone](preview/pages.jpg)

## Running locally

The site is a single HTML file with its images in `img/`. To view it locally, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html` contains the markup, styles and scripts.
- `img/` holds the photographs, which are currently placeholders.
- `preview/` holds the images used in this README.
