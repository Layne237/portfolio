# Song Martin Ariel Eudes — Developer Portfolio

> Full-stack & mobile developer building secure, cloud-ready products for Africa.

A fast, single-page portfolio for **Song Martin Ariel Eudes**, built with plain HTML5, CSS3 and vanilla JavaScript. It presents eight featured projects, a filterable archive, evidence-labelled skills, infrastructure and security labs, a journey timeline and a contact flow — with no framework, no build step and no backend.

**Live site:** https://songmartin.vercel.app · **Source:** https://github.com/Layne237/portfolio

![Portfolio preview](assets/img/og-image.jpg)

## What is inside

- **FR/EN switch** — language choice persisted in `localStorage`; it translates static UI, project cards, skills, labs, timeline, modal, form messages and SEO metadata.
- **Boot screen** — short terminal sequence, once per session, skippable by click or key.
- **Hero** — animated network canvas, rotating roles, CTAs, social links and an "open to internships" badge.
- **About** — `whoami` terminal card, 80–120 word bio, education card and animated counters.
- **Skills** — grouped by Mobile, Web, Cloud & Security, AI & Data and Tools; each item is marked **Practical**, **Academic** or **Learning** and reveals where it was used.
- **Projects** — 8 featured cards plus 10 archive/case-study cards, category filters, keyboard-friendly detail modal, status badges and honest "Private" labels when code cannot be shared.
- **Labs** — Docker/NGINX, Hyper-V, AWS EC2, DMZ design, Wazuh, GNS3 monitoring and a multi-site network proposal.
- **Journey** — scroll-drawn timeline of the THE NET internship, NASA Space Apps, MINTOUL JMT2026, DevOps 9 and community events.
- **Contact** — validated form with Web3Forms support, mailto fallback, copy-email button and toast feedback.
- **SEO & sharing** — semantic landmarks, JSON-LD `Person` schema, Open Graph/Twitter cards, canonical URL, `sitemap.xml`, `robots.txt` and SVG/PNG favicons.
- **Accessibility & motion** — skip link, visible focus, native `<dialog>` with focus trap, reduced-motion fallbacks and animations limited to `transform`/`opacity`.

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5, semantic landmarks, one `<h1>` |
| Styling | CSS3 custom properties, glassmorphism, fluid `clamp()` type, mobile-first breakpoints |
| Scripting | Vanilla JavaScript ES6 modules, `IntersectionObserver`, `<canvas>` |
| Fonts | JetBrains Mono + Inter via Google Fonts, `display=swap` |
| Hosting | Vercel Hobby, static files from repository root, no build command |
| Form delivery | Web3Forms free tier, with a `mailto:` fallback |

## Repository layout

```text
portfolio/
├── index.html                 # nine sections, modal, SEO metadata
├── 404.html                   # terminal-styled not-found page
├── vercel.json                # clean URLs, cache and security headers
├── robots.txt
├── sitemap.xml
├── README.md
├── LICENSE                    # MIT
├── assets/
│   ├── img/
│   │   ├── profile-480.webp
│   │   ├── profile-960.webp
│   │   ├── avatar-512.png
│   │   ├── og-image.jpg
│   │   └── projects/
│   ├── icons/
│   │   ├── favicon.svg
│   │   └── apple-touch-icon.png
│   └── cv/
│       └── Song-Martin-CV.pdf  # public version, identifiers removed
├── css/
│   ├── variables.css          # colour, type and spacing tokens
│   ├── base.css               # reset, typography and layout utilities
│   ├── components.css         # navbar, cards, modal, timeline, forms
│   ├── animations.css         # keyframes, reveal and reduced-motion rules
│   └── responsive.css         # 360 / 768 / 1024 / 1440 px breakpoints
└── js/
    ├── main.js                # bootstraps every module
    ├── i18n.js                # EN/FR dictionary, toggle and DOM translation
    ├── data.js                # single source of content and site config
    ├── render.js              # builds cards, skills, labs, timeline, stats
    ├── boot.js                # boot screen, nav, scroll progress
    ├── particles.js           # hero canvas
    ├── typing.js              # role typewriter
    ├── reveal.js              # reveal, counters, timeline draw
    ├── projects.js            # filters, modal, tilt
    └── contact.js             # form, clipboard, toast
```

## Run locally

No install or build step is required.

```bash
git clone https://github.com/Layne237/portfolio.git
cd portfolio
python -m http.server 8000
```

Open <http://localhost:8000>. Opening `index.html` directly also works, but a local server better matches Vercel behaviour for ES modules and clean URLs.

## Deploy

1. Import `Layne237/portfolio` into Vercel.
2. Framework preset: **Other**. Build command: **none**. Output directory: **root**.
3. Push to `main` for production; other branches get preview URLs.
4. Keep `site.url` in `js/data.js`, the canonical/OG tags in `index.html`, `sitemap.xml` and `robots.txt` in sync with the deployed domain.
5. Enable Vercel Web Analytics if desired.

`vercel.json` sets clean URLs, no trailing slash, long cache headers for `/assets/*`, a Content-Security-Policy (self + Google Fonts + Web3Forms), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`.

## Update the content

Everything visible lives in [`js/data.js`](js/data.js). To add a project, append one object:

```js
{
  id: 'new-project',
  title: 'New Project',
  pitch: 'One-line summary.',
  problem: 'What it solved.',
  role: 'My exact role',
  team: '4 members',
  stack: ['React', 'Supabase'],
  features: ['Feature one', 'Feature two'],
  categories: ['web'],
  status: 'Completed',
  statusType: 'completed',
  featured: true,
  repo: null,
  demo: null,
  images: [],
  art: 'art-web',
  glyph: 'NP'
}
```

Use `statusType` values `completed`, `progress`, `submitted`, `concept` or `private`. Set `featured: false` to place the card in the archive grid. Use `repo: null` rather than inventing a URL; the UI renders a **Private** badge instead of a dead link. Commit with a Conventional Commit message such as `feat: add New Project` and push to `dev`, then merge into `main`.

French copy lives in the `contentFr` export at the bottom of `js/data.js`; add the matching French fields there whenever you add a project, lab or timeline entry. Static labels and messages live in `js/i18n.js`. The EN/FR buttons in the navbar update `<html lang>`, page title, meta tags and every translated node without reloading.

For the contact form, add a Web3Forms access key to `site.web3formsKey` in `js/data.js`. Until then the form opens the visitor's email client with the message prefilled; no message is silently lost.

## Assets and privacy

- The original `profile.jpg` and the supplied Europass PDF are intentionally **not published**: they contain an indoor background and personal identifiers. Both are listed in `.gitignore`.
- Published assets are processed: `profile-480.webp`, `profile-960.webp`, `avatar-512.png`, `apple-touch-icon.png` and `og-image.jpg`.
- `Song-Martin-CV.pdf` is a public, one-page version without date of birth, Europass ID, phone number or home address.
- Client work is anonymised. Eneo is described as IT security documentation for a national utility; SOCADEL as an Intune rollout for about 3,000 PCs. No client is named without written permission.

## Quality targets

Lighthouse Performance / Accessibility / Best Practices / SEO ≥ 90 on mobile; LCP < 2.5 s on 4G; first load < 1.5 MB; JavaScript < 60 KB uncompressed; CLS < 0.1. Layout is checked at 360, 768, 1024 and 1440 px, with keyboard and reduced-motion checks before each release.

## Still to confirm from the cahier des charges

These do not block the build, but they should be answered before launch:

1. Preferred Vercel subdomain and whether a custom domain is planned.
2. Exact display name on the site (full name is currently used, short form in the navbar).
3. GitHub username confirmation (`Layne237` is used from the existing repositories).
4. Repositories/screenshots for TNET TRACK, CampusPulse, FIN-BANK-PRO and archive projects.
5. Cloud IDPS team size (the sources disagree) and FIN-BANK-PRO's exact role/completion status.
6. Light-theme toggle for v1 (currently dark only).
7. Results to display for CITS26 and the exact photo crop for the hero.

## License

MIT © 2026 Song Martin Ariel Eudes. See [LICENSE](LICENSE).
