# Research: Maximizing employer/recruiter discoverability for the L1br3 portfolio site

Working research note (not committed guidance). Scope: how a React 18 + TypeScript + Vite static
site promoting an org's open-source projects can be made more discoverable by employers and
recruiters. Every claim cites its primary source inline. Researched 2026-11-01 against the live
state of this repo (`index.html` currently ships a title, meta description, basic OG tags with
`twitter:card summary` but no image, no JSON-LD, no canonical URL, no `robots.txt`, no
`sitemap.xml` — `public/` contains only `favicon.svg`).

Bottom line up front: for a single-page org portfolio, the highest-impact work is (1) a complete
social-card + canonical + JSON-LD block in `index.html`, (2) a static `sitemap.xml`/`robots.txt`
pair in `public/`, (3) shipping real text content (not only JS-rendered DOM), and (4) GitHub-side
signaling — org profile README, pinned repos, topics, and per-repo social previews — because
employers nearly always cross-reference the site with the org's GitHub profile.

---

## 1. SEO fundamentals (Google Search Central)

### 1.1 Title links and meta descriptions

- Title links are generated **automatically** by Google from multiple sources: the `<title>`
  element, the main visible title, `<h1>` headings, `og:title`, large/prominent text, anchor text
  of inbound links, and WebSite structured data. Best practices: every page gets a
  descriptive, concise title; avoid boilerplate and keyword stuffing; put the site/brand name at
  the start or end of the title separated by a delimiter ("-" ":" "|"). No fixed character limit;
  the title link is truncated in results as needed. Making the main title a visible `<h1>` helps
  Google identify it. Source: <https://developers.google.com/search/docs/appearance/title-link>
- Snippets (the description under the result) are auto-generated per query from page content;
  the `<meta name="description">` is used "when it describes the page better than other parts of
  the content" — i.e., it is a hint, not a guarantee. Best practices: unique description per page
  (site-level one on the homepage), include factual relevant info, no keyword stuffing. No hard
  length limit; truncated to fit device width. `nosnippet` / `max-snippet:N` / `data-nosnippet`
  control snippet display. Source: <https://developers.google.com/search/docs/appearance/snippet>
- The current `index.html` title ("L1br3 — Free software for everyone") and description follow
  the "site name + brand statement" pattern Google recommends for a homepage. The gap is
  per-page uniqueness once routes exist (Google explicitly suggests dynamically updating
  `<title>` for content pages — JS-set titles are fine per the JS SEO doc below).

### 1.2 Structured data (JSON-LD)

- Google recommends **JSON-LD** in a `<script type="application/ld+json">` in `<head>` or
  `<body>`; schema.org vocabulary; provide all required properties for eligibility; validate with
  the Rich Results Test; monitor in Search Console. Structured data is read to "understand the
  content of the page and gather information about the web in general" and powers rich-result
  features. Source: <https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data>
- **JSON-LD can be injected dynamically via JavaScript** (e.g., React) — Google states it reads
  JSON-LD inserted this way, but pre-rendered/in-HTML JSON-LD is safer because it does not depend
  on the render queue (see 1.5). Same source; and
  <https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics>
  for generating JSON-LD with JavaScript and testing it.
- Rich results are not guaranteed ("Google doesn't guarantee that structured data will show up in
  search results"), but cited case studies report 25–82% CTR improvements on marked-up pages.
  Source: <https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data>

#### What the relevant schema.org types require

Note: schema.org itself declares **no required properties** — "required" is a consumer concept
(Google's feature docs add requirements). For a portfolio, plain valid JSON-LD with sensible
fields is the goal.

| Type | Key properties for a portfolio | Notes |
|---|---|---|
| `Person` | `name`, `url`, `image`, `description`, `jobTitle`, `worksFor`, `alumniOf`, `knowsAbout`, `knowsLanguage`, `skills`, `email`, `sameAs` (URL of a page that unambiguously identifies the person, e.g. GitHub/LinkedIn profile) | `sameAs` is the property that ties the site to the GitHub identity. Source: <https://schema.org/Person> |
| `SoftwareApplication` | `name`, `description`, `url`, `applicationCategory` (e.g. `DeveloperApplication` / `WebApplication` — text values, not a schema.org enum), `operatingSystem`, `softwareVersion`, `author` (Organization/Person), `downloadUrl`, `screenshot`, `offers` | Google's *Software app* rich result additionally requires `name`, `operatingSystem`, and `offers` (price/currency) for app-store-style rich results — for free OSS, mark up as plain `SoftwareApplication` on the ItemList items instead of chasing that feature. Source: <https://schema.org/SoftwareApplication> |
| `ItemList` | `itemListElement` (ListItem, Text, or Thing), `itemListOrder`, `numberOfItems` | For an ordered list use `ListItem` with `position` + `item` — "the order of elements in your mark-up is not sufficient" by itself. Source: <https://schema.org/ItemList> |
| `ProfilePage` | `mainEntity` (a `Person` or `Organization`; `name` required on the entity) plus recommended `alternateName`, `description`, `image`, `identifier`, `sameAs`, `interactionStatistic`, `dateCreated`/`dateModified` (ISO 8601) | Valid use cases include "About me" pages on blogs; invalid for a store homepage — an org "About" page fits. `image` guidance: no placeholder icons; multiple high-res images. Source: <https://developers.google.com/search/docs/appearance/structured-data/profile-page> and <https://schema.org/ProfilePage> |

Since L1br3 is an **organization**, the natural shape is `ProfilePage` with `mainEntity` of type
`Organization` (name, url, logo, sameAs → GitHub org, description), plus an `ItemList` of
`SoftwareApplication` items (or `CreativeWork`-typed links per repo). `Organization` is also a
documented Google structured-data feature
(<https://developers.google.com/search/docs/appearance/structured-data/organization>).

### 1.3 Sitemaps and robots.txt

- Sitemap formats: XML (most versatile; extensions for images/video), text (one URL/line, indexable
  text pages only), RSS/Atom. Limits: **50 MB uncompressed / 50,000 URLs per sitemap**. Use
  fully-qualified canonical absolute URLs; host at the site root (outside Search Console,
  "a sitemap affects only descendants of the parent directory"). Tell Google via Search Console,
  or via a `Sitemap: https://example.com/sitemap.xml` line in `robots.txt`. Submission is a hint,
  not a command. Source: <https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap>
- `robots.txt` must live at the root (`https://l1br3.com/robots.txt`); it controls **crawling,
  not indexing** — a blocked page can still appear in results via external anchors, and
  blocking it prevents reading any `noindex` meta tag inside. Syntax: `User-agent:` /
  `Disallow:` / `Allow:` groups. **Never block scripts/styles needed to render the page** — that
  breaks Google's ability to render it. Source:
  <https://developers.google.com/search/docs/crawling-indexing/robots/intro>

### 1.4 Core Web Vitals

Current stable metrics, measured at the 75th percentile, mobile and desktop separately:

| Metric | Measures | Good |
|---|---|---|
| LCP (Largest Contentful Paint) | loading | ≤ 2.5 s |
| INP (Interaction to Next Paint) | interactivity — replaced FID, stable since March 2024 | ≤ 200 ms |
| CLS (Cumulative Layout Shift) | visual stability | ≤ 0.1 |

Source: <https://web.dev/articles/vitals> (lifecycle/thresholds) and
<https://web.dev/articles/inp> for the FID→INP retirement. Field data comes from CrUX via
Search Console's Core Web Vitals report; the `web-vitals` JS library enables RUM. For a
mostly-static portfolio served from a CDN, the practical risks are CLS from late-loading fonts
and INP from heavy client JS — both checkable in PageSpeed Insights.

### 1.5 Google and JavaScript SPAs (what a static host must satisfy)

From <https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics>:

- Google processes JS apps in three phases: **crawl → render → index**, with two queues. Pages
  returning HTTP 200 are queued for rendering "unless a robots meta tag or header says not to
  index"; the rendering queue can hold pages "for a few seconds or longer" — content only
  visible after JS execution is indexed later.
- Rendering uses an **evergreen headless Chromium** (Web Rendering Service), but pre-rendering or
  server-rendering is recommended: it "speeds things up for users and crawlers" and other bots
  don't run JS.
- Common SPA failures Google lists: app-shell HTML with no content, links that aren't real
  `<a href>` (fragment routing like `#/page` can't be resolved — use the History API),
  soft 404s, and JS-injected robots meta tags (Google may stop rendering on first seeing
  `noindex`).
- Long-lived caching with content fingerprinting (`assets/main.2bb85551.js`) is recommended
  because the rendering service may ignore cache headers — this is Vite's default build output.

Implication for a static host (GitHub Pages/Netlify/Vercel/Cloudflare Pages): the host needs
(a) **SPA fallback** — rewrite all non-asset requests to `/index.html` so deep links don't 404,
and (b) all crawler-critical tags present in the shipped `index.html` (title, description, OG,
canonical, JSON-LD) rather than only client-injected.

---

## 2. Social preview tags (Open Graph + X/Twitter)

### 2.1 Open Graph (ogp.me)

The four **required** basic properties: `og:title`, `og:type`, `og:image`, `og:url`. Recommended:
`og:description` (one to two sentences), `og:site_name`, `og:locale`. Images support structured
sub-properties that **must follow their root tag**: `og:image:url`, `og:image:secure_url`,
`og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt` — "pages specifying an
og:image should specify og:image:alt." `og:type` values include `website` (default) and
`profile`. ogp.me itself does not mandate image dimensions; concrete pixel guidance comes from
consumer platforms. Source: <https://ogp.me/>

### 2.2 X/Twitter cards

The canonical markup doc (`developer.x.com/en/docs/twitter-for-websites/cards/overview/markup`)
has been restructured out of the live docs site; details below verified against an archived copy
of the official page (Wayback capture, 2023) plus the card-specific doc:

- Card types: `summary`, `summary_large_image`, `player`, `app`. Only `twitter:card` is
  mandatory; X falls back to Open Graph per tag — the doc states that "if an og:type, og:title
  and og:description exist in the markup but twitter:card is absent, then a summary card may be
  rendered" (i.e. set `twitter:card` explicitly to choose the card). `twitter:title` /
  `twitter:description` / `twitter:image` each fall back to their `og:` equivalents.
- `summary_large_image`: images support "an aspect ratio of 2:1 with minimum dimensions of
  300x157 or maximum of 4096x4096 pixels"; recommended 1200x675 (2:1). `summary`: min 144x144
  (1:1). Images must be **< 5 MB**; JPG, PNG, WEBP, GIF (first frame of animated GIFs; no SVG).
- `twitter:image:alt`: "a text description of the image conveying the essential nature of an
  image to users who are visually impaired. Maximum 420 characters."

Sources: archived official markup doc
<https://web.archive.org/web/2023/https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup>,
archived summary_large_image doc
<https://web.archive.org/web/2023/https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/summary-card-with-large-image>.
(See Open questions: the live docs.x.com no longer serves these pages.)

Practical convergence: **one 1200x675 PNG satisfies X (2:1), GitHub repo social preview (2:1,
see §3), and Facebook/LinkedIn feeds** — generate one `og-image.png` and reference it as both
`og:image` and `twitter:image` with width/height/alt sub-properties. The current
`twitter:card content="summary"` with no `og:image` anywhere renders a plain icon card in
link unfurls — the single cheapest upgrade on this list.

---

## 3. GitHub-side discoverability

GitHub profiles are usually the first artifact an employer checks after (or instead of) a
portfolio site; these are free, officially supported, and indexed.

| Feature | Concrete requirements | Source |
|---|---|---|
| **Org profile README** | Public repo named **`.github`** in the org, containing **`profile/README.md`**; rendered in the Overview tab for everyone. Member-only variant: repo `.github-private`, also `profile/README.md`. GitHub Flavored Markdown, emoji/images allowed; suggested content includes an About section. | <https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/customizing-your-organizations-profile> (feature announced 2021-09-14: <https://github.blog/changelog/2021-09-14-readmes-for-organization-profiles/>) |
| **Personal profile README** (for each member) | Repo named **exactly the username**, public, `README.md` at repo root with content. Repos matching the username created before July 2020 need "Share to profile". | <https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme> |
| **Pinned repositories** | Up to **six** repositories *and gists combined*, reorderable, shown in the Pinned section of the profile. | <https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/pinning-items-to-your-profile> |
| **Repository topics** | Added via the About gear on the repo page. Constraints: **lowercase letters, numbers, hyphens only; 50 characters max each; no more than 20 per repo**. Topics power github.com/topics browsing, related topics, and repo search. | <https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics> |
| **Repo social preview image** | Upload under Settings → Social preview. PNG/JPG/GIF, **< 1 MB**, recommended **640x320 minimum, 1280x640 for best display (2:1)**. Without one, links show basic repo info + owner avatar. PNG transparency works but a solid background is recommended (dark-mode platforms). | <https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview> |
| **About description + website link** (same About panel) | The same Settings → About panel hosts the one-line description and the site URL; that is what makes repo cards link back to the portfolio. | Same About/settings UI as the topics doc above |

GitHub-specific synergy with the site: put `https://l1br3.com` in every repo's About URL field,
use `sameAs` in the site's JSON-LD pointing to the org GitHub URL (schema.org
`sameAs` = "URL of a page that unambiguously identifies" the entity, <https://schema.org/Person>),
and keep pinned repos in sync with what the site features so both surfaces tell one story.

---

## 4. What the hiring funnel actually looks like (data, not blogs)

- **Stack Overflow 2025 Developer Survey** (49,000+ respondents, 177 countries):
  - Job-seeking mobility: **45.6% not looking**, 28.8% considering somewhat, **14.8%
    considering strongly**, 8.8% transitioned voluntarily, 2% involuntarily — i.e. roughly a
    quarter of developers are actively or recently on the move
    (<https://survey.stackoverflow.co/2025/work>).
  - Work environment: **32.4% fully remote**; US 45% remote
    (<https://survey.stackoverflow.co/2025/work>).
  - Employment: 69.8% employed, 13.9% freelance/contractor (<https://survey.stackoverflow.co/2025/work>).
  - 2024 survey: 84% of respondents working; **25.2% code on open source outside work** and
    68.3% code as a hobby — OSS work is normal, expected background, not exotic
    (<https://survey.stackoverflow.co/2024/work>).
  - The surveys do **not** ask "how do you find jobs / how do employers find you" in the
    2024–2025 editions (checked `developer-profile` and `work` sections); the closest data is the
    job-seeking status above. Historical editions likewise surface job-seeking status, not
    channel attribution. → Open question below.
- **LinkedIn first-party data**: LinkedIn states recruiter profiles are surfaced via skills,
  titles, location, and years-of-experience filters, and publishes that profiles listing **five
  or more skills get up to 17x more recruiter profile views** (33x more recruiter messages) —
  the figure is LinkedIn's own, cited across their talent materials, but I could not locate the
  live LinkedIn-owned page carrying the number (most hits are second-hand career sites, e.g.
  <https://www.cnbc.com/make-it/2023/08/31/career-expert-avoid-this-common-linkedin-mistake-when-job-hunting.html>).
  → Open question. The actionable, verifiable part: LinkedIn's recruiter product screens on
  **skills and exact job titles** (LinkedIn Help: Skills filter in Recruiter,
  <https://www.linkedin.com/help/recruiter/answer/a528463>), so those strings must exist and
  match reality on the LinkedIn profile and, by extension, be consistent on the site/GitHub.

Interpretation for the portfolio: employers hire people who are *findable* across the same three
surfaces (site, GitHub, LinkedIn) with matching names, titles, and project lists. The site's job
is to be the canonical, verifiable record — the GitHub + survey data show most evaluation happens
on those other surfaces, so the site must feed them (correct `<meta name="description">` for the
SERP snippet they see first, correct og: card for the LinkedIn/Discord unfurl they share).

---

## 5. Vite specifics

- **`index.html` is source code and part of the module graph**, at the project root; Vite parses
  it during build, rebases referenced URLs, and injects hashed asset links. SPAs have one
  `index.html`; multi-page apps get multiple HTML entry points
  (<https://vite.dev/guide/>). So: for a single-page site, the `index.html` `<head>` is *the*
  place for title/description/OG/canonical/JSON-LD, and it is guaranteed to be in the shipped
  output without any JS execution.
- **Per-page head management**: Vite itself documents nothing for head management; the React
  ecosystem answer is `react-helmet-async`. Its npm page (primary source): latest **3.0.0**,
  ~4.1M weekly downloads, not deprecated, actively maintained fork of the original Helmet,
  supports **React 16.6+ through 19** (on React 19 it leans on native `<head>` hoisting instead
  of the provider) (<https://www.npmjs.com/package/react-helmet-async>). For a **single-page**
  site this is unnecessary machinery — static tags in `index.html` suffice; revisit only when the
  site becomes multi-route with distinct titles (a static prerender plugin is then the safer
  SEO option than runtime injection, per §1.5).
- **Static hosting requirements** (<https://vite.dev/guide/static-deploy>): build to `dist/`,
  verify with `npm run preview` (not a production server). Set `base` correctly for GitHub Pages
  project sites (`/<repo>/`; `/` for user/org sites or custom domains). SPA fallback: hosts need
  the "rewrite everything to index.html" rule — Netlify/Vercel/Cloudflare Pages auto-handle it;
  Firebase config shows the explicit `source: "**" → /index.html` rewrite pattern. On plain
  GitHub Pages (no rewrites possible), the honest choices are hash-free single-page (fine —
  crawlers land on `/`) or prerendered per-route HTML files.

---

## 6. Accessibility-as-discoverability (W3C WAI)

The same structures that make a page accessible make it scannable by recruiters skimming in 30
seconds and machine-readable by crawlers (Google's title-link doc explicitly reads heading
elements, §1.1):

- **Unique, informative page titles**, most relevant info first (WCAG 2.4.2 Page Titled).
- **Headings that describe sections and form an outline**; correct semantic `<h1>`–`<h6>` order —
  "one of the most important tools for screen reader users", and styling alone is not enough
  (WCAG 2.4.6, 2.4.10, 1.3.1 Info and Relationships).
- **Descriptive link text** — avoid "click here"; include destination specifics (WCAG 2.4.4,
  2.4.9). For a portfolio this means link text like "View l1br3/stringset on GitHub", not a bare
  icon link.
- **Meaningful image alt text** (WCAG 1.1.1) — doubles as the `og:image:alt` discipline in §2.

Source: <https://www.w3.org/WAI/tips/writing/> (Easy Checks / Writing for Web Accessibility,
with the per-tip WCAG success-criterion numbers). WCAG overview: <https://www.w3.org/WAI/standards-guidelines/wcag/glance/>.

---

## 7. Recommendations, ordered by impact-to-effort

| # | Action | Effort | Impact | Primary source |
|---|---|---|---|---|
| 1 | Create `og-image.png` (1200x675, PNG, <5 MB) and add `og:image` + `og:image:width/height/alt` + switch `twitter:card` to `summary_large_image` + `twitter:image` (+ `twitter:image:alt`) in `index.html` | ~1 h | High — every link share (LinkedIn DMs, Slack, Discord, X, job-app cover links) currently unfurls as an icon-only card | ogp.me §2.1; archived X docs §2.2 |
| 2 | Add `<link rel="canonical" href="https://l1br3.com/">` | minutes | Medium — prevents www/http variants fragmenting the one page | title-link + JS SEO docs §1.1/§1.5 (canonical in HTML, not JS-injected) |
| 3 | Add JSON-LD to `index.html`: `ProfilePage` with `mainEntity` = `Organization` (name, url, logo, description, `sameAs` → GitHub org URL), plus an `ItemList` of `SoftwareApplication` items (name, description, url, applicationCategory, author) mirroring pinned repos | ~1–2 h | Medium-high — machine-readable identity + project list for search; no runtime JS needed | §1.2 tables; ProfilePage feature doc |
| 4 | Add `public/robots.txt` (trivial: allow all + `Sitemap:` line) and `public/sitemap.xml` (single homepage URL, canonical, absolute) | ~30 min | Low-medium for a one-page site, but free and enables Search Console verification/monitoring | §1.3 sitemap + robots docs |
| 5 | Ship real textual content server-side (project names, descriptions, tech keywords as actual HTML in `index.html` or prerendered), not only inside the React bundle; keep all links real `<a href>` with History-API routing | varies | High — content in the raw HTML indexes immediately, without waiting in the render queue; also the 30-second recruiter skim | JS SEO doc §1.5 |
| 6 | Create org profile README: public `.github` repo with `profile/README.md` — About blurb, project list linking back to l1br3.com | ~1 h per repo (one-time) | High — GitHub org page is the most-visited artifact employers see | §3 org README doc |
| 7 | Pin up to six repos; ensure each pinned repo has: About description, `https://l1br3.com` as About URL, 20 meaningful lowercase topics, and a 1280x640 social preview image | ~15 min/repo | High — pinned cards are the visual front door of the GitHub profile | §3 pins/topics/social-preview docs |
| 8 | Every member: personal profile README (repo == username, public, README.md) listing the org + featured repos; keep LinkedIn skills ≥ 5 and job titles consistent with the site | ~30 min/person | Medium-high — hiring evaluations triangulate site ↔ GitHub ↔ LinkedIn | §3 + §4 LinkedIn/SO data |
| 9 | Verify heading semantics: single `<h1>` matching the title, ordered `<h2>`–`<h3>` outline, descriptive link text ("View X on GitHub", not icons-only), alt text everywhere | ~1 h | Medium — SEO + recruiter skim + a11y simultaneously | §6 WAI tips |
| 10 | Measure: PageSpeed Insights + Search Console (submit sitemap, watch Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75); fix font-induced CLS and JS-induced INP | ~2 h + follow-up | Medium — CWV is a ranking/pagination-quality signal; free to check | §1.4 web.dev |
| 11 | When the site grows past one route: prerender per-route HTML (static host friendly) or adopt `react-helmet-async` (maintained, React 19-ready) for titles/descriptions per page; add SPA fallback rewrites on the host | later | Conditional | §5 Vite + react-helmet-async + JS SEO |

## 8. Open questions (could not verify from a primary source)

- **X/Twitter card docs are no longer served live**: `developer.x.com/...` and `docs.x.com`
  return redirects/404s for the markup and card-specific pages; the sizes above come from
  Wayback-captured copies of the official pages plus X's dev community forum (login-walled).
  Confirm whether docs.x.com has a new canonical location before relying on it long-term.
- **LinkedIn "5+ skills → 17x recruiter views / 33x messages"**: the figure is universally
  attributed to LinkedIn's own data, but no live LinkedIn-owned page carrying it was locatable
  (blog.linkedin.com domain-restricted search found nothing). Treat as directionally useful,
  verify before quoting with confidence.
- **How developers find jobs — channel-level survey data**: the 2024/2025 Stack Overflow surveys
  publish job-seeking *status* but not channel attribution ("recruiters found me via GitHub vs
  LinkedIn vs job boards"). If better data is needed, the 2022 SO survey's job-search questions
  or LinkedIn's annual Future of Recruiting report are the next places to look (both only
  partially primary).
- **og:image dimensions in the OG spec**: ogp.me specifies no minimum pixel size (platforms do).
  The 1200x675 recommendation is a de-facto cross-platform convention (X 2:1 + GitHub 2:1 +
  Facebook share docs); confirm Facebook's current minimum directly at Meta's share debugger docs
  if FB unfurls matter.
- **Whether Google's Software app rich result is worth targeting for free/OSS tools**: it
  requires `operatingSystem` + `offers` (price/currency) per Google's Software app feature doc —
  for free OSS the `offers` field is semantically awkward; the plain-vocabulary ItemList
  approach in §7 #3 is the pragmatic choice, but the alternative is untested here.
- **Search Console rich-result CTR gains** (Rotten Tomatoes +25% etc. in §1.2) are Google-cited
  case studies, not independent measurements; individual results will differ.
