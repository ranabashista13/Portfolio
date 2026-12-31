# Bashista Rana portfolio

A landing page for Bashista Rana, a Bachelor of Information Technology student at Texas College of Management & IT, built with **React (Vite)** and **Node.js (Express)**. The site presents one person to one audience (IT teams and creative technology teams) and drives every primary action toward a single contact form.

> **Sample content notice:** The name, email and college come from the site owner. The Kathmandu location, availability answers, project clients, quotes, metrics, case studies and experience notes are sample content created for this demo. They are not verified facts and should be replaced with real details before publishing.

## Stack

| Layer | Choice |
| --- | --- |
| Front end | React 19, React Router 7, Vite 8 |
| API | Node.js 20.19 or newer, Express 5 |
| Fonts | Geist and Geist Mono, bundled locally through Fontsource |
| Icons | Phosphor Icons |
| Mail (optional) | Resend HTTP API |
| Storage | Append to a local JSON file (`server/data/messages.json`) |

## Run it locally

You need Node.js 20.19 or newer and npm.

```bash
npm install
npm run dev
```

- Site: http://localhost:5173
- API: http://localhost:4000
- Vite proxies `/api` requests from 5173 to the Express server on 4000.

### Production build

```bash
npm run build
npm start
```

The site and API are then served together from http://localhost:4000. Express serves the built files in `dist/`, returns the React app for page routes such as `/privacy` and `/terms`, and lets React Router render the branded 404 for unknown routes.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Runs the API and Vite dev server together |
| `npm run dev:api` | Runs only the Express API on port 4000 with file watching |
| `npm run dev:web` | Runs only the Vite dev server on port 5173 |
| `npm run build` | Builds the production front end into `dist/` |
| `npm start` | Serves `dist/` and the API from Express |
| `npm run preview` | Serves the Vite build without the API |

## Environment variables

Every value is optional. Copy `.env.example` to `.env` and fill in what you need. The server loads `.env` through Node's built in env file support.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | Port for Express |
| `RESEND_API_KEY` | none | Resend API key for email delivery |
| `CONTACT_TO_EMAIL` | none | Inbox that receives new messages |
| `CONTACT_FROM_EMAIL` | `Portfolio message <onboarding@resend.dev>` | Verified sender for Resend |
| `DATA_DIR` | `server/data` | Folder where `messages.json` is stored |

If the Resend values are not set, the form still works and every message is saved to JSON. When email delivery is configured, a message is saved first and then sent to Resend. A mail provider failure is logged and does not lose the saved message.

## Contact API

### `GET /api/health`

Returns `{ "ok": true, "service": "portfolio-contact-api", "time": "..." }`.

### `POST /api/contact`

Accepts JSON:

```json
{
  "name": "Jordan Lee",
  "email": "jordan@example.com",
  "company": "Kestrel Software",
  "message": "We are hiring a junior developer for our support team and would like to see your CampusLoop project.",
  "website": ""
}
```

- `name`: 2 to 80 characters.
- `email`: valid address, up to 254 characters.
- `company`: optional, up to 80 characters.
- `message`: 20 to 3000 characters.
- `website`: honeypot field. It is hidden from people; when filled, the request returns `200` and is discarded.

Responses:

| Status | Meaning |
| --- | --- |
| `201` | `{ "ok": true, "emailQueued": true \| false }` The message is saved, and email delivery was accepted if configured |
| `400` | Validation failed. The body includes `errors` keyed by field name |
| `413` | Body is too large. The JSON limit is 16 KB |
| `429` | More than 5 messages from the same IP address within 15 minutes |
| `500` | The message could not be saved |

Messages are appended to `server/data/messages.json` (or `$DATA_DIR/messages.json`). That folder and file are gitignored. The rate limiter is held in memory and resets when the server restarts, so use a shared store in production if you run more than one process. `trust proxy` is enabled for one proxy hop, which suits a typical single reverse proxy deployment.

Quick check from a terminal:

```bash
curl -s http://localhost:4000/api/health
```

## Project structure

```text
.
├── index.html                  Document head, SEO and social meta, JSON-LD
├── public/
│   ├── favicon.svg             Branded B monogram
│   ├── og-image.png            1200 x 630 social share image
│   ├── robots.txt
│   └── sitemap.xml
├── server/
│   ├── index.js                Express API, validation, storage, static hosting
│   └── data/                   Saved messages at runtime (gitignored)
├── src/
│   ├── main.jsx                React entry, fonts, global styles, router
│   ├── App.jsx                 Routes and scroll management
│   ├── data/content.js         All page copy, projects, experience, FAQs, toolkit, social links
│   ├── hooks/
│   │   ├── usePageMeta.js      Per route title, description, canonical, robots
│   │   └── useTheme.js         Light and dark theme state, storage and system preference
│   ├── pages/
│   │   ├── Home.jsx            Landing page sections and modal state
│   │   ├── Privacy.jsx
│   │   ├── Terms.jsx
│   │   └── NotFound.jsx        Branded 404
│   ├── components/
│   │   ├── Nav.jsx             Floating pill nav and full height mobile menu
│   │   ├── ThemeToggle.jsx     Round button that switches light and dark themes
│   │   ├── HeroMock.jsx        Student workspace illustration
│   │   ├── WorkShot.jsx        Four code drawn project illustrations
│   │   ├── CaseStudyModal.jsx  Accessible case study dialog
│   │   ├── Reveal.jsx          IntersectionObserver scroll reveal
│   │   ├── ContactForm.jsx     Validation, sending, error and success states
│   │   ├── EmptyState.jsx      Composed fallback when a content list is empty
│   │   ├── Footer.jsx
│   │   ├── PageShell.jsx       Layout for legal pages and the 404
│   │   ├── SectionLink.jsx     Home anchors that also work from other routes
│   │   └── Portrait.jsx        Flat illustrated portrait
│   └── styles/
│       ├── tokens.css          Tokens, named type styles, buttons, reveals
│       ├── sections.css        Nav, hero, workspace mock, foundations, problem, process
│       ├── extras.css          Work, shots, experience, about, FAQ, empty state
│       ├── contact.css         Contact card, form, footer, modal
│       └── pages.css           Legal pages and 404
├── .env.example
├── vite.config.js
└── package.json
```

## Editing content

- **Copy:** edit `src/data/content.js`. The FAQ, projects, process, foundations, toolkit and experience sections all read from this file. Experience cards cover robotics, video editing and graphic design.
- **Social links:** the footer icons read from `socialLinks` in `src/data/content.js`. Replace the profile URLs with real handles; the Gmail icon uses the contact email.
- **FAQ structured data:** `index.html` contains a `FAQPage` JSON-LD block. When you change a question or answer in `content.js`, update the matching entry in `index.html` so search engines see the same text as visitors. The block also carries `Person` and `WebSite` data.
- **Page metadata:** the home page defaults live in `index.html` and in `HOME_META` inside `src/hooks/usePageMeta.js`. The legal pages and the 404 define their own titles in their page components. Keep the two home page copies in sync.
- **Domain:** canonical URLs, Open Graph URLs, JSON-LD, `public/robots.txt`, and `public/sitemap.xml` use `https://bashistarana.dev/` as a placeholder domain. Replace it with your real domain before launch.
- **Social image:** `public/og-image.png` is a static 1200 x 630 PNG. Regenerate it if the hero headline, experience areas or offer changes.
- **Project and experience facts:** all project case studies, quotes, metrics and experience notes are sample content. Replace them with verified details before sharing the site as a real portfolio. Availability and location notes in the FAQ should also be confirmed.
- **Lists that become empty:** the work and FAQ grids render a composed `EmptyState` when their data list has no items, so the page never shows a blank panel.

## Design system

The interface follows one visual system defined in `src/styles/tokens.css`:

- **Palette:** dark is the base theme, built from flat `#000000`, `#181818`, `#1F1F1F`, `#272727`, and `#313131` surfaces. Text is white or grey, with periwinkle `#A8B3FF` for accents, icons, and data marks. The light theme swaps in warm neutral `#F7F7F5`, `#FFFFFF`, `#F0F0EE`, `#E5E5E2`, and `#D6D6D2` surfaces with near black text and a deeper periwinkle `#3F4BBD`. Both themes are defined in `src/styles/tokens.css`. The only gradient is the left to right text fill on the hero heading; it has its own light and dark steps.
- **Theme:** the round toggle in the nav and on the legal pages switches between dark and light. A saved choice lives in `localStorage` under `bashista-theme`; on a first visit the system colour scheme decides, and an inline script in `index.html` applies it before first paint. The toggle label and the browser `theme-color` update with the active theme.
- **Type:** Geist only, with Geist Mono reserved for numbers and data. Named styles cover every text element: `heading-1` to `heading-6`, `title-1` to `title-5`, `body-1` to `body-6`, `button-lg` to `button-xsm`, and `caption-1` to `caption-5`. There are no italics and no weights above semibold.
- **Spacing and radii:** spacing comes from the 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 pixel table. Radii use Tailwind's scale. Cards and panels use full borders.
- **Motion:** the base curve is `cubic-bezier(0.22, 1, 0.36, 1)`. Hover and color shifts take 300 ms, layout and modal movement take 500 ms, and scroll reveals take 700 ms. Only transform and opacity are animated for movement. `prefers-reduced-motion` removes movement.
- **Navigation:** a centered translucent pill with backdrop blur on desktop, and a full height blurred panel on mobile with staggered links (60 ms steps, capped at 400 ms) and an animated two line toggle.
- **Footer:** the brand block holds the tagline and a row of round social links for LinkedIn, TikTok, Instagram, Facebook and email. They use Phosphor icons and the same 40 px round button pattern as the theme toggle.
- **Experience:** three equal cards for robotics, video editing and graphic design use Phosphor icons, flat surfaces, full borders and wrapping tool tags. They stack to one column below 860 px.
- **States:** buttons and links have hover, active, and visible focus styles. The contact form has inline validation errors, a network error alert, a skeleton overlay shaped like the form while sending, and a calm success panel. The dialog and mobile menu trap focus, lock page scrolling, and return focus when closed.

## SEO, accessibility, and content notes

- Each route gets its own `<title>`, meta description, canonical URL, and Open Graph and Twitter values. The 404 sends `noindex, follow`.
- The home page includes `Person`, `WebSite`, and `FAQPage` structured data. The person is described as a Bachelor of Information Technology student at Texas College of Management & IT in Kathmandu.
- The skip link, landmarks (`nav`, `main`, `section`, `article`, `aside`, `footer`), heading order, focus management, and polite or assertive live regions are in place.
- The site sets no cookies and loads no analytics or third party fonts. See the Privacy policy page for the sample wording that describes this.
- Copy avoids hyphens, exclamation marks, and the filler phrases listed in the design brief. Numbers and proper names are readable by screen readers through the visible text and ARIA labels.
- The page has been checked at 1440 px and 390 px widths with no horizontal overflow, and all four code drawn project shots and the three experience cards fit at 390 px.

## Deploying

1. Set `PORT` if your host requires it and add the Resend values if you want email delivery.
2. Run `npm run build`.
3. Run `npm start` with `NODE_ENV=production` if your platform expects it. Express serves `dist/` and the API from one process.
4. Put a reverse proxy or hosting platform in front for HTTPS. The included security headers deny framing, disable MIME sniffing, and restrict browser permissions.
