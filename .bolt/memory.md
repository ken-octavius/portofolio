# Project memory

## Product intent & audience

- Personal portfolio website for Ken Octavius (Kenzie Oktavian), a web developer, deployed as a static Astro site on Vercel at `https://portofolio-ken-octavius.vercel.app`.
- Audience: recruiters, clients, and peers viewing via shared links (WhatsApp, LinkedIn, X), so link previews and SEO matter.
- Active pages: home (`index`), `about`, `contact`, `404`. The project was originally a template ("MAC" agency) that has been fully stripped of unused template content.

## Brand personality & voice

- Professional personal-brand tone; content centered on Ken's name, role, and contact info (public email and GitHub are intentional contact points).

## Visual design & UX direction

- Uses an existing `PerspectiveGrid` visual component (still used on the 404 page).
- Logo/icon assets live in `public/images/` (`logo-icon.svg`, `ken-logo.png`); a dedicated OG cover image was generated at `public/images/og-cover.jpg`.
- Responsive mobile/desktop behavior and image `alt` attributes were audited; keep this standard on future changes.

## Decisions, constraints & rationale

- Build format switched from `format: 'file'` to the default directory format — the file format produced `about.html` instead of `about/index.html`, which caused 404s on clean URLs `/about` and `/contact` in Vercel. Do not revert this.
- `astro.config.mjs` sets `site` to the production domain; `@astrojs/sitemap` is installed and active.
- `Layout.astro` uses a dynamic title pattern: pages pass only their page title (e.g. "About"), and the Layout appends the site name suffix — avoids duplicate-looking titles like "Kenzie Oktavian — Kenzie Oktavian". Home uses the default site title.
- SEO in Layout: meta description, keywords, author, canonical link, full Open Graph set, Twitter Card `summary_large_image`, favicon + `apple-touch-icon`, sitemap link.
- `public/robots.txt` allows all crawlers and points to the sitemap.
- `vercel.json` at root defines security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) plus image caching.
- Removed 13 unused template components (Blog, Faq, Testimonials, etc.) to eliminate dead `#` links and fake content; `src/data/site.ts` was cleaned of leftover "MAC" template data (nav/faq remnants were kept only if still imported — verify before further trimming).
- No hardcoded API keys or sensitive data; the codebase is intended to stay free of secrets.

## Open questions & assumptions

- Assumed all social/OG preview URLs resolve correctly once deployed; verify OG image renders on WhatsApp/LinkedIn after deploy.
- Sitemap should be registered in Google Search Console after the next deploy — not yet confirmed done.
- Any remaining unused exports in `site.ts` (nav/faq from the old template) may warrant removal if nothing imports them.