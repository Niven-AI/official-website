# Niven AI — Official Website

Static landing page for [niven-ai.com](https://niven-ai.com/), the official website of **Niven AI** (*Intelligence, sharpened.*).

## Overview

- **Zero build step:** Plain semantic HTML, CSS, and vanilla JavaScript.
- **Self-hosted typography:** Local `.woff2` subsets for Inter and JetBrains Mono in `fonts/` (no external font requests).
- **Privacy-first analytics:** Google tag (`G-B6EYJM335Y`, loaded via the `gtm.js` endpoint) integrated with Google Consent Mode v2 (`denied` by default). Accepting the banner grants `analytics_storage` only; `ad_storage`, `ad_user_data`, and `ad_personalization` remain `denied`. The choice is stored in `localStorage` for 12 months (legacy plain values are still honoured). Details are in the [Privacy Notice](https://niven-ai.com/privacy.html) (`privacy.html`), linked from the banner and footer.
- **SEO & discoverability:** Open Graph and Twitter Card metadata, Schema.org JSON-LD (`WebSite` + `SoftwareApplication`), `robots.txt`, `sitemap.xml`, and `llms.txt`.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages build & deploy workflow
├── fonts/
│   ├── inter-latin.woff2
│   ├── inter-latin-ext.woff2
│   ├── jetbrains-mono-latin.woff2
│   └── jetbrains-mono-latin-ext.woff2
├── AGENTS.md                   # Agent guidelines and repository constraints
├── CNAME                       # Custom domain configuration (niven-ai.com)
├── README.md
├── consent.js                  # Consent Mode v2 bootstrap and cookie banner logic
├── favicon-32.png              # 32x32 browser favicon
├── favicon.png                 # 512x512 favicon and Apple touch icon
├── index.html                  # Main landing page
├── privacy.html                # Privacy notice (analytics/consent details)
├── llms.txt                    # AI/LLM discovery summary (llmstxt.org format)
├── logo.png                    # 512x512 hero emblem
├── robots.txt                  # Search crawler rules
├── sitemap.xml                 # XML sitemap
└── styles.css                  # Styles, design tokens, and animations
```

## Local Preview

Serve the directory with any static HTTP server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment

The site is automatically deployed to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main` or `master`, and can also be triggered manually via `workflow_dispatch`. The workflow stages only the site files (`index.html`, `styles.css`, `consent.js`, fonts, images, `robots.txt`, `sitemap.xml`, `llms.txt`, `CNAME`) into the Pages artifact, so repository documentation (`README.md`, `AGENTS.md`, `.github/`) is not published.

