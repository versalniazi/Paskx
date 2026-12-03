# PASKX LIMITED — Agency Website

The website for **PASKX LIMITED**, a UK digital agency covering digital marketing, SEO and website development.

It uses **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4** and **Lucide icons**. Every content page is pre-rendered as static HTML. The forms post to serverless API routes that send messages through Resend (email) and/or a webhook.

---

## Contents

- [Features](#features)
- [Pages](#pages)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Forms and newsletter setup](#forms-and-newsletter-setup)
- [Editing content](#editing-content)
- [Build, test and quality checks](#build-test-and-quality-checks)
- [Deploying to Vercel](#deploying-to-vercel)
- [Before go-live checklist](#before-go-live-checklist)

---

## Features

- 14 routes: 13 required pages plus a dedicated **Get a Free Quote** page, and a custom **404**
- **15 service packages** in GBP. Each one lists deliverables, turnaround and limitations, and is marked as monthly or one-time. Each category has a comparison table, plus a list of exclusions and a custom-quote option
- Every package has a **Get Started** button that opens the quote form with that package already selected (`/get-a-quote?package=seo-growth`)
- **Forms that actually send.** Contact, quote and per-service enquiry forms share validation between browser and server, and include a honeypot and a rate limit. If delivery isn't configured or fails, the visitor sees an honest error and a pre-filled email link. A success message only appears when the message was really delivered
- **Newsletter** signup with a choice of Mailchimp (double opt-in) or a generic webhook
- **WhatsApp** floating button and links, set by one environment variable (hidden when that variable is empty)
- **Cookie consent** that follows PECR/UK GDPR: accept, reject or choose per category. Google Analytics only loads after consent, and visitors can reopen the settings from the footer
- **SEO:**
  - a unique title, description and canonical URL on every page
  - Open Graph and Twitter tags, with a generated OG image
  - one H1 per page and a proper heading hierarchy
  - `sitemap.xml` and `robots.txt`
  - JSON-LD: Organization (ProfessionalService), WebSite, Service with an OfferCatalog of package prices, FAQPage and BreadcrumbList
- **Accessibility:**
  - skip link and keyboard-operable menus (Escape closes them)
  - ARIA on the accordion, dropdown and mobile menu
  - labelled form fields with linked error messages
  - visible focus styles, and reduced-motion support
- Responsive from 360px up to wide desktop. A mobile hamburger menu with a services accordion, and subtle scroll-reveal animations that degrade gracefully

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/services` | Our Services |
| `/services/digital-marketing` | Digital Marketing |
| `/services/seo` | SEO Services |
| `/services/website-development` | Website Development |
| `/packages` | Packages & Pricing |
| `/portfolio` | Portfolio / Our Work (clearly labelled sample concepts) |
| `/contact` | Contact Us |
| `/get-a-quote` | Quote request form |
| `/faq` | Frequently Asked Questions |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |
| `/cookie-policy` | Cookie Policy |
| any unknown URL | Custom 404 |

These redirects are set up in `next.config.ts`: `/pricing` → `/packages`, `/quote` → `/get-a-quote`, `/seo` → `/services/seo`.

## Project structure

```
src/
  app/                    Routes (App Router)
    api/enquiry/          POST endpoint for contact / quote / service forms
    api/newsletter/       POST endpoint for newsletter signups
    services/[slug]/      The three service-category pages (statically generated)
    sitemap.ts robots.ts  SEO files
    opengraph-image.tsx   Generated social sharing image
    icon.svg              Favicon
    not-found.tsx         Custom 404
  components/
    layout/               Header, Footer, CookieConsent, Analytics, WhatsAppButton, RevealProvider
    sections/             Page sections (PageHero, PackageCard, PackageComparison, FAQAccordion…)
    forms/                EnquiryForm, NewsletterForm
    ui/                   Button, Logo, SectionHeading, Breadcrumbs, JsonLd, Icons
  data/                   ALL editable content: packages, services, FAQs, portfolio, testimonials
  lib/                    Site config, metadata/schema helpers, form validation, delivery, consent
scripts/check-links.mjs   Crawls the running site and checks every internal link and #anchor
```

## Getting started

Requirements: **Node.js 20.9 or later** (22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local     # then fill in the values you need
npm run dev                    # http://localhost:3000
```

## Environment variables

Every variable is described in [`.env.example`](./.env.example).

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes, in production** | The live domain, e.g. `https://www.yourdomain.co.uk`. Used in canonical URLs, the sitemap and Open Graph tags. **The default (`https://www.paskx.co.uk`) is a placeholder. Set your real domain.** |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | International format, digits only (e.g. `447123456789`). When empty, the WhatsApp buttons are hidden |
| `NEXT_PUBLIC_PHONE_NUMBER` | No | Shown on the contact pages when set |
| `NEXT_PUBLIC_COMPANY_NUMBER`, `NEXT_PUBLIC_REGISTERED_OFFICE` | Recommended | Companies House details, shown in the footer and on the legal pages |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 ID. Loads only after the visitor consents |
| `RESEND_API_KEY`, `FORM_FROM_EMAIL`, `FORM_TO_EMAIL` | One delivery method is needed | Email delivery for the forms through Resend |
| `FORM_WEBHOOK_URL` | One delivery method is needed | Sends form submissions as JSON to Zapier, Make, n8n, Google Apps Script, etc. |
| `NEWSLETTER_PROVIDER` + `MAILCHIMP_*` or `NEWSLETTER_WEBHOOK_URL` | No | Newsletter integration |

> ⚠️ `NEXT_PUBLIC_*` values are built into the site when it is compiled. **After you change one, redeploy (or rebuild)** for the change to appear.

## Forms and newsletter setup

### Option A — email through Resend (recommended)

1. Create a free account at [resend.com](https://resend.com).
2. Add and verify a domain you own (Resend → Domains). This means adding the DNS records it gives you.
3. Create an API key.
4. Set these variables:
   ```
   RESEND_API_KEY=re_xxxxxxxx
   FORM_FROM_EMAIL=PASKX Website <website@yourdomain.co.uk>
   FORM_TO_EMAIL=Paskxtechlimited@gmail.com
   ```
   Submissions arrive as tidy HTML emails. Reply-To is set to the visitor's address, so you can just press reply.

### Option B — webhook (no code)

Set `FORM_WEBHOOK_URL` to any URL that accepts a JSON `POST`, such as a Zapier "Catch Hook", a Make webhook or a Google Apps Script web app that writes to a Google Sheet. The payload contains `type, name, email, phone, company, website, service, package, budget, timeline, message, consent, source, submittedAt`.

You can configure both options at once. A submission counts as successful when at least one of them accepts it.

### What visitors see if nothing is configured

The API returns `503`. The form shows: *"Online forms are not yet connected. Please email us…"*, followed by a button that opens the visitor's email app with their message already filled in. **The site never shows a fake success message.**

### Newsletter

- **Mailchimp:** set `NEWSLETTER_PROVIDER=mailchimp`, `MAILCHIMP_API_KEY` (the part after the dash, e.g. `us21`, is used as the server prefix) and `MAILCHIMP_AUDIENCE_ID`. Subscribers are added as `pending`, so Mailchimp sends its double opt-in confirmation email.
- **Webhook:** set `NEWSLETTER_PROVIDER=webhook` and `NEWSLETTER_WEBHOOK_URL`.
- If neither is set, the form shows "Newsletter sign-up is not available yet."

### Spam protection

Every form has a hidden honeypot field plus a per-IP rate limit (5 submissions per 10 minutes). The rate limit is kept in memory on each serverless instance, so it slows spammers down but isn't absolute. For stricter protection, turn on [Vercel Firewall](https://vercel.com/docs/vercel-firewall) rate-limiting rules or add Cloudflare Turnstile.

## Editing content

You can change all content without touching any layout code:

| What | Where |
| --- | --- |
| Company details, email, hours | `src/lib/site.ts` |
| Packages, prices, deliverables, exclusions | `src/data/packages.ts` |
| Comparison table rows | `src/components/sections/PackageComparison.tsx` |
| Service pages (copy, sub-services, FAQs, process) | `src/data/services.ts` |
| FAQ page | `src/data/faqs.ts` |
| Portfolio | `src/data/portfolio.ts` — add real client work with `type: "case-study"` (with the client's permission) |
| Testimonials | `src/data/testimonials.ts` — **real reviews only**. While this list is empty, clearly labelled placeholder slots are shown |
| Navigation | `src/lib/navigation.ts` |
| Legal pages | `src/app/privacy-policy`, `terms-and-conditions`, `cookie-policy` (update `LEGAL_LAST_UPDATED` in `src/components/sections/LegalPage.tsx`) |
| Sitemap entries | `src/lib/routes.ts` |
| Colours and fonts | `src/app/globals.css` (`@theme` block) and `src/app/layout.tsx` |

## Build, test and quality checks

```bash
npm run typecheck        # TypeScript, no emit
npm run lint             # ESLint (next/core-web-vitals + TypeScript rules)
npm run build            # Production build
npm start                # Serve the production build on http://localhost:3000

# With the production server running, in a second terminal:
npm run check:links      # Crawls every page and checks all internal links and #anchors
# (set BASE_URL=http://localhost:PORT if you use a different port)
```

To test the forms locally without email, point `FORM_WEBHOOK_URL` at a temporary request-bin service (e.g. webhook.site), or at your own Zapier or Make hook. Then submit the contact form and confirm the payload arrives.

## Deploying to Vercel

1. Push this repository to GitHub.
2. At [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js automatically, so leave the default build settings as they are (`npm run build`, output handled by Next.js).
3. Under **Settings → Environment Variables**, add the variables from `.env.example`. At a minimum set `NEXT_PUBLIC_SITE_URL` and one form delivery method. Add them for the **Production** (and, if you want, **Preview**) environments.
4. Click **Deploy**.
5. Under **Settings → Domains**, add your domain and follow the DNS instructions. Make the `www` or apex version your primary domain, and make sure it matches `NEXT_PUBLIC_SITE_URL` exactly.
6. Redeploy after any change to a `NEXT_PUBLIC_*` variable.
7. After launch:
   - submit `https://yourdomain/sitemap.xml` in [Google Search Console](https://search.google.com/search-console)
   - test a form submission end to end
   - check the social preview with a sharing debugger

Using the CLI instead: `npm i -g vercel && vercel` (preview) and `vercel --prod` (production).

## Before go-live checklist

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Configure form delivery (Resend and/or webhook) and send a test enquiry
- [ ] Add `NEXT_PUBLIC_WHATSAPP_NUMBER` if you want WhatsApp contact
- [ ] Add Companies House details (`NEXT_PUBLIC_COMPANY_NUMBER`, `NEXT_PUBLIC_REGISTERED_OFFICE`). UK companies must show these on their website. Check the "Registered in England & Wales" wording in `Footer.tsx` matches your registration
- [ ] Have the Privacy Policy, Terms and Cookie Policy reviewed by a qualified adviser. They are a solid starting template, not legal advice
- [ ] Confirm the VAT position and update the pricing notes if needed
- [ ] Replace the sample portfolio concepts with real case studies as they become available
- [ ] Add genuine testimonials (with permission) to `src/data/testimonials.ts`
- [ ] Register in Google Search Console and create or claim your Google Business Profile
