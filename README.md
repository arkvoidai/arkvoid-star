# Arkvoid (`arkvoid.com`)

Arkvoid is a persistent AI cultivation (xianxia) fantasy world, a permanent-record and rule-checked engine, and a cross-device platform (browser and phone first; spatial hardware concepts later). Currently **in build** by **Arkvoid Inc.** (founded by Manish Talukdar).

---

## 1. Local Development

Requirements: **Node.js 20+** and npm (or Bun).

```bash
# Install dependencies
npm install

# Run local dev server on port 3000
npm run dev

# Type-check with TypeScript
npm run lint

# Build brand assets, production client bundle, and statically prerender all 12 routes
npm run build

# Preview production dist/ output locally
npm run preview
```

Dev URL: `http://localhost:3000`

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` (never commit secrets):

| Variable | Required for | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | `/api/waitlist` email delivery | Server-only secret from [Resend](https://resend.com). When unset, `/api/waitlist` returns `503` and the UI falls back to direct `mailto:heyarkvoid@gmail.com`. |
| `TO_EMAIL` | `/api/waitlist` destination | Inbox receiving waitlist submissions (e.g. `heyarkvoid@gmail.com`). |
| `RESEND_FROM_EMAIL` | Optional sender | Verified sender address in Resend (defaults to `Arkvoid Waitlist <onboarding@resend.dev>`). |
| `APP_URL` | Optional runtime URL | Canonical host URL in hosted environments. |

---

## 3. Replacing Procedural Art With Real Images

Every visual slot on the site uses `<Art id="..." />` (`src/art/Art.tsx`), which automatically probes `/public/art/<id>.webp` at build/runtime and renders procedural SVG art whenever a file is not present.

To swap any slot with final artwork:
1. Export your artwork as `.webp` matching the recommended dimensions in `src/art/manifest.ts`.
2. Drop the file into `public/art/` using the exact slot ID filename:
   - `public/art/hero-valley.webp` (`2560 x 1440`, `16:9`)
   - `public/art/place-mist-valleys.webp` (`1600 x 1200`, `4:3`)
   - `public/art/place-sect-courtyard.webp` (`1600 x 1200`, `4:3`)
   - `public/art/place-hall-of-records.webp` (`1920 x 1200`, `16:10`)
   - `public/art/place-sky-realms.webp` (`1920 x 1080`, `16:9`)
   - `public/art/place-war-above-clouds.webp` (`1920 x 1200`, `16:10`)
   - `public/art/place-spirit-beasts.webp` (`1600 x 1200`, `4:3`)
   - `public/art/place-open-cosmos.webp` (`2240 x 1260`, `16:9`)
   - `public/art/person-seren.webp` (`1200 x 1600`, `3:4`)
   - `public/art/person-ione.webp` (`1200 x 1600`, `3:4`)
   - `public/art/person-veyra.webp` (`1200 x 1600`, `3:4`)
   - `public/art/person-mirel.webp` (`1200 x 1600`, `3:4`)
   - `public/art/founder.webp` (`1200 x 1500`, `4:5`)
3. Rebuild (`npm run build`) — Vite picks up `/public/art/*.webp` automatically.

---

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial Arkvoid site, SEO prerender, and waitlist API"
git branch -M main
git remote add origin https://github.com/<your-org-or-user>/arkvoid-web.git
git push -u origin main
```

---

## 5. Deploy to Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Confirm build settings (also configured via `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `TO_EMAIL`, and optionally `RESEND_FROM_EMAIL` for Production and Preview.
4. Click **Deploy**. Vercel deploys the statically prerendered HTML routes in `dist/`, hashed immutable `/assets/*` headers, security headers, and `/api/waitlist.ts` as a serverless function.

---

## 6. Connect `arkvoid.com`

1. In your Vercel project, go to **Settings → Domains** and add `arkvoid.com` and `www.arkvoid.com` (set `www` to redirect to `arkvoid.com`).
2. At your DNS registrar, add the records Vercel displays:
   - **Apex (`@`):** `A` record pointing to `76.76.21.21` (or Vercel's displayed apex IP)
   - **`www`:** `CNAME` record pointing to `cname.vercel-dns.com`
3. Wait for SSL certificate provisioning (usually under 5 minutes) and confirm `https://arkvoid.com/` serves over HTTPS.

---

## 7. Google Search Console & Sitemap

1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** property for `arkvoid.com`.
2. Copy the `TXT` verification record and add it to your DNS registrar; click **Verify**.
3. Open **Sitemaps** in the left sidebar, enter `sitemap.xml` (resolves to `https://arkvoid.com/sitemap.xml`), and click **Submit**.
4. Use **URL Inspection** on `https://arkvoid.com/`, `/world`, `/engine`, `/faq`, and `/waitlist` and click **Request Indexing**.
