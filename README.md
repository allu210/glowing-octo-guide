# Radhakrishnan Lodge — Website

A professional, responsive single-page website for Radhakrishnan Lodge.

## What’s included

- **index.html** — Main page with sections: Hero, About, Mission, Events, Contact
- **styles.css** — Layout and styling (dark theme, gold accents)
- **script.js** — Mobile menu toggle, footer year, contact form placeholder

## How to run locally

1. Open the project folder in your editor or file manager.
2. Double-click `index.html` to open it in your browser, or:
   - From the project folder, run a simple server, for example:
     - **Node:** `npx serve .`
     - **Python 3:** `python -m http.server 8000` then visit `http://localhost:8000`

## Customisation

- **Lodge name / tagline:** Edit the `.logo` block and the hero `<h1>` / subtitle in `index.html`.
- **About text:** Update the paragraphs in the `#about` section.
- **Events:** Edit the `.event-card` blocks; replace “—” and “TBA” with real dates.
- **Contact:** Replace the placeholder email and address in the contact section; connect the form to your backend or a form service (e.g. Formspree, Netlify Forms).
- **Images:** Replace the “Lodge image” placeholder in the About section with an `<img>` pointing to your photo; you can add a hero background image in `styles.css` (`.hero`).

## Hosting

You can host the site on any static host (e.g. GitHub Pages, Netlify, Vercel) by uploading the project folder or connecting your git repo. No build step is required.
