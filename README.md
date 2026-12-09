# Raheel Portfolio

Modern portfolio site built with Next.js, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion
- React Hook Form + Zod

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SITE_URL` to your deployed domain URL.

3. Run development server:

```bash
npm run dev
```

4. Validate before pushing:

```bash
npm run lint
npm run build
```

## Project Structure

- `src/app`: Routes and metadata
- `src/components`: Layout, section, project, and UI components
- `src/data`: Portfolio content files (skills, projects, experience, links)
- `src/utils`: Validation and helper utilities

## Content Update Checklist

- Replace placeholder social/profile links in `src/lib/site.ts`
- Add real project demo/GitHub links in `src/data/projects.ts`
- Add `public/Raheel_Aftab_Resume.pdf`
- Add real project screenshots under `public/`

## SEO and Accessibility

- Route metadata for all pages
- Dynamic metadata for project details
- `sitemap.xml` and `robots.txt` via App Router metadata routes
- Open Graph image via `src/app/opengraph-image.tsx`
- Skip link, focus-visible styling, and accessible labels in forms/navigation

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import project into Vercel.
3. Set environment variable:
   - `NEXT_PUBLIC_SITE_URL=https://raheel-portfolio-omega.vercel.app`
4. Deploy and verify:
   - Home, About, Projects, Resume, Contact routes
   - Project detail pages
   - Contact form validation
   - `sitemap.xml` and `robots.txt`

## Next Recommended Improvements

- Integrate contact server action with Resend/SendGrid
- Add Playwright smoke tests
- Add Lighthouse CI checks
- Connect custom domain and final OG image branding
