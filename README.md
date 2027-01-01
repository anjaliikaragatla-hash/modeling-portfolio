# Anjali Karagatla — Modeling Portfolio

Minimal luxury editorial modeling portfolio built with lightweight HTML, CSS, and vanilla JavaScript.

## Features
- Centered name and minimal navigation: Gallery, About, Contact, Credits
- Four-column responsive masonry gallery with mixed aspect ratios
- Category filtering: All, Fashion, Beauty, Lifestyle, Fitness
- Full-screen lightbox with keyboard arrows, Escape close, and touch swipe
- Editable profile, model details, credits, contact links, and gallery items in a single file (`config.js`)
- Matching 6-page editorial PDF portfolio (`assets/Anjali-Karagatla-Portfolio.pdf`)
- Zero stock or AI-generated imagery; clean replaceable SVG placeholders included

## How to Customize
1. Edit [`config.js`](config.js) to fill in location, height, measurements, eyes, hair, shoe size, bio, Instagram, email, and verified credits.
2. Replace the placeholder SVGs in `assets/images/` with optimized JPG, PNG, or WebP images (recommended width: 1200–1800px), and update the matching `src` paths in `config.js`.
3. Update [`pdf-template.html`](pdf-template.html) with your details and image `<img>` tags, then regenerate the PDF with Chrome headless:
   ```bash
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
     --headless --disable-gpu --no-pdf-header-footer \
     --print-to-pdf=assets/Anjali-Karagatla-Portfolio.pdf \
     "file://$(pwd)/pdf-template.html"
   ```

## Local Preview
Open `index.html` directly in a browser or serve locally:
```bash
python3 -m http.server 8000
```
