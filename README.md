# Nitin Grover — portfolio

A lightweight, responsive portfolio for Nitin Grover, built with HTML, CSS, and JavaScript. It uses system fonts, CSS illustrations, and dependency-free 3D effects (CSS 3D transforms driven by a small script) without external assets. The project visuals are conceptual illustrations rather than product screenshots.

## What's inside

- **Hero** — an interactive 3D seat-selection scene that tilts with the pointer.
- **Selected work** — 3D tilt cards with layered depth for IBS Software, Victoria's Secret, and Datafoundry AI.
- **Experience** — every role, date, and achievement from the resume.
- **Skills** — the complete skills list, grouped by category, alongside a draggable 3D skills globe.
- **Profile** — summary, education (Chitkara University, BE (CS), GPA 8.16), and contact details.
- **Contact** — email and phone links with a rotating 3D cube.

Pointer-driven tilt is enabled only on devices with a fine pointer, and all animations are disabled when the visitor prefers reduced motion.

## Run locally

With Python 3 and npm installed, run:

```sh
npm start
```

Then open http://localhost:8000. Alternatively, serve the files with any static file server. No build step or dependencies are required.

## Deploy

The site is fully static: deploy `index.html`, `styles.css`, and `script.js` from the repository root to any static host, such as GitHub Pages (deploy from the default branch, root folder), Netlify, Vercel, or an S3/CDN bucket.
