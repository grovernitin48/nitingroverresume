# Nitin Grover — portfolio

A lightweight, responsive portfolio for Nitin Grover, built with HTML, CSS, and JavaScript. It uses system fonts, CSS illustrations, and dependency-free 3D effects (CSS 3D transforms driven by a small script) without external assets. The project visuals are conceptual illustrations rather than product screenshots.

## What's inside

- **Hero** — an "open to roles" availability badge, a one-click résumé download, and an interactive 3D seat-selection scene that tilts with the pointer.
- **Key strengths** — six recruiter-friendly 3D tilt cards summarising impact (Micro Frontends, AI, performance, quality, web + mobile, leadership).
- **Selected work** — illustrated 3D tilt cards with industry filters and keyboard-accessible case studies for IBS Software, Victoria's Secret, and Datafoundry AI.
- **Navigation** — sticky section links highlight the current section and show reading progress.
- **Experience** — every role, date, and achievement from the resume.
- **Skills** — the complete skills list, grouped by category, alongside a draggable 3D skills globe.
- **Profile** — summary, education (Chitkara University, BE (CS), GPA 8.16), and contact details.
- **Contact** — email, copy-to-clipboard, phone, GitHub, and résumé download, alongside a rotating 3D cube.
- **Recruiter-ready extras** — a downloadable ATS-friendly `resume.pdf`, a print stylesheet that turns the page into a clean two-page résumé, Open Graph/Twitter preview cards (`og-image.png`), schema.org `Person` structured data, `sitemap.xml`, `robots.txt`, and a custom `404.html`.

Pointer-driven tilt is enabled only on devices with a fine pointer. Scroll reveals, decorative animations, and automatic globe rotation are disabled when the visitor prefers reduced motion; the globe remains draggable.

## Run locally

With Python 3 and npm installed, run:

```sh
npm start
```

Then open http://localhost:8000. Alternatively, serve the files with any static file server. No build step or dependencies are required.

## Update the résumé PDF

`resume.pdf` is generated from the site's print stylesheet, so it always matches the website. After editing `index.html`, start the local server (`npm start`), then in a second terminal run:

```sh
npm run resume:pdf
```

This uses headless Google Chrome. Alternatively, open the site in a browser, choose **Print → Save as PDF**, and turn off headers and footers.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` publishes the site on every push to `main`. It can also be run manually from the **Actions** tab.

1. Merge this branch into `main`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish (re-run it if it started before step 2).
4. The site is live at **https://grovernitin48.github.io/nitingroverresume/**.

If you rename the repository or use a custom domain, update the URLs in `index.html` (canonical, Open Graph, and structured data), `404.html`, `robots.txt`, and `sitemap.xml`.

The site is fully static, so the same files can also be deployed to Netlify, Vercel, or an S3/CDN bucket.
