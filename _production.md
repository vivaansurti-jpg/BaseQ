# BaseQ Labs launch report

## Build and publication

The repository root is the deployment output. Run from the root with Node.js.

```sh
node build-thoughts.mjs && node sync-featured.mjs && node sync-site.mjs
git diff --check
```

Review the changes, commit the generated files alongside their sources and push to main. In GitHub, check Actions for Publish thoughts and the Pages deployment. In Settings → Pages, confirm the existing custom domain is baseqlabs.com and HTTPS is enforced. Leave the domain and publishing source in place. No DNS, verification, analytics or hosting settings were changed.

After deployment, check [home](https://baseqlabs.com/), [robots](https://baseqlabs.com/robots.txt), [sitemap](https://baseqlabs.com/sitemap.xml), [search icon](https://baseqlabs.com/favicon-96.png) and [social image](https://baseqlabs.com/assets/social-preview.png) for HTTP 200. Inspect the homepage source for its canonical and JSON-LD. Reload [the film](https://baseqlabs.com/film/) and [a thought](https://baseqlabs.com/thought-purpose.html). A made-up nested URL should return HTTP 404 and the branded error page. Check an article in [Google’s Rich Results Test](https://search.google.com/test/rich-results) and the homepage in the [Schema.org validator](https://validator.schema.org/).

## Webmaster accounts

1. In [Google Search Console](https://search.google.com/search-console), select Add property → Domain. Enter `baseqlabs.com`. If already verified, skip to step 3. Otherwise choose TXT verification and copy Google's entire generated value. [Google ownership guide](https://support.google.com/webmasters/answer/9008080)
2. If GoDaddy hosts the DNS zone, open Domain Portfolio → baseqlabs.com → DNS → DNS Records → Add New Record. Choose TXT, enter `@` for Name, paste the Google value, leave the default TTL and save. Add a separate record without replacing existing records. If nameservers point elsewhere, use the authoritative DNS provider. Return to Google, click Verify and retain the record. Retry after propagation if needed. [GoDaddy TXT guide](https://www.godaddy.com/help/add-a-txt-record-19232)
3. In the verified property, open Indexing → Sitemaps. Submit `https://baseqlabs.com/sitemap.xml`. If the interface already supplies the origin, enter only `sitemap.xml`. Check for Success after processing. [Google Sitemaps report](https://support.google.com/webmasters/answer/7451001)
4. Inspect `https://baseqlabs.com/` in the URL Inspection bar. Choose Test live URL. If accessible and eligible, click Request indexing. Check the indexed status and Google-selected canonical later. Requests do not guarantee inclusion. [Google recrawl guide](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
5. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/). Select Add a site → Import from Google Search Console. Authorize the verified Google account, select baseqlabs.com and import. [Bing verification guide](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
6. Open the imported site → Sitemaps. If missing, select Submit sitemap and paste `https://baseqlabs.com/sitemap.xml`. Inspect `https://baseqlabs.com/` with URL Inspection, then open URL Submission → Submit URLs, paste the homepage URL and submit once. Review processing status later. [Bing sitemaps](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed) and [URL submission](https://www.bing.com/webmasters/help/url-submission-62f2860b)

## Implementation and maintenance

The pages already contain static headings, copy and links. No prerenderer is needed. The final sync uses each page’s title and description, writes canonical, crawler, icon and social tags, and generates WebSite, WebPage or BlogPosting JSON-LD. The site describes an independent initiative, so no separate company profile was assumed. The research summary and archive serve distinct navigation roles even though they currently list the same paper. The PDF is linked from both. The sitemap covers canonical HTML pages only.

For a new shared-layout page, add its basename to the pages array in sync-site.mjs, use an existing page as a template with a unique title and description, and link it from a public page. Register standalone pages like the film in seo.mjs. Add thoughts through the CMS or _thoughts. Never hand-edit the generated SEO block, sitemap or generated thought pages. Hidden posts are removed from output by the build. Keep confidential material out of the repository.

## Checks and limits

- The build passed twice with identical output. A temporary post was added and hidden successfully in a separate copy. The sitemap parsed and all 24 URLs were reachable through HTML links. Internal references, fragments, image dimensions, alt attributes, icon formats, CSS asset paths, social tags, unique titles and descriptions, canonical URLs and JSON-LD were checked locally.
- Headless Brave served local files through request interception. All pages loaded at desktop and mobile widths without observed horizontal overflow or unexpected console errors. Keyboard menu opening, Escape, the Milo switch and research fragment reload worked. The local harness simulated a missing route with HTTP 404. GitHub’s handling still needs a live check.
- Mobile and desktop axe checks on home, Projects, All research, Loser’s Bar and Purpose reported no violations in the tested rules. Screenshot comparisons of the first three showed consistent layouts and variations in animation frames. These checks do not cover every browser or assistive technology.
- Local homepage LCP was 88 ms and CLS about 0.0002 with local assets. Keyboard event duration peaked at 424 ms during a resize test and 16 ms in a settled repeat. These are synthetic samples. Field INP, LCP and CLS require real visits. Monitor Search Console Core Web Vitals and repeat menu testing on physical phones.
- The starting live homepage matched the original local HTML. The live homepage, projects and film returned 200. Robots and sitemap returned 404 before publication. Four external links returned 200. The Economist link in Purpose returned 403 to automated access and needs a manual browser check. No indexing status was confirmed.

## Optional improvements

Start with Search Console and Bing reports for search traffic. If broader visitor metrics are needed, consider Plausible after reviewing cost, privacy and consent requirements. No analytics integration was found or added. Profile the repeated inline animation code on real devices before changing it. Existing embedded fonts avoid extra font requests. Preserve the site's deliberate animation and typography.

## Files

Created
- 404.html
- _production.md
- assets/social-preview.png
- favicon-16.png
- favicon-32.png
- favicon-96.png
- robots.txt
- seo.mjs
- sitemap.xml

Modified

- .github/workflows/thoughts.yml
- all-research.html
- alstroemeria.html
- amora.html
- assets/apple-touch-icon.png
- baseq-experimental.html
- buckshot.html
- build-thoughts.mjs
- changelog.html
- chapters-and-co.html
- entries.css
- erodium.html
- favicon.ico
- film/index.html
- index.html
- jobscroll.html
- losers-bar.html
- mochila.html
- obby.html
- personalos.html
- projects.html
- prototype-1.html
- psych.html
- research.html
- robot.html
- sync-featured.mjs
- sync-site.mjs
- thought-purpose.html
- thought-repos-for-the-end-of-the-world.html
- thoughts.html
- vector.html
