# Sadiq Shaikh: Portfolio (Next.js 15)

Next.js 15 App Router · React 19 · TypeScript · Framer Motion. Static, server-rendered content (SEO and ATS friendly), no UI library.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before you deploy
1. Edit `src/data/site.json`, `src/data/portfolio.json`, `src/data/ui.json`, and `src/data/seo.json` for portfolio facts and labels.
2. Set your domain: create `.env.local` with `NEXT_PUBLIC_SITE_URL=https://sadiqshaikh.dev` (also add it in your host's env settings).

## Deploy (Vercel, free)
1. Push this folder to a GitHub repo.
2. vercel.com → Add New → Project → import the repo (framework: Next.js is auto-detected).
3. Add the env var `NEXT_PUBLIC_SITE_URL`, then Deploy. Add your custom domain under Settings → Domains.
4. After it is live: add the site in Google Search Console and submit `/sitemap.xml`.

Other hosts: Netlify (Next.js runtime), Azure Static Web Apps, or any Node host with `npm run build && npm start`.

## What's included
- `/` animated portfolio, `/resume` plain single-column ATS resume (Print → Save as PDF)
- Auto-generated `sitemap.xml`, `robots.txt`, Open Graph image, JSON-LD Person schema
- Dark/light theme, reduced-motion support, responsive down to small phones
