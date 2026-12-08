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

Built: `/`, `/mitsubishi/` and its three product spokes (ductless mini-splits, heat pumps,
multi-zone controls), `/service-areas/` and four city pages (San Carlos, San Mateo,
Palo Alto, Burlingame), `/request-hvac-estimate/`, `/thank-you/`, 404.

The spokes and city pages are ported from WordPress: their copy lives in `src/ported/`
as HTML plus a JSON file (title, description, FAQ, call-to-action text), and the matching
`.astro` page wraps it in the shared layout, FAQ and estimate form.

Not built yet (navigation and redirects already point at them): `/mitsubishi/eichler-homes/`,
`/heat-pump/` and spokes, `/rebates/`, `/air-conditioning/`, `/heating/`,
`/indoor-air-quality/`, `/thermostats-zoning/`, `/brands/`, `/service/` and spokes, the
Menlo Park, Redwood City and Half Moon Bay pages, `/commercial/`, `/resources/` and
articles, `/projects/`, `/about/`, `/careers/`, legal pages. Set `built: true` on a city in
`src/data/site.ts` when its page exists.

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
