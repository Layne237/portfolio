# Cahier des Charges — Portfolio Développeur Song Martin Ariel Eudes

Nov 28, 2026 · @lancelot

## 1. Context and objectives

The goal is a fast, animated, single-page developer portfolio built in HTML, CSS and vanilla JavaScript, versioned on GitHub and deployed on Vercel.

The previous portfolio was deleted. Since then the project list has grown to more than 30 items: an internship app (TNET TRACK), a NASA Space Apps entry (FloodSight), a national AI contest entry (TourisKam AI), security and infrastructure labs, and client work. None of this is visible online today.

**Objectives**

1. Present Song Martin Ariel Eudes as a full-stack and mobile developer with a cloud and security edge.
2. Showcase 6–8 flagship projects with role, stack, status and links, without overstating anything.
3. Turn visitors (recruiters, clients, hackathon teams) into contacts through email, GitHub and LinkedIn.
4. Deliver a "tech mood" experience: dark theme, terminal motifs and smooth animations that never hurt speed or accessibility.
5. Make updates easy: adding a project means editing one data file, then a `git push` triggers an automatic redeploy.

**Out of scope (v1):** blog, CMS, backend database, multi-language switch, paid services.

## 2. Target audience and positioning

The positioning line is: **"Full-stack & mobile developer building secure, cloud-ready products for Africa."**

| Audience | What they look for | What the portfolio shows them first |
| --- | --- | --- |
| Recruiters and internship managers | Real experience, clear roles, a CV | THE NET internship, TNET TRACK, skills matrix, CV download |
| Freelance clients and SMEs | Delivered work, reliability, contact | PIJ, client network proposal, security docs (anonymized), contact form |
| Hackathon and project teammates | Technical depth, GitHub activity | FloodSight, TourisKam AI, Cloud IDPS, GitHub links |
| Lecturers and juries | Academic projects, leadership | CampusPulse, DevOps 9, Cloud IDPS |

**Tone:** confident and factual. Every claim maps to a project. Skills are labelled by evidence level (Practical, Academic, Learning) instead of percentage bars.

## 3. Identity and personal information

The site uses "Song Martin Ariel Eudes" as the display name and one primary email, with the second email kept off the page to limit spam.

| Item | Value | Status |
| --- | --- | --- |
| Display name | Song Martin Ariel Eudes (short form: Song Martin) | To confirm |
| Title | Full-Stack & Mobile Developer · Cloud & Security | Proposed |
| Education | B.Tech Computer Science Engineering, IUC Douala, 3rd year | Confirmed |
| Location | Douala, Cameroon · open to remote | Confirmed (CV) |
| Primary email (public) | martinsong564@gmail.com | Confirmed (CV) |
| Secondary email | laynemartin564@gmail.com (contact-form recipient or backup only) | Proposed |
| GitHub | github.com/Layne237 (inferred from Layne237/osec and Layne237/cloud-idps) | To confirm |
| LinkedIn | [linkedin.com/in/martin-song-5356193a0](https://www.linkedin.com/in/martin-song-5356193a0/) | Confirmed |
| CV (PDF) | Martin\_CV.pdf (Europass, 1 page) → `assets/cv/Song-Martin-CV.pdf` | Supplied — needs a public version |
| Languages | English: listening B2, reading B1, writing B2 · Mother tongue: Bassa'a · French: to confirm | From CV |

**CV rules for the site**

- Do not publish the current CV file as is. It shows the date of birth, a Europass ID, the phone number and a home address. The download button links to a public version without those fields.
- The CV's skill list adds C programming and Bootstrap to the skills matrix (Academic level unless a project proves more). HTML5, CSS3, JavaScript, React.js, Next.js, Tailwind CSS, Git, MySQL, Python and REST API are already covered.
- The current CV has no projects, experience or education section, and its first sentence ("You can provide a Junior Web Developer…") is incomplete. Update it so it matches the portfolio: THE NET internship, flagship projects, hackathons, IUC.
- The CV photo is a black-and-white selfie; the processed portfolio photo should replace it.

**Portrait photo**

The supplied photo (pink shirt, thumbs-up, indoor background) is usable once processed. The home interior behind the subject does not fit a tech theme, so the background will be removed.

- Remove the background and export a transparent cut-out.
- Crop from mid-chest upward; keep the thumbs-up only if it reads well at small sizes.
- Apply a subtle cyan rim light, a dark gradient behind the subject and a light scan-line overlay in CSS, not baked into the image.
- Export WebP at 480 px and 960 px wide, plus a 1200×630 Open Graph image and a 512 px square avatar for the favicon and social cards.
- Target weight: under 120 KB for the main hero image.
- Recommended for v2: a front-facing photo with a neutral background and a smile, which converts better with recruiters.

## 4. Sitemap and functional requirements

The site is one scrolling page with nine sections, a project detail modal, and a separate 404 page.

| # | Section | Anchor | Must have | Nice to have |
| --- | --- | --- | --- | --- |
| 0 | Boot screen | — | Terminal boot lines (max 1.5 s), skip on click or key, shown once per session | Sound-free "access granted" flash |
| 1 | Navbar | — | Sticky, blurred background, active-section highlight, mobile burger menu, scroll progress bar | Command palette (Ctrl+K) to jump to sections |
| 2 | Hero | #home | Photo, name, typing effect cycling 3–4 roles, two CTAs (View projects, Contact), GitHub/LinkedIn/email icons, animated network background | Live "status: open to internships" badge |
| 3 | About | #about | Short bio (80–120 words), 4 counters (projects, hackathons, teams led, technologies), education card | Terminal-style `whoami` card |
| 4 | Skills | #skills | Grouped by category; each skill tagged Practical / Academic / Learning | Hover shows the project where it was used |
| 5 | Projects | #projects | 6–8 featured cards, filter tabs (All, Web, Mobile, Cloud & Security, AI, Hackathon), detail modal with problem, role, stack, status, links | Image carousel inside the modal |
| 6 | Labs | #labs | Infrastructure & security lab cards: Docker/NGINX, Hyper-V network, AWS EC2, Wazuh, GNS3 monitoring, DMZ | Small topology diagrams per lab |
| 7 | Experience & events | #journey | Vertical timeline: THE NET internship, hackathons, contests, bootcamp, AWS Student Community Day, talk | Line draws itself while scrolling |
| 8 | Contact | #contact | Form (name, email, message) via a free form service, mailto fallback, copy-email button, social links | Toast confirmation animation |
| 9 | Footer | — | Copyright, "built with HTML/CSS/JS, deployed on Vercel", back-to-top button | Last-updated date |

**Project detail modal** fields: title, one-line pitch, problem solved, my role, team size, stack chips, key features (3–5), status badge (Completed / In progress / Concept / Private), GitHub link, live link, screenshots.

**Contact form:** use Web3Forms or Formspree (both have free tiers) so no backend is needed. Messages arrive at the secondary email.

## 5. Project content inventory

Eight projects are featured, eight more appear in the filterable grid, and client or private work is shown anonymized or as a case study without code.

**Featured (large cards, in this order)**

| Project | Category | Role shown | Stack chips | Status | Repo |
| --- | --- | --- | --- | --- | --- |
| TNET TRACK | Mobile | Intern developer, THE NET | Flutter, Dart, Riverpod, Firebase | In progress · defended 21 Nov 2026 | To add |
| FloodSight | Hackathon, AI/Data | Member 2 — data pipeline (Lions Roar Labs, 5 members) | Python, NISAR SAR data, Git | Submitted, NASA Space Apps 2026 | ESPRITJOKER/canary\_flood |
| TourisKam AI | AI | Supabase/database track (4 members) | WhatsApp, RAG, LLM, Supabase | Submitted, MINTOUL JMT2026 | ESPRITJOKER/TourisKam-AI- |
| Cloud IDPS | Cloud & Security | Member 1 — infrastructure, DevOps and integration | Python, Django, Diffie-Hellman, AWS, Codespaces | Implemented; deployment unconfirmed | Layne237/cloud-idps |
| CampusPulse | Web | Team lead (5 members) | React, Supabase | Phase 1 presented, positive jury feedback | To add |
| OSEC | Mobile | Mobile developer (4 members) | Flutter, Supabase | In progress | Layne237/osec |
| FIN-BANK-PRO | Mobile | To confirm | Java, Android, MVVM, Retrofit, Supabase/PostgreSQL | To confirm | FIN-BANK-PRO |
| PIJ (case study) | Web, Client | Debugging and documentation, DevLift | Next.js, Supabase Edge Functions, Vercel | Live in production | Private |

**Grid (smaller cards):** Home Service Platform (PHP MVC, MySQL), School Event Information Dispenser (React Native, Supabase), StudentManager (Node.js, MySQL, AWS RDS), AGT-TODO (vanilla JS), Snake Beat Game (Node.js, Gemini API), DevOps 9 Farmer–Buyer Marketplace (concept, team lead), Lefax (AI exam prep, delivery stakeholder), Verix (AI impact verification, design stage).

**Private case studies (no code, description only):** M2B trading system (MQL5, 8-module scoring engine), MT5 execution agent (FastAPI, EC2, Cloudflare Tunnel).

**Labs section:** Docker/NGINX via Docker Hub, Hyper-V LabNet/LabNAT, AWS EC2 + SSH, DMZ design, Wazuh EDR on VMware Fusion, GNS3 with PRTG and Cacti, restaurant multi-site network proposal.

**Confidentiality rules**

- Eneo work → "IT security documentation for a national utility (Sophos Central, USB control, Wazuh)."
- SOCADEL work → "Microsoft Intune rollout for an enterprise estate of about 3,000 PCs."
- Name a client only after written permission.
- BioLoop Africa appears in one line of the About section, not as a project.

**Excluded from v1:** Bank Account Simulation, Tech-Forward-Internship, DDoS assignment and RBAC project, until their roles and screenshots are documented.

**Data conflict to resolve:** Cloud IDPS is recorded as 3 members in one source and 5 in another.

## 6. Design system — "Tech Mood"

The visual direction is a dark, terminal-inspired cyber theme with a cyan primary color, a terminal-green accent and monospace headings.

**Color tokens (CSS custom properties)**

| Token | Hex | Use |
| --- | --- | --- |
| --bg | #0A0E14 | Page background |
| --surface | #111823 | Cards, navbar, modal |
| --border | #1F2A37 | Card and input borders |
| --primary | #00E5FF | Links, CTAs, glows, active states |
| --accent | #39FF88 | Terminal prompt, "online" badge, success |
| --secondary | #7C5CFF | Gradients, tags, hover |
| --text | #E6EDF3 | Body text |
| --muted | #8B949E | Secondary text, captions |
| --danger | #FF5C7A | Errors, "private" badge |

A light theme is optional for v1. If added, it uses the same token names and a toggle saved in `localStorage`.

**Typography**

- Headings, code, labels: JetBrains Mono (600/700).
- Body: Inter (400/500/600).
- Fluid sizes with `clamp()`: H1 2.5–4.5 rem, H2 1.8–2.6 rem, body 1–1.125 rem.
- Loaded from Google Fonts with `display=swap` and system-font fallbacks.

**Visual motifs**

- Faint grid or dot pattern on the background.
- Glassmorphism cards (semi-transparent surface + `backdrop-filter: blur`).
- Gradient borders (cyan → violet) on hover.
- Terminal window chrome (three dots) on the About and boot cards.
- Section titles prefixed with a prompt, e.g. `~/projects $`.

**Animation catalogue**

| Animation | Where | Technique | Budget |
| --- | --- | --- | --- |
| Boot sequence | Page load | JS typed lines, CSS fade-out | ≤ 1.5 s, once per session |
| Network particles | Hero background | `<canvas>`, \~60 nodes, connecting lines, reacts to cursor | Paused off-screen; fewer nodes on mobile |
| Typing roles | Hero subtitle | JS typewriter loop | — |
| Glitch | Name on hover | CSS `clip-path` + pseudo-elements | 300 ms |
| Scroll reveal | All sections | `IntersectionObserver` + CSS transitions | Fade-up 600 ms, staggered |
| Counters | About stats | JS count-up when visible | 1.2 s |
| 3D tilt + glow | Project cards | JS mouse position → CSS transform | Disabled on touch |
| Timeline draw | Journey | Scroll-linked line height | — |
| Magnetic buttons | CTAs | JS transform on hover | — |
| Modal open | Project details | Scale + fade | 250 ms |

**Motion rules:** animate only `transform` and `opacity`. Respect `prefers-reduced-motion` by turning off the particles, tilt, glitch and boot screen, and showing content immediately.

## 7. Technical requirements

The site uses plain HTML5, CSS3 and vanilla JavaScript (ES6 modules), with no framework and no build step, so Vercel serves the files as they are.

**File structure**

```
portfolio/
├── index.html
├── 404.html
├── vercel.json
├── robots.txt
├── sitemap.xml
├── README.md
├── assets/
│   ├── img/        (profile-480.webp, profile-960.webp, og-image.jpg, projects/)
│   ├── icons/      (favicon.svg, apple-touch-icon.png, SVG tech icons)
│   └── cv/         (Song-Martin-CV.pdf)
├── css/
│   ├── variables.css   (color, type and spacing tokens)
│   ├── base.css        (reset, typography, layout utilities)
│   ├── components.css  (navbar, cards, buttons, modal, timeline, forms)
│   ├── animations.css  (keyframes, reveal classes, reduced-motion overrides)
│   └── responsive.css  (breakpoints)
└── js/
    ├── main.js         (bootstraps the modules)
    ├── data.js         (projects, skills, labs, timeline — single source of content)
    ├── render.js       (builds cards, skills and timeline from data.js)
    ├── boot.js         (boot screen)
    ├── particles.js    (hero canvas)
    ├── typing.js       (typewriter)
    ├── reveal.js       (IntersectionObserver, counters, timeline draw)
    ├── projects.js     (filters, modal, tilt)
    └── contact.js      (form submit, copy email, toast)
```

**Content model:** each project in `data.js` holds `id, title, pitch, problem, role, team, stack[], features[], category[], status, featured, repo, demo, images[]`. Adding a project = adding one object.

**Responsive breakpoints:** 360, 768, 1024, 1440 px. Mobile-first CSS.

**Browser support:** last two versions of Chrome, Edge, Firefox and Safari, plus Chrome on Android (main traffic in Cameroon).

**Performance targets**

| Metric | Target |
| --- | --- |
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 90 each |
| Largest Contentful Paint (4G) | < 2.5 s |
| Total page weight (first load) | < 1.5 MB |
| JavaScript total | < 60 KB uncompressed |
| Cumulative Layout Shift | < 0.1 |

Techniques: WebP images with `srcset` and `loading="lazy"` (except the hero), `defer` on scripts, preconnect to Google Fonts, explicit image width/height, canvas paused when off-screen.

**Accessibility:** semantic landmarks, one H1, logical heading order, alt text on every image, visible focus states, keyboard-operable menu, filters and modal (Esc closes, focus trapped), WCAG AA contrast, skip-to-content link.

**SEO and sharing:** unique `<title>` and meta description, Open Graph and Twitter card tags with the og-image, JSON-LD `Person` schema (name, jobTitle, alumniOf, sameAs links), canonical URL, `sitemap.xml`, `robots.txt`, SVG favicon.

**Security headers** (in `vercel.json`): Content-Security-Policy limited to self, Google Fonts and the form service; X-Content-Type-Options; Referrer-Policy; Permissions-Policy. All external links use `rel="noopener noreferrer"`.

## 8. Git, GitHub and Vercel workflow

The code lives in a public GitHub repository, and Vercel redeploys automatically on every push to `main`, with preview URLs for every other branch.

**Repository**

- Name: `portfolio` under the GitHub account (Layne237, to confirm).
- Public, with a README (screenshot, live link, stack, how to run locally) and an MIT license.
- Branches: `main` (production, always deployable) and `dev` (work in progress). Short feature branches if needed, e.g. `feat/projects-modal`.
- Commit style: Conventional Commits — `feat:`, `fix:`, `style:`, `docs:`, `perf:`, `chore:`.
- `.gitignore`: `.DS_Store`, `Thumbs.db`, `.vscode/`, `.vercel/`, `node_modules/`.

**First push (from VS Code terminal on Ubuntu or Windows)**

```bash
git init
git add .
git commit -m "feat: initial portfolio structure"
git branch -M main
git remote add origin https://github.com/Layne237/portfolio.git
git push -u origin main
```

Authentication uses a GitHub Personal Access Token or the GitHub CLI (`gh auth login`), never the account password.

**Vercel deployment**

1. Sign in to Vercel with the GitHub account (free Hobby plan).
2. Add New → Project → import `portfolio`.
3. Framework preset: Other. Build command: none. Output directory: `./` (root).
4. Deploy → site live at `https://<project-name>.vercel.app`.
5. Settings → Domains: pick a clean subdomain such as `songmartin.vercel.app` (if available).
6. Optional later: custom domain (e.g. `songmartin.dev`, about 10–15 USD/year) pointed to Vercel.
7. Enable Vercel Web Analytics (free tier) to see visits.

**`vercel.json` will set:** clean URLs, trailing-slash policy, the 404 page, long cache headers for `/assets/*`, and the security headers from section 7.

**Release routine:** work on `dev` → check the preview URL on phone and desktop → merge into `main` → production updates in under a minute.

## 9. Step-by-step roadmap

The build runs in eight steps; each step ends with a concrete deliverable that is checked before moving on.

1. **Validate this cahier des charges.** Answer the open decisions in section 10. Deliverable: approved spec.
2. **Content and assets.** Final bio, project texts, GitHub and live links, screenshots, CV PDF, processed photo (cut-out, WebP sizes, OG image, favicon). Deliverable: `data.js` content + `assets/` folder.
3. **Skeleton and design system.** `index.html` with all sections, `variables.css`, `base.css`, navbar and footer. Deliverable: static page with real content, no animations yet.
4. **Sections build.** Hero, About, Skills, Projects (cards, filters, modal), Labs, Journey timeline, Contact form. Deliverable: fully working page on desktop.
5. **Animations.** Boot screen, particles, typing, scroll reveal, counters, tilt, glitch, timeline draw, reduced-motion fallbacks. Deliverable: "tech mood" complete.
6. **Quality pass.** Responsive at 360/768/1024/1440 px, keyboard and screen-reader checks, Lighthouse ≥ 90, link check, spelling. Deliverable: QA checklist passed.
7. **Git and Vercel.** Repository, README, first push, Vercel import, subdomain, analytics, `vercel.json` headers. Deliverable: live URL.
8. **Launch and upkeep.** Add the link to GitHub profile, LinkedIn, CV and email signature; post a short LinkedIn launch note; update `data.js` after each new project (e.g. Reddit hackathon result, TNET TRACK defence result). Deliverable: portfolio in public use.

## 10. Acceptance criteria and open decisions

The portfolio is accepted when every criterion below passes and the open decisions are answered.

**Acceptance criteria**

- [ ] Live on a `vercel.app` URL over HTTPS, auto-deployed from GitHub `main`.
- [ ] All 9 sections present with real content; no placeholder text or dead links.
- [ ] At least 8 featured projects, each with role, stack, status and at least one link or a "private" label.
- [ ] Contact form delivers a test message; copy-email button works.
- [ ] Lighthouse ≥ 90 in all four categories on mobile.
- [ ] Correct layout at 360, 768, 1024 and 1440 px.
- [ ] Fully usable by keyboard; animations off when reduced motion is requested.
- [ ] Link preview (Open Graph) shows photo, name and title on WhatsApp and LinkedIn.
- [ ] No client named without permission; no skill claimed without a matching project.

**Open decisions (please answer before step 2)**

1. Display name: "Song Martin Ariel Eudes" or the short "Song Martin"?
2. Public email: martinsong564@gmail.com (proposed), with laynemartin564@gmail.com receiving form messages — OK?
3. GitHub username: is it Layne237?
4. LinkedIn URL — answered (section 3).
5. CV — Europass PDF supplied; a public, updated version is still needed (section 3).
6. Photo: keep the thumbs-up pose, or crop to head and shoulders? A new photo is optional.
7. Light theme toggle in v1, or dark only?
8. Repository URLs and screenshots for TNET TRACK, CampusPulse, FIN-BANK-PRO and the grid projects.
9. Cloud IDPS: 3 or 5 team members?
10. FIN-BANK-PRO: your exact role and completion status?
11. Results to display: TNET TRACK defence, NASA Space Apps, MINTOUL JMT2026, CITS26?
12. Preferred Vercel subdomain (e.g. `songmartin.vercel.app`) and whether a custom domain is planned.
