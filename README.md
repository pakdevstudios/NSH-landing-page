# NSH Consulting F.Z.C — Website

Production-ready corporate website for **NSH Consulting F.Z.C**, built with
**Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

The site is a bilingual (🇫🇷 FR / 🇬🇧 EN) single page. All content is static
except the two **dynamic forms** — _Contact_ and _Book a Meeting_ — which send
the submitted data to your inbox via [Resend](https://resend.com).

---

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable               | Required | Description                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | yes      | Public URL — used for canonical, sitemap and Open Graph tags.      |
| `RESEND_API_KEY`       | yes      | Resend API key (https://resend.com/api-keys).                      |
| `CONTACT_FROM_EMAIL`   | yes      | Verified sender, e.g. `"NSH Website <noreply@nsh-group.com>"`.     |
| `CONTACT_TO_EMAIL`     | yes      | Inbox that receives contact + appointment requests.                |

> For local testing without a verified domain, set
> `CONTACT_FROM_EMAIL="NSH Website <onboarding@resend.dev>"`.

---

## How the dynamic forms work

1. The client component validates input with a shared **Zod** schema
   (`src/lib/validation.ts`) and POSTs JSON to an API route.
2. The API route (`/api/contact`, `/api/appointment`) re-validates server-side,
   checks a hidden **honeypot** field for spam, then sends a formatted email
   through Resend (`src/lib/email.ts`).
3. Validation rules are shared between browser and server, so they never drift.

---

## Scripts

| Command         | Action                          |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the dev server            |
| `npm run build` | Production build                |
| `npm run start` | Run the production build        |
| `npm run lint`  | Lint                            |

---

## SEO

- Per-document metadata, Open Graph and Twitter cards (`src/app/layout.tsx`)
- `ProfessionalService` JSON-LD structured data
- `sitemap.xml`, `robots.txt` and a PWA web manifest (generated routes)
- Security headers configured in `next.config.mjs`

### Assets to add before launch

Drop these into `public/` (referenced by the metadata/manifest):
`og-image.png` (1200×630), `favicon.ico`, `apple-touch-icon.png`,
`icon-192.png`, `icon-512.png`.

---

## Deployment

Deploy to **Vercel** (recommended) or any Node host. Set the four environment
variables in your hosting dashboard. The contact/appointment API routes run on
the Node.js runtime.
