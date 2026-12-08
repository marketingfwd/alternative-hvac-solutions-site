# alternativehvacs.com

Static site for Alternative HVAC Solutions, built with [Astro](https://astro.build) and
deployed on Cloudflare Workers. It replaces the WordPress site; the design system is lifted
from the live `/mitsubishi/` hub.

## Run it

```
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/ and regenerates public/_redirects
```

## Cloudflare settings

The site runs as a Cloudflare Worker with static assets (not a Pages project).
`wrangler.jsonc` holds the configuration.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Secret: `GHL_WEBHOOK_URL`, the GoHighLevel inbound webhook that receives estimate
  requests. Without it the form shows an error and asks the visitor to call.
- Check that the zone is not blocking AI crawlers (Security > Bots), or `robots.txt` is moot.

`npm run preview` builds the site and serves it locally through the Worker. For the form
to work locally, put `GHL_WEBHOOK_URL=...` in a `.dev.vars` file (it is gitignored).

## Where things live

| Path | What |
|---|---|
| `src/data/site.ts` | Business facts, navigation, city list. Change facts here only |
| `src/styles/hub.css` | Design system from the Mitsubishi hub |
| `src/styles/site.css` | Header, footer, estimate form |
| `src/layouts/Base.astro` | Head tags, Open Graph, JSON-LD graph, GTM |
| `src/components/EstimateForm.astro` | Branching "How can we help?" form |
| `src/worker/` | Worker entry and the form handler: validates, posts to GHL, redirects to `/thank-you/` |
| `wrangler.jsonc` | Worker and static-asset configuration |
| `redirects.csv` | Every 301 from the old WordPress URLs |
| `public/llms.txt`, `public/robots.txt` | AI and search crawler files |
| `IMAGES.md` | Images still to be copied from WordPress |

## Page status

39 pages are built. Three kinds:

- **Hand-built** (`src/pages/*.astro`): home, the Mitsubishi hub, service-areas hub,
  resources index, projects, rebates, estimate form, thank-you, 404.
- **Ported Mitsubishi spokes and four city pages**: copy in `src/ported/` as
  `.top.html`, `.related.html` and `.json`.
- **Ported content pages** using `src/layouts/Article.astro`: copy in `src/ported/<path>.html`
  with titles, descriptions and link cards in the matching `.json`. This covers heat pumps,
  service, commercial, resources articles, about, careers, the Eichler page, Menlo Park,
  Redwood City, Half Moon Bay and the legal pages. Their wording is the old WordPress copy
  and needs an editorial pass.

Not built yet (navigation and redirects already point at them):
`/air-conditioning/`, `/heating/`, `/indoor-air-quality/`, `/thermostats-zoning/`,
`/brands/`. These need new writing. Set `built: true` on a city in `src/data/site.ts`
when its page exists.

## Rebates page

`src/pages/rebates.astro` and `src/data/faq-rebates.json` hold dated program amounts.
Re-check each program's own page before changing a figure, and update the `checked` date.

## Every page must have

- A unique `title` (60 characters or fewer) and `description` (140 to 160 characters)
- Exactly one `<h1>`, with headings in order below it
- `crumbs` for anything below the home page
- FAQ content passed through `faqSchema()` so the visible answers and JSON-LD match

## Before cutover

- Test a form submission end to end and confirm the Google Ads, Meta and ChatGPT Ads
  conversions still fire from `/thank-you/`
- Update any ad destination URLs that appear in `redirects.csv`
- Submit `/sitemap-index.xml` in Search Console
