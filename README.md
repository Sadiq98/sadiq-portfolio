# Developer Portfolio

A developer portfolio and print-ready ATS resume highlighting frontend engineering, client websites, and enterprise banking UI work.

## Highlights
- **Portfolio (`/`):** Project showcases, experience timeline, and responsive design.
- **Print-Ready ATS Resume (`/resume`):** Clean, single-column layout optimized for ATS parsers and direct `Print → Save as PDF` export.
- **SEO & Accessibility:** Auto-generated `sitemap.xml`, `robots.txt`, Open Graph image, JSON-LD `Person` schema, dark/light theme toggle, and reduced-motion support.

## Tech Stack
- **Framework & Language:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Animation:** Custom CSS, Framer Motion
- **Portfolio hosting:** Vercel

## Local Development
```bash
npm install
npm run dev
```

## Profile Configuration
Copy `.env.example` to `.env.local` and fill in the profile values. Configure the same `NEXT_PUBLIC_*` variables in the deployment environment before building.

These values are included in the public site bundle because the portfolio displays them; environment variables keep them out of source files but do not make them secret.
