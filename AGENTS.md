# AGENTS.md

Guidelines and technical context for agents working on the Niven AI official website (`https://niven-ai.com/`).

## Scope & Tech Stack

- **Static site:** Pure HTML (`index.html`), CSS (`styles.css`), and vanilla JavaScript (`consent.js`) with no bundler, framework, or build step.
- **Hosting:** GitHub Pages with custom domain `niven-ai.com` (configured via `CNAME`).
- **Local preview:** `python3 -m http.server 8000`

## Git & Commit Conventions

- **Object format:** This repository uses **SHA-256** (`--object-format=sha256`).
- **Commit messages:** Write clear, descriptive English commit messages without Conventional Commits prefixes (no `feat:`, `fix:`, `chore:`, etc.) and without sign-off lines.
- **Signing:** Sign commits with `git commit -S`.

## Design System & Accessibility

- Follow the Niven AI Web Style Guide (`../ux-design/STYLEGUIDE.md` in the parent workspace):
  - Background: `#02060b` (`--color-bg`), never pure `#000000`.
  - Single accent color: emerald green tokens (`#a7f3d0`, `#34d399`, `#10b981`).
  - Typefaces: `Inter` (weights 200–400, never 500+) and `JetBrains Mono` (weight 400).
  - Animations: subtle `ease-in-out` breathing glow with offset durations (`5s` / `8s`) and `@media (prefers-reduced-motion: reduce)` fallback.
- Maintain mobile-safe viewport sizing (`min-height: 100dvh`, no `overflow: hidden` clipping), `767px` mobile breakpoint, and clear `:focus-visible` keyboard indicators.

## Key Constraints

- **Self-hosted fonts only:** Keep all font files locally in `fonts/` as `.woff2`. Do not add external Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) links.
- **Consent Mode v2 ordering:** `consent.js` must remain a synchronous `<script src="consent.js"></script>` directly before `<script async src="https://www.googletagmanager.com/gtm.js?id=G-B6EYJM335Y"></script>` so default `denied` consent flags execute before Google Tag initializes. Keep the footer `Cookies` button functional so users can revisit their choice at any time. Accept/Decline updates `analytics_storage` only — `ad_*` flags stay `denied` (see `README.md`). The site is a standalone repository: the `../ux-design/STYLEGUIDE.md` reference above is workspace-relative and does not resolve inside this repo alone.
- **Public content hygiene:** Do not expose personal email addresses, placeholder links, or links to private/empty repositories. Remember that files in the repository root are published to GitHub Pages.
- **SEO & AI discovery files:** Keep `<meta>`, Open Graph, Twitter Card, Schema.org JSON-LD in `index.html`, `robots.txt`, `sitemap.xml`, and `llms.txt` consistent whenever pages or descriptions change.

## CI/CD (`.github/workflows/deploy.yml`)

- Keep `actions/checkout@v7` (or newer) for native SHA-256 repository and Node.js 24 support.
- Keep `build` and `deploy` as separate jobs (`needs: build`) to avoid the `actions/deploy-pages` artifact metadata propagation race condition.
- Keep `CNAME` intact at the repository root.

