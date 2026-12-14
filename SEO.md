# ExploreYatri SEO

The default canonical production domain is **https://www.exploreyatri.com**. Shared business information lives in `src/config/site.ts`; static page titles and descriptions live in `src/config/seo-pages.ts`.

## Deployment configuration

Copy `.env.example` to `.env.local` for local configuration, or configure the values with your hosting provider before building:

```env
NEXT_PUBLIC_SITE_URL=https://www.exploreyatri.com
GOOGLE_SITE_VERIFICATION=
SITE_NOINDEX=false
```

`NEXT_PUBLIC_SITE_URL` should contain the preferred public origin, including HTTPS. Rebuild when changing it. Use the same origin in your hosting settings and redirect the other host to it. The default is the www domain above; a configured environment value takes precedence.

For Google Search Console verification, put only the HTML-tag verification token in `GOOGLE_SITE_VERIFICATION`, then rebuild. No credentials need to be added to source control.

Development, localhost origins, Vercel preview deployments and deployments with `SITE_NOINDEX=true` are not indexable. Their robots file blocks crawling and their sitemap is empty. For non-Vercel staging deployments, explicitly set `SITE_NOINDEX=true`. A public production build emits index/follow metadata and allows crawlers.

## What is generated

- `/robots.txt` allows public production pages and their images, identifies the canonical host and references the production sitemap. Development and preview environments continue to block crawling.
- `/sitemap.xml` includes all public static pages, active packages/destinations and published blog posts, with detail-page image URLs and content update dates.
- Each page has its own title, description, canonical URL, Open Graph and Twitter preview. Query-string enquiry links canonicalize to the underlying page.
- `/share-image` generates a 1200×630 branded PNG. Detail pages use their own package/destination/article image.
- JSON-LD describes the organization, website, page hierarchy, visible listings, travel packages and published articles. Sample reviews are not presented as ratings in structured data.
- Unknown or unpublished detail pages return 404 with noindex. Favicons use the existing ExploreYatri mountain emblem: `/favicon.ico` (16/32/48px), `/icon-96.png` (96px), and `/apple-touch-icon.png` (180px). Regenerate them with `node scripts/generate-favicons.mjs` when the source logo changes.

## Travel blogs

The three complete guides added on 14 December 2026 are `/blogs/best-time-to-visit-manali`, `/blogs/kashmir-travel-guide` and `/blogs/chopta-tungnath-travel-guide`. They use real destination photographs with visible source and license credits. The three earlier blog URLs remain available.

Published articles are automatically included in `/blogs`, its `CollectionPage` listing and `/sitemap.xml`. Each article has a canonical URL, its own title and description, matching Open Graph/Twitter images and `BlogPosting` metadata. The sitemap uses the article's `updatedAt` value and cover photo; the `/blogs` entry follows the newest published article update. Edit the relevant content date when an article changes instead of using the build time. Draft articles stay out of the published collection and sitemap.

## Christmas 2026 and New Year 2027 collection

`/christmas-new-year-tours` and all 13 package detail pages have unique metadata, canonical URLs and breadcrumbs. The collection's Open Graph and Twitter previews use the new festive hero; package previews use the matching destination artwork in `public/images/festive/`. Descriptive image alt text is shared with the visible page images.

The sitemap includes the collection, every festive package and the new image URLs. Festive entries use the stable content update date `2026-11-03`; update it in `src/app/sitemap.ts` when these itineraries, prices or images change. Do not replace it with the build time. Each detail page describes its day-wise itinerary with `TouristTrip` and `ItemList` structured data. Ratings, confirmed seat availability and `Offer` markup are omitted because no final sale offer has been established.

The 13 existing packages show indicative per-person prices from the supplied verified pricing appendix. `src/data/festive-pricing.ts` retains 19 distinct rate versions, including separate Jaisalmer Christmas/New Year tariffs, Chopta Green/White tiers, Kashmir departure origins and standard/festive editions. Cards identify the selected edition, sharing basis and origin; detail pages show every available sharing rate, the additional 5% GST and exact GST-inclusive totals. Unquoted sharing options remain on request. The source rates are reference estimates rather than approved ExploreYatri sale prices, so final quotes require confirmation and are not represented as offers in search markup.

The festive covers did not establish departure years. Visible dates remain indicative for Christmas 2026/New Year 2027 and require confirmation with ExploreYatri; the three regular winter itineraries offer dates on request. Images are festive destination illustrations, not records of a particular booked hotel, included celebration or guaranteed snow conditions.

## Validation and launch

Run a production build and check its actual generated HTML and metadata files:

```sh
npm run build
npm run check:seo
node scripts/check-festive-pricing.mjs
```

Run the build while the dev server is stopped to avoid concurrent writes to Next.js build files. The SEO checker validates unique titles/canonicals, sitemap coverage and image files, robots directives, social tags, one main heading per page, parseable JSON-LD and the generated social image. It checks article dates and images against their sitemap/social metadata, the published blog collection and its latest update date, the generated ICO route and sized PNG icons. It also checks all 14 festive routes, their WebP files, image sitemap coverage, mobile viewport metadata, visible prices and day-wise trip markup. The pricing checker compares the 19 source rate versions and exact tax totals against independent fixtures, including seasonal, departure-origin and package-tier selection. Use a public production build; the SEO checker deliberately rejects noindex/staging output.

After deployment, confirm that `/robots.txt` and `/sitemap.xml` load on the live domain. Add the domain to Google Search Console, verify it and submit `/sitemap.xml`. Inspect representative homepage, package, destination and blog URLs. Test structured data using Google's Rich Results Test and validate other schema.org types with Schema Markup Validator.

Google may take time to crawl and index new content. Metadata and structured data do not guarantee rankings or rich results. Expand the short destination guides and blog articles with useful original information as the travel catalog grows.
