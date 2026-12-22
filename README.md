# VERIQON TECHNOLOGIES — Official Website
> **Engineering Trust Through Intelligence.**

Corporate website for **VERIQON TECHNOLOGIES**, a multi-product technology company, and its products **VERIQON ONE** and **FitDecoded**. Built with **Astro 5**, **TypeScript** and static site generation, hosted on **Render**.

---

## Brand Architecture

- **Parent company:** VERIQON TECHNOLOGIES — *Engineering Trust Through Intelligence.*
- **VERIQON ONE** (formerly Valtrix) — Enterprise Quality Engineering Platform. `/products/veriqon-one`
- **FitDecoded** — AI-powered fitness & wellness app, Android first. `/products/fitdecoded`

Editable settings (domain, contact email, product names, Google Play URL) live in `src/data/site.ts`.
VERIQON ONE studio, architecture, solution and security copy lives in `src/data/valtrix.ts`.

### Before launch — placeholders to confirm
- `CONTACT_EMAIL` in `src/data/site.ts` (currently `contact@veriqontechnologies.in`).
- `FITDECODED_PLAY_STORE_URL` in `src/data/site.ts` (`null` shows "Coming soon").
- FitDecoded feature list, screenshots and dedicated privacy notice (`/privacy#fitdecoded`).
- Canonical domain: `site` in `astro.config.mjs` defaults to `https://veriqontechnologies.in`; set the `SITE_URL` env var to override.

---

## Core Visual Palette

The visual system is engineered around a premium, light-first enterprise design with deep navy headers:

- **Brand Navy:** `#061B36`
- **Deep Navy:** `#0A2547`
- **Royal Blue:** `#0877E8` (Primary brand color)
- **Electric Blue:** `#0866D9` (Buttons & emphasis)
- **Cyan:** `#08C5E8` (Highlights & accents)
- **Silver / Light Silver:** `#C7D0DA` / `#E8EEF5` (Metallic accents & borders)
- **Ice Blue:** `#F1F7FD` (Section tints & badge fills)

---

## Pages

| Route | Purpose |
|---|---|
| `/` | Corporate homepage |
| `/products` | Product portfolio |
| `/products/veriqon-one` | VERIQON ONE product page |
| `/products/fitdecoded` | FitDecoded product page |
| `/about`, `/contact` | Company pages |
| `/privacy`, `/terms`, `/cookies` | Legal |
| `/platform`, `/ai-studios`, `/studios/*`, `/solutions`, `/industries`, `/enterprise`, `/security`, `/pricing`, `/resources`, `/features`, `/request-demo` | VERIQON ONE detail pages |
| `/valtrix`, `/products/valtrix`, `/veriqon-one`, `/fitdecoded`, `/studios/ai-end-to-end` | Redirects |

The contact and demo forms have no backend: they validate input and open the visitor's email app with the message pre-filled (see `src/components/ContactForm.astro`).

---

## Technology Stack

- **Framework:** [Astro 5](https://astro.build/) (`astro@^5.18.2`)
- **Language:** TypeScript (`strictNullChecks` enabled)
- **Styling:** Custom CSS design system, CSS clamp responsive typography, zero UI framework overhead.
- **Search Engine Optimization:** Built-in XML sitemap (`@astrojs/sitemap`), canonical links, Open Graph cards, Twitter cards, and JSON-LD structured data (`Organization`, `WebSite`, `SoftwareApplication`, `MobileApplication`, `BreadcrumbList`).
- **Hosting:** Render Static Site (via `render.yaml` or direct Git repository linking).

---

## Local Development & Setup

### Prerequisites

- **Node.js:** `>= 20.0.0` (Node 22 LTS recommended)
- **npm:** `>= 10.0.0`

### Installation

```bash
# Clone the repository
git clone https://github.com/mrudulraval74/ValtrixAI-Marketing.git
cd ValtrixAI-Marketing

# Install dependencies
npm install
```

### Local Development Server

```bash
npm run dev
```

Visit `http://localhost:4321` in your browser.

### Type Checking & Production Build

```bash
# Verify TypeScript and Astro types
npm run check

# Generate production static build into dist/
npm run build
```

---

## Deployment Configuration (Render)

The site is configured for zero-configuration static deployment on Render:

| Setting | Value |
|---|---|
| **Service Type** | Static Site |
| **Branch** | `main` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |
| **Auto-Deploy** | Yes (on commit) |

---

&copy; 2026 VERIQON TECHNOLOGIES. All rights reserved. VERIQON ONE and FitDecoded are products of VERIQON TECHNOLOGIES.
