# Bondman — Financial Services Website

A responsive marketing website for Bondman, built with React, Vite and React Router.

- **Pages:** Home (`/`), Services (`/services`), one page per service (`/services/:serviceId`, e.g. `/services/mutual-funds`), About Us (`/about`), Contact (`/contact`), 404.
- **No backend:** client logins link out to NJ's own websites; the contact form posts to an optional form service or falls back to the visitor's email app.

## Requirements

- Node.js 20.19+ (or 22.12+) and npm.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Production build

```bash
npm run build      # outputs static files to dist/
npm run preview    # serves dist/ locally at http://localhost:4173
```

## Project structure

```
public/
  favicon.png        Logo mark used as the favicon
  .htaccess          SPA fallback for Apache hosting (copied into dist/)
  _redirects         SPA fallback for Netlify (copied into dist/)
  robots.txt
src/
  assets/images/     Bondman logo (720×140) and founder photo
  config/site.js     ← All content, contact details and external URLs
  components/        Header, Footer, Hero, HeroVisual, GoalCard, ServiceCard,
                     ProcessSteps, CTA, SectionHeading, Logo, Layout, ScrollManager
  hooks/usePageMeta.js   Per-page <title> and meta description
  pages/             Home, Services, ServiceDetail, About, Contact, NotFound
  services/enquiry.js    Contact-form integration point
  styles/            base.css (tokens), components.css, pages.css
vercel.json          SPA fallback for Vercel
```

## Editing content

Text, contact details and links live in [`src/config/site.js`](src/config/site.js): goals, services (including each service page's "who it may suit", considerations and FAQs), the process steps, values, the founder, the NJ login URLs and the risk disclaimer. Components read from this file, so most content changes need no component edits.

Brand colours and spacing are CSS variables at the top of [`src/styles/base.css`](src/styles/base.css).

## Contact form integration

The form validates all fields (Name, Email, Mobile Number, City, Message) in the browser. Submission works in one of two ways:

1. **With a form service (recommended).** Copy `.env.example` to `.env` and set:

   ```
   VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```

   Any endpoint that accepts a JSON `POST` and returns a 2xx status works (Formspree, Getform, Basin or your own API). Rebuild after you change `.env`. The success message appears only after the endpoint confirms receipt. The request logic is in [`src/services/enquiry.js`](src/services/enquiry.js).

2. **Without an endpoint (the default).** Submitting opens the visitor's email app with a pre-filled message to `bondman@bondman.in`. The site does not say the enquiry was sent; it asks the visitor to press send in their email app.

## Deployment

The site is a single-page application, so the server must return `index.html` for any unknown path. Without this, refreshing `/services` gives a 404. Fallback rules are already included for common hosts:

| Host | What to do |
| --- | --- |
| **Apache / cPanel / Laragon** | Upload the contents of `dist/` to the web root. `dist/.htaccess` handles the fallback (needs `mod_rewrite`). |
| **Netlify** | Build command `npm run build`, publish directory `dist`. `_redirects` handles the fallback. |
| **Vercel** | Import the repo and pick the Vite preset. `vercel.json` handles the fallback. |
| **Nginx** | Add `try_files $uri $uri/ /index.html;` to the `location /` block. |
| **Cloudflare Pages** | Build command `npm run build`, output `dist`. SPA fallback is automatic when no `404.html` exists. |

**Base path:** the site is configured to run from the `/demo/` sub-folder (e.g. `https://example.com/demo/`). Upload the contents of `dist/` into a `demo/` folder on the server. To change the path, update `base` in `vite.config.js`, then `RewriteBase` and the final rule in `public/.htaccess`, plus `public/_redirects` and `vercel.json`. The router reads the base path automatically. To serve from the domain root instead, set every one of these back to `/`.

## Accessibility and quality notes

- Semantic landmarks, a skip link, and visible `:focus-visible` outlines on all controls.
- The Client Login dropdown and the mobile menu are keyboard-operable (Escape closes them; ArrowDown opens the dropdown) and expose `aria-expanded`.
- Images have explicit dimensions to prevent layout shift. The hero illustration is an inline SVG.
- Smooth scrolling for in-page anchors respects `prefers-reduced-motion`.

## Content policy

The site contains no testimonials, return figures, performance charts, client counts, AUM, awards or regulatory registration numbers. Before adding any of these, get them verified and keep them compliant with AMFI/SEBI communication guidelines.
