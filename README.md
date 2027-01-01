# Anjali Karagatla — Modeling Portfolio

Minimal luxury editorial modeling portfolio built with lightweight HTML, CSS, and vanilla JavaScript.

## Features
- Centered editorial header with minimal navigation (`Portfolio`, `About`, `Contact`)
- Four-column responsive masonry lookbook where **each outfit shows one cover photo** with a subtle stacked frame and photo-count badge hinting more photos are inside
- Clicking an outfit cover opens a **full-screen vertically scrollable gallery** containing every photograph in that outfit, plus `Prev Look` / `Next Look` controls and `Esc` close
- Profile, measurements, contact links, and outfit galleries managed in one file: [`config.js`](config.js)
- Matching 6-page editorial PDF portfolio (`assets/Anjali-Karagatla-Portfolio.pdf`)
- Zero stock or AI-generated imagery; clean replaceable SVG placeholders included

## How to Customize
1. Replace the placeholder SVGs in `assets/images/` with optimized JPG, PNG, or WebP photos (recommended width: 1200–1800px).
2. Edit [`config.js`](config.js) to update each outfit's `title`, `subtitle`, `aspect`, and `photos` array (you can add as many photos per outfit as you like — `photos[0]` is always the cover).
3. Update [`pdf-template.html`](pdf-template.html) with your images and regenerate the PDF:
   ```bash
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
     --headless --disable-gpu --no-pdf-header-footer \
     --print-to-pdf=assets/Anjali-Karagatla-Portfolio.pdf \
     "file://$(pwd)/pdf-template.html"
   ```
