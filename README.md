# Niven AI — Official Website

Static landing page for [niven-ai.com](https://niven-ai.com/), the official website of **Niven AI** (*Intelligence, sharpened.*).

## Overview

- **Zero build step:** Plain semantic HTML, CSS, and vanilla JavaScript.
- **Self-hosted typography:** Local `.woff2` subsets for Inter and JetBrains Mono in `fonts/` (no external font requests).
- **Privacy-first analytics:** Google Analytics (`G-B6EYJM335Y`) integrated with Google Consent Mode v2 (`denied` by default) and an accessible cookie consent banner.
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

The site is automatically deployed to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to `main` or `master`, and can also be triggered manually via `workflow_dispatch`.

