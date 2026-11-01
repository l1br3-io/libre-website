# Research: Landing-page improvements for l1br3.com, benchmarked against comparable OSS sites

Working research note (not committed guidance). Scope: what open-source organizations and
multi-project developers put on their websites that l1br3.com does not, and which of those
patterns are worth copying at 1-person-org scale. Every claim about a comparable site cites the
URL fetched. All 19 sites fetched live on 2026-11-01; failures and fallbacks are recorded in
§6. This note follows the conventions of
`docs/research/employer-discoverability.md`.

Bottom line up front: l1br3.com's SEO plumbing (OG/Twitter cards, JSON-LD, sitemap, noscript
fallback) already matches or beats most comparables. What it lacks is what nearly every
comparable has: **a download/install path** (≈17/19 comparables), **docs beyond the landing
page** (≈17/19), **a dated news/release section** (≈16/19), a **community venue link** (≈15/19),
and **any visible funding signal** (≈14/19) — plus **screenshots of its own software** (the
single cheapest credibility win; l1br3 ships a screenshot tool and shows no screenshots). Two
urgent items come first, though: (0) **the domain is currently unreachable** — `l1br3.com` has
no A/AAAA record (§1) — and (1) no visitor can try or obtain any project today.

---

## 1. Current state of l1br3.com

**The live site could not be fetched.** On 2026-11-01, `https://l1br3.com` failed DNS
resolution everywhere tried: WebFetch (`ENOTFOUND` for apex and `www`), local `curl`/`getent`,
and Cloudflare DNS-over-HTTPS — which shows the domain has Porkbun nameservers
(`curitiba.ns.porkbun.com` etc.) but **no A/AAAA record at the apex and NXDOMAIN for `www`**
(DoH responses for `l1br3.com/A`, `www.l1br3.com/A`, `l1br3.com/NS`, 2026-11-01). A
`https://l1br3.github.io/` mirror returns 404. Everything below is therefore sourced from the
repository that builds the site (which this repo is), and is labeled as such.

From the repo source (`/home/jpt/src/oss/l1br3/libre-website/index.html`, `src/App.tsx`,
`src/components/*.tsx`, `public/`):

- Single-page React 18 + Vite site, dark theme; sections in order: Header, Hero, ProjectsGrid,
  Callout, Engineering, Mission, Footer (`src/App.tsx`).
- Hero: "Building Free Software for Everyone" with two CTAs — "View GitHub" →
  `https://github.com/l1br3-io` and "Explore Projects" → `#projects` anchor (`src/components/Hero.tsx`).
- Projects grid: Flintshot (v0.1.1 released), DropTerm (v0.3.0 released), TaleTrek (in
  development), Castify (active development), Airlock (early development), each card linking to
  its GitHub repo, plus an "In the works" row for bartlorant and Itala linking to the org
  (`src/components/ProjectsGrid.tsx`).
- Header nav: Projects, Engineering, Mission (all in-page anchors); GitHub icon link
  (`src/components/Header.tsx`).
- Footer: GitHub link + copyright only (`src/components/Footer.tsx`).
- SEO plumbing already present and static (not JS-injected): canonical URL, full OG +
  `summary_large_image` Twitter card with a 1200×675 `og-image.png` and alt text, JSON-LD
  `ProfilePage` → `Organization` (`sameAs` → GitHub org) + `ItemList` of five
  `SoftwareApplication`s, a `<noscript>` project list, `public/robots.txt`, `public/sitemap.xml`
  (`index.html`, `public/`).
- **Absent** (verified across `index.html` and all components): screenshots or any product
  imagery; download/install instructions; per-project pages; docs; demo; news/blog/release
  notes; RSS/Atom; community links (chat/forum/mailing list); donate/sponsor; FAQ; roadmap
  page; testimonials/press; anything per-OS.

## 2. Comparable-site catalog

19 sites, fetched live 2026-11-01. Each entry: sections beyond hero → conversion elements →
community/funding → publishing cadence → distinctive steal. "Absent" = not present on the
fetched landing page.

### 2.1 Syncthing — https://syncthing.net

- Sections: Project, Downloads, Security, Foundation, Docs, Forum, Code, Donations. Absent:
  blog/news, FAQ, merch.
- Conversion: "Get Started" → downloads + guide; 3-feature grid (Private & Secure / Open / Easy).
  Absent: screenshots, demo, per-OS buttons on landing, stars, testimonials.
- Community/funding: Donations nav item; Syncthing Foundation; sponsor Kastelo (commercial
  support).
- Cadence: no dated news, no feed links on landing.
- Steal: the four "Open" pillars (protocol, source, development, discourse) — a reusable trust
  template; dedicated Security page paired with the security claims.

### 2.2 OBS Studio — https://obsproject.com

- Sections: Download, News (blog), Help, Forum, Contribute, Ideas, Knowledge Base, Privacy.
- Conversion: per-OS download buttons in hero — Windows 10/11, macOS 13+ with Intel/Apple-Silicon
  picker, Linux; current version + date surfaced ("33.0.1 – October 29th").
- Community/funding: OpenCollective, Patreon, tiered sponsor wall under the hero (Premier:
  YouTube/Logitech/Twitch; Diamond: NVIDIA/AMD/Intel/Yamaha/Steinberg; Gold: Overwolf);
  legal entity Wizards of OBS LLC.
- Cadence: blog exists; no RSS/newsletter links visible on landing.
- Steal: logo-only tiered sponsor wall directly under the hero (signals backing instantly);
  macOS arch picker; features written as workflow narratives, not checklists.

### 2.3 Zotero — https://www.zotero.org

- Sections: Groups, Documentation, Forums, Get Involved, Log In/Sign Up (sync service),
  Upgrade Storage, Blog, Developers, Jobs, comparison page ("Why Zotero").
- Conversion: six imperative feature sections ("Collect with a click."); single Download link
  covering Mac/Windows/Linux/iOS/Android; mobile store links. Absent: screenshots, demo,
  stars, testimonials on landing.
- Community/funding: paid storage plans; nonprofit framing ("a project of Digital Scholar …
  no financial interest in your private information"); forums; no donate button.
- Cadence: blog link only; no dated items or feeds on landing.
- Steal: funding pitch tied to privacy incentives; lightweight side-tool funnel (ZoteroBib) as
  a first touch for not-yet-users.

### 2.4 Joplin — https://joplinapp.org

- Sections: Plugins, News, Help/Docs, Forum (Discourse), Joplin Cloud plans, Donate, Downloads,
  Privacy; 5-language switcher.
- Conversion: press/testimonial carousel with attributed quotes (Lifehacker, PCMag "Editors'
  Choice", It's FOSS); six feature blocks each with its own CTA. Absent: screenshots on
  landing, demo video, per-OS buttons on landing, stars.
- Community/funding: Patreon, /donate page, Joplin Cloud paid subscription, ~19 sponsor logos
  including individual GitHub sponsors; Discord, Mastodon, Bluesky, YouTube, LinkedIn.
- Cadence: /news exists; no dates or feed links visible on landing.
- Steal: per-feature CTA pairing; press carousel with bylines and linked sources. Caution: the
  sponsor list mixes in essay-writing services (EssayPro, WritePaper) — see §5.

### 2.5 Graphite — https://graphite.rs → 301 → https://graphite.art

- Sections: Learn, Features, About, Blog, Volunteer, Donate, Launch (live web app); What's-new,
  current + upcoming features, newsletter, recent news with dates (Oct 2025 meetup; GSoC 2025).
- Conversion: **live in-browser app launch + community-art carousel with "Open this artwork
  and give it a try yourself" links**; two embedded YouTube videos (monthly update, tutorial).
  Absent: per-OS downloads (desktop builds funnel to Discord — a conversion leak), stars,
  testimonials.
- Community/funding: Donate section (membership/one-time); Volunteer page; Discord, Reddit,
  Bluesky, Twitter, YouTube; GSoC participation; community meetup.
- Cadence: dated blog posts; newsletter with inline confirmation; no RSS.
- Steal: openable sample artworks from the marketing page — the best in-browser demo pattern
  seen; video release updates.

### 2.6 Helix — https://helix-editor.com

- Sections: News (/news), external docs (docs.helix-editor.com), FAQ ("Frequent questions"),
  GitHub, Matrix.
- Conversion: none visual — no screenshots, demo, install commands, stars, or testimonials;
  one HN link as lightweight social proof ("Is it any good?" → "Yes."). FAQ contains prose
  comparisons vs Kakoune and Vim.
- Community/funding: OpenCollective ("Sponsor development on OpenCollective"); Matrix community.
- Cadence: /news exists; no dates or feeds on landing.
- Steal: humor-forward FAQ that preempts the obvious questions; philosophy one-liner
  ("No Electron. No VimScript. No JavaScript."); naming inspirations with rationale.

### 2.7 Zellij — https://zellij.dev

- Sections: Sponsor, About, News, Features, Documentation, Screencasts & Tutorials, Roadmap,
  FAQ, Repository; separate zellij.online site for the paid hosted service.
- Conversion: three platform download buttons (Linux/macOS/Windows) + **"Try Without
  Installing" one-liner launcher scripts for bash/zsh, fish, and PowerShell, each linking to
  the script source before you run it**.
- Community/funding: Sponsor nav item; disclosure that maintainers run a paid hosted
  session-sharing beta.
- Cadence: News section; no dates/feeds visible on landing.
- Steal: try-without-installing scripts per shell with view-source links — perfect for CLI
  tools; honest paid-hosting disclosure.

### 2.8 Tauri — https://tauri.app

- Sections: Guides, References (CLI), Blog, Releases, Tauri 1.0 docs, security and size
  deep-dive pages; 6-language docs.
- Conversion: prominent multi-shell "Create a Project" install tabs (sh/PowerShell/fish/npm/
  yarn/pnpm/deno/bun/Cargo — 9 variants); four feature cards (security and size are
  first-class). Absent: screenshots, demo, stars, testimonials.
- Community/funding: GitHub Sponsors (~33 individuals listed) + Open Collective (~80 backers
  incl. 1Password, Sentry, Sourcegraph); supported by CrabNebula; Discord, X, Bluesky,
  Mastodon.
- Cadence: blog + dedicated /release/ notes page; **RSS at https://v2.tauri.app/rss**; no
  newsletter.
- Steal: multi-shell install-command tabs; Ctrl+K docs search; security/size as headline
  features with dedicated pages.

### 2.9 Lapce — https://lapce.dev → 301 → https://lap.dev/lapce/

- Sections: Lapce Docs (docs.lapce.dev), Plugins (plugins.lapce.dev), per-platform downloads
  (Linux x86/ARM tar.gz, Windows .msi + portable, macOS universal .dmg — all pointing at
  GitHub "latest" release URLs so links never stale); sibling-project grid (Lapdev, Floem).
- Conversion: **GitHub star badge "38.6K"** shown; feature bullets incl. "Lightning fast"
  (keystroke lag "will be treated as a bug"). Absent: screenshots, demo video, testimonials.
- Community/funding: Discord; no funding links on this page (funding lives with the
  company-side Lapdev product).
- Cadence: version number (0.4.2) shown; no dated changelog/feed on page.
- Steal: cross-promotion grid of sibling projects; downloads that deep-link GitHub "latest"
  so links never go stale.

### 2.10 KeePassXC — https://keepassxc.org

- Sections: Download, Blog, **Screenshots**, Docs/FAQ, Team, security-audits page; Donate in
  footer.
- Conversion: dedicated Screenshots page in main nav; ANSSI CSPN government security
  certification badge and section. Absent: per-OS buttons on landing (single Download link),
  package-manager instructions, stars, testimonials.
- Community/funding: /donate page; Bluesky/Mastodon; no Sponsors/OpenCollective named on
  landing.
- Cadence: **blog doubles as release notes with dates** — 2.8.0 stable (2026-10-21), 2.8.0-beta1
  (2026-09-23), 2.7.12 (2026-03-10), 2.7.11 (2025-11-23); no RSS link.
- Steal: blog-as-release-notes cadence (sustainable for a small team); certification/audit as
  a separate credibility page; no-nonsense value framing ("ad-free, tracker-free, cloud-free").

### 2.11 fish shell — https://fishshell.com

- Sections: per-feature tutorials, Documentation, FAQ, Blog, downloads per OS, Release
  History with dates, Development, Need Help?
- Conversion: **a WebP screenshot beside every feature** (autosuggestion, colors, web config…);
  an exhaustive per-OS/per-package-manager install matrix on the landing page (brew, MacPorts,
  .pkg, PPA, dnf, pacman, emerge, nix, guix, FreeBSD/NetBSD/OpenBSD, Cygwin, MSYS2…); source
  tarball with SHA256; dated release list (3.6.4 Dec 2023 → 4.9.3 Sep 2026). Absent: demo
  video, stars, testimonials.
- Community/funding: Matrix, mailing list, Stack Exchange tag, GitHub issues; **no donation
  mechanism at all**.
- Cadence: very frequent dated releases on the landing page; blog link; no feed links.
- Steal: screenshot-per-feature layout — the best low-tech visual proof pattern; copy-block
  install commands per package manager.

### 2.12 SerenityOS — https://www.serenityos.org

- Sections: FAQ, Discord, man pages, birthday-post archive (years 1–5), archived bug bounty,
  screenshots.
- Conversion: screenshot section; strong personal voice ("a love letter to '90s user
  interfaces"). Absent: downloads, demo, stars, testimonials.
- Community/funding: Discord; archived bug bounty honestly labeled; no donations.
- Cadence: annual birthday retrospective posts — a deliberately minimal cadence.
- Steal: honest "archived" labeling; annual project-retrospective posts as the lowest-
  maintenance publishing format that exists.

### 2.13 Ladybird — https://ladybird.org

- Sections: About, News, Get involved (copyable 3-step build quickstart), Sponsors, FAQ,
  Donate, Organization; newsletter signup.
- Conversion: no binaries — a clone-and-run quickstart for developers; positioning by refusal
  ("Just a browser", "No monetization", "No 'default search deals'"). Absent: screenshots,
  demo, stars, press.
- Community/funding: Donorbox (one-time/monthly); tiered sponsorships Platinum $100k / Gold
  $50k / Silver $10k / Bronze $5k / Copper $1k (Platinum: FUTO, Shopify, Cloudflare); 501(c)(3);
  Discord.
- Cadence: **monthly "This Month in Ladybird" newsletter with dates** (2026-05-31 → 2026-09-30);
  **RSS at https://ladybird.org/posts.rss**.
- Steal: blunt FAQ that answers the hard questions head-on (fork status, sponsor influence,
  C++ vs Rust); runway-transparency pledge; monthly newsletter as the anchor cadence.

### 2.14 Krita — https://krita.org/en/ (fetched via reader; landing is JS-heavy)

- Sections: News on the homepage, features, resources/plugins, artist community, license,
  artist interviews, development fund ("Give back"); KDE-backed; **site in 25+ languages**.
- Conversion: features framed as artist growth; **artist interviews as long-form testimonials**
  (dated, 2020–2022); community forum (Krita-Artists). Download page
  (https://krita.org/en/download/, verified) offers Windows Installer, macOS .dmg, Linux, Steam.
- Community/funding: development fund contribution CTA on the homepage; volunteers framing.
- Cadence: **dated monthly development reports + release announcements on the homepage**
  (Oct 2026 report 2026-10-10; 5.3.4/6.0.4 release 2026-09-15); **RSS at
  https://krita.org/en/index.xml**.
- Steal: monthly report format that pairs dev news with featured community artwork; user
  interviews as deep testimonials.

### 2.15 RustDesk — https://rustdesk.com

- Sections: Pricing, Docs, Blog, Support, Web Client, FAQ (wiki), Pro License Portal, About,
  Team; ~11 languages.
- Conversion: **hard-number social proof** (113K+ stars, 15K+ forks, 30M+ client downloads,
  10M+ Docker pulls); self-hosting 3-step Docker one-liner; positioning vs TeamViewer/AnyDesk;
  survey-based user segmentation (1,000+ respondents: 37% IT support, 29% remote work…).
  Absent: screenshots, demo video, testimonials.
- Community/funding: paid Pro licenses/server (Purslane Tech Pte. Ltd.); Discord, Reddit, X,
  YouTube; no donations.
- Cadence: blog with recent posts (1.5.0 WebRTC; RustDesk vs VNC; vs ScreenConnect);
  **RSS at /rss.xml**; no newsletter.
- Steal: one-line self-host install via downloadable compose file; official-domain
  anti-phishing warning; comparison posts as SEO/positioning content.

### 2.16 Dioxus — https://dioxuslabs.com (apex; www did not resolve)

- Sections: Learn (versioned docs 0.6/0.7), per-platform guides (Web/Desktop/Mobile/Fullstack)
  in the header, Components, Blog; footer ecosystem projects (Taffy, Blitz, CLI, SDK).
- Conversion: "Take a tour" video link; **GitHub star badge "24.5k"**; "Trusted by top
  companies" heading — with no logos visible (an empty-trust failure mode). Absent:
  playground, screenshots, testimonials.
- Community/funding: GitHub, Discord, Twitter, YouTube; **no funding mechanism at all**.
- Cadence: blog link; no dates/feeds on landing.
- Steal: versioned docs paths; sibling-ecosystem grid; friendly sign-off ("Build cool things").

### 2.17 Ghostty — https://ghostty.org (JS-rendered; fetched via reader)

- Entire site as rendered: ASCII-art logo, one-line pitch ("fast, feature-rich, cross-platform
  terminal emulator that uses platform-native UI and GPU acceleration"), and two links:
  Download, Documentation. No sections beyond that on the landing page.
- Meta: complete OG/Twitter card with a 1800×3200 social-share image.
- Steal (by counter-example): minimalism works only with pre-existing fame (Mitchell
  Hashimoto). For an unknown org it is the opposite of what's needed — but the 9:16
  social-card image is a nice touch for link unfurls.

### 2.18 Neovim — https://neovim.io

- Sections: About, Vision charter, Roadmap, Screenshots, News, Documentation, Sponsors,
  **Store** (store.neovim.io), FAQ, GUI list, chat (Matrix + IRC), logo kit (CC BY, zip).
- Conversion: "Install Now" + "Get Plugins" CTAs; embedded intro video; **three attributed
  "Impressions" quotes — one from Bram Moolenaar, Vim's creator**; sponsor cards.
- Community/funding: sponsorship page ("100% to developers"), Bitcoin address, merch store;
  Matrix, IRC, GitHub Discussions, Stack Exchange.
- Cadence: dated news (GSoC 2026 — 2026.02; Neovim 0.11 — 2025.03); archive; release-tag Atom
  feed (github.com/neovim/neovim/tags.atom); no site-news feed.
- Steal: charter/vision as a top-level page; feature bullets that each link to proof
  (docs/demos); free logo/brand kit for press and contributors.

### 2.19 Zig — https://ziglang.org

- Sections: Download & Documentation, Introduction (+ overview, code samples), News, Devlog
  (2026), Source on **Codeberg**, Community, ZSF; landing translated into 9 languages.
- Conversion: **runnable code sample with terminal output in the hero**, annotated
  pedagogically ("Try commenting out this line!"). Absent: screenshots, demo video, stars,
  testimonials.
- Community/funding: Zig Software Foundation (501(c)(3), founded 2020) pays core contributors;
  named corporate sponsors (TigerBeetle, Blacksmith, ZML, Silares, Synadia); explicitly
  decentralized community ("no concept of 'official' or 'unofficial'" spaces).
- Cadence: News + a Devlog section; no dates/feeds on landing.
- Steal: a tiny runnable example as the hero "demo" — zero screenshots needed; explicit
  community-decentralization stance instead of a chat link.

## 3. Cross-cutting patterns most comparables have and l1br3.com lacks

Ranked by prevalence across the 19 fetched comparables.

| # | Pattern | Roughly who (all fetched 2026-11-01) | l1br3.com |
|---|---|---|---|
| 1 | A way to **get the software**: per-OS downloads, install commands, or self-host snippet (17/19 — all but Graphite, SerenityOS) | OBS (per-OS + arch picker), fish (full package-manager matrix), Zellij (buttons + try-scripts), Tauri (9-shell tabs), Lapce (per-OS binaries), Krita (Win/mac/Linux/Steam), RustDesk (self-host one-liner), Zotero, Joplin, Helix, KeePassXC, Syncthing, Neovim, Zig, Dioxus, Ghostty, Ladybird (build quickstart) | none — repo links only |
| 2 | **Docs / learn section** beyond the landing page (17/19) | Syncthing, OBS, Zotero, Joplin, Graphite, Helix, Zellij, Tauri, Lapce, KeePassXC, fish, Krita, RustDesk, Dioxus, Ghostty, Neovim, Zig | none |
| 3 | **News/blog section with dates on or near the landing page** (16/19; dated on-page: KeePassXC, Krita, Ladybird, Neovim, fish, Graphite) | all but Syncthing, Ghostty | none |
| 4 | **Community venue linked** — chat, forum, or explicit decentralized stance (15/19) | Helix (Matrix), Zellij, OBS (forum+Discord), Tauri (Discord), Lapce (Discord), Joplin (Discourse+Discord), Syncthing (forum), Zotero (forums), fish (Matrix+list), SerenityOS (Discord), Ladybird (Discord), Krita (forum), RustDesk (Discord), Dioxus (Discord), Neovim (Matrix/IRC), Zig (stance) | none |
| 5 | **Funding/donation signal** (14/19) | Helix (OpenCollective), Tauri (GH Sponsors + OC), Zellij (Sponsor), KeePassXC (Donate), Syncthing (Donations+Foundation), Joplin (Patreon+Donate), Graphite (Donate), Ladybird (Donorbox+tiers), Krita (dev fund), Neovim (Sponsors+store), Zig (ZSF+corporate), OBS (OC+Patreon), Zotero (paid storage/nonprofit), RustDesk (paid Pro) | none |
| 6 | **Screenshots or product imagery** (6/19) | fish (one per feature), KeePassXC (Screenshots page), SerenityOS, Neovim (Screenshots page), Graphite (community art), Krita (feature art) | none |
| 7 | **FAQ** (8/19) | Helix, Zellij, Ladybird, Neovim, fish, KeePassXC, RustDesk (wiki), SerenityOS | none |
| 8 | **RSS/Atom feed** discoverable on the landing page (5/19) | Tauri (/rss), Ladybird (/posts.rss), Krita (/en/index.xml), RustDesk (/rss.xml), Neovim (tags.atom) | none |
| 9 | **GitHub star badge** (3/19) | Lapce (38.6K), Dioxus (24.5k), RustDesk (113K+) | none (fine — see §5) |
| 10 | **Testimonials / press quotes / interviews** (5/19) | Joplin (press carousel), Neovim (3 quotes incl. Vim's creator), Krita (artist interviews), Helix (HN link), Zotero (comparison page) | none |
| 11 | **In-browser demo / playground / runnable sample** (2/19) | Graphite (launchable web app), Zig (runnable hero snippet) | none |

Read: items 1–5 are table stakes — the absence of all five at once is what makes l1br3.com read
as a placeholder rather than an organization. Items 6–8 are the credibility multipliers.
Items 9–11 are optional prestige plays.

## 4. Ranked recommendations for l1br3.com

Effort: S ≈ hours, M ≈ 1–3 days, L ≈ a week or ongoing. Priority: P1 = do now, P2 = next,
P3 = later/skip-able. **★ = highest credibility per unit of effort for a 1-person org.**
Honesty note: a 1-person org cannot run OBS's program. The starred set (4 items) is what
moves l1br3.com from "placeholder" to "small serious org" for roughly a weekend of work.

### (a) Content / section additions

| Rec | What | Why (cited) | Effort | Pri |
|---|---|---|---|---|
| a1 ★ | **Restore the domain** — add the A/AAAA (and www) records at Porkbun, then add a CI or `just` recipe that curls the live URL so silent DNS/hosting rot is caught | l1br3.com is unreachable today (§1); every comparable's investment assumes a resolving domain | S | **P1** |
| a2 ★ | **Per-project pages** (or per-project deep sections): one route per project — one-line pitch, screenshot or demo GIF, install/download, status, repo link. Prerendered static HTML, real `<a href>` | Lapce keeps docs + plugins per subdomain (https://lap.dev/lapce/); Tauri/Dioxus/Zotero/Joplin all route features to dedicated pages; a projects grid with repo-only links is rarer than per-project pages among comparables | M | **P1** |
| a3 ★ | **Screenshots / demo GIF per released project** — Flintshot is literally a screenshot tool; its own annotated capture is a self-demonstrating hero image | fish pairs a WebP screenshot with every feature (https://fishshell.com); KeePassXC and Neovim keep dedicated Screenshots pages (https://keepassxc.org, https://neovim.io); Graphite's art carousel is the same trick (https://graphite.art) | S | **P1** |
| a4 ★ | **Install/download instructions for released apps** (Flintshot, DropTerm): `cargo install`, release-asset links per OS, distro package status. For CLI-ish tools consider Zellij's "try without installing" one-liner | 17/19 comparables (§3 #1): OBS per-OS buttons (https://obsproject.com), fish package matrix (https://fishshell.com), Zellij try-scripts (https://zellij.dev), Lapce GitHub-"latest" links (https://lap.dev/lapce/) | S–M | **P1** |
| a5 | **FAQ** answering the real questions: Why COSMIC/Wayland-only for DropTerm/Airlock? Cross-platform plans for Flintshot? Why Rust? How can I help? | Helix's FAQ carries its comparisons and humor (https://helix-editor.com); Ladybird's FAQ answers hostile questions bluntly (https://ladybird.org); Neovim's FAQ preempts objections (https://neovim.io) | S | P2 |
| a6 | **Roadmap/status page** — formalize the status labels into a small "what's next" list, even one paragraph per project | Zellij has a Roadmap nav item (https://zellij.dev); Neovim a Roadmap page (https://neovim.io); Ladybird states Alpha timing in FAQ (https://ladybird.org) | S | P2 |
| a7 | **About page** — who is L1br3, one person, why; keep the personal voice | SerenityOS's "by us, for us" voice (https://www.serenityos.org); KeePassXC names its Team (https://keepassxc.org); a human behind the org is a credibility asset, not a weakness, at this size | S | P2 |
| a8 | Testimonials/press — only once real quotes exist (users, distro packagers, COSMIC upstream) | Joplin press carousel (https://joplinapp.org); Neovim's Bram quote (https://neovim.io); Krita interviews (https://krita.org/en/) | S (when material exists) | P3 |

### (b) Community / funding

| Rec | What | Why (cited) | Effort | Pri |
|---|---|---|---|---|
| b1 ★ | **One donation channel** (GitHub Sponsors fits a GitHub-native org) + a small "Support L1br3" section. Expect signaling value, not salary | 14/19 comparables have a funding signal (§3 #5); the *minimal* version — Helix's single OpenCollective line (https://helix-editor.com) or KeePassXC's footer Donate (https://keepassxc.org) — is a few hours | S | P2 |
| b2 | **Community venue: GitHub Discussions first**, chat only when there is demand. Link it from the footer | Helix's Matrix line (https://helix-editor.com); Neovim runs GitHub Discussions + Matrix + IRC (https://neovim.io); Ladybird's Discord (https://ladybird.org). A ghost-town Discord is worse than none — Graphite funnels desktop downloads through Discord and it reads as a leak (https://graphite.art) | S | P2 |
| b3 | Contributor quickstart — a copyable "clone and run" block for one project, a la Ladybird's 3-step build | Ladybird Get-involved quickstart (https://ladybird.org); Zig's annotated runnable snippet (https://ziglang.org) | S | P2 |
| b4 | Sponsor wall / tiered sponsorship / merch / foundation — **do not build yet** | OBS and Ladybird tiers work because sponsors exist (https://obsproject.com, https://ladybird.org); Neovim's store rides a huge userbase (https://neovim.io) | — | P3 (skip) |

### (c) Publishing / cadence

| Rec | What | Why (cited) | Effort | Pri |
|---|---|---|---|---|
| c1 ★ | **Dated news/release notes on the site** — every release (even 0.1.x) gets a dated entry: what changed, screenshot if visual. KeePassXC's blog-as-release-notes is the model | KeePassXC blog dates 2026-10-21, 2026-09-23, 2026-03-10… (https://keepassxc.org); fish's dated release history on the landing page (https://fishshell.com); l1br3 already hardcodes version strings — the content exists | S | **P1** |
| c2 | **RSS/Atom feed** for that news section | Tauri (https://v2.tauri.app/rss), Ladybird (https://ladybird.org/posts.rss), Krita (https://krita.org/en/index.xml), RustDesk (/rss.xml) — RSS is alive specifically in the libre-software audience l1br3 wants | S | P2 |
| c3 | Occasional dev-notes posts (how Flintshot grabs Wayland buffers; why Airlock needs cosmic-comp internals) — release-driven, no promised schedule | SerenityOS proves an annual birthday post is a legitimate cadence (https://www.serenityos.org); Krita's monthly reports pair news with community output (https://krita.org/en/) | M each, opportunistic | P2 |
| c4 | Monthly newsletter — only after c1/c3 have traction | Ladybird's "This Month in" is anchored by a paid team (https://ladybird.org); Graphite's newsletter needs an audience first (https://graphite.art) | — | P3 |

### (d) Technical / site-quality

| Rec | What | Why (cited) | Effort | Pri |
|---|---|---|---|---|
| d1 ★ | **Make the news + per-project pages real prerendered HTML** (static routes), not JS-only; keep the existing static JSON-LD/OG discipline per route and extend `sitemap.xml` | Google's render queue delays JS-only content (`docs/research/employer-discoverability.md` §1.5); every multi-page comparable serves static HTML — Krita runs Hugo, Tauri/Zellij static generators with feeds (https://krita.org/en/, https://zellij.dev) | M | **P1** (ships with a2) |
| d2 | Per-project OG images (1200×675) so each route unfurls distinctly | Ghostty's dedicated 1800×3200 share card (https://ghostty.org); l1br3 already has the pattern once — replicate per project | S | P2 |
| d3 | Alt text + captions for all new screenshots (WCAG 1.1.1) | Same structures serve a11y and the 30-second skim (`docs/research/employer-discoverability.md` §6) | S | P2 |
| d4 | Copy-able install blocks with OS tabs (reuse Tauri's tabbed pattern even for 2–3 shells) | Tauri's 9-variant tabs (https://tauri.app); Lapce's GitHub-"latest" deep links never go stale (https://lap.dev/lapce/) | S | P2 (with a4) |
| d5 | Site-liveness check in CI/justfile (curl the deployed URL post-deploy) | The domain rot in §1 was found by accident | S | P1 |
| d6 | Multi-language site | Krita 25+ languages, RustDesk ~11, Zig 9 (https://krita.org/en/, https://rustdesk.com, https://ziglang.org) — all have translator communities | L | P3 (skip) |

### Best credibility-per-effort sequence

1. a1/d5 — fix DNS + liveness check (hours; the site literally does not exist right now)
2. a3 — screenshots/GIFs (hours; biggest visual jump)
3. c1 — dated release notes (hours; content already implicit in the grid)
4. a4 — install/download instructions for the two released apps
5. a2+d1 — per-project prerendered pages (the one "M" item; do it after the above prove out)

## 5. What comparables do that L1br3 should NOT copy

- **Star-count and download-stat walls** (RustDesk's 113K stars / 30M downloads,
  https://rustdesk.com; Lapce's 38.6K badge, https://lap.dev/lapce/). These work at scale; at
  l1br3's scale the same widgets display three-digit numbers and shrink perceived size.
- **Tiered sponsor walls with empty tiers** (OBS Premier/Diamond/Gold, https://obsproject.com;
  Ladybird's $1k–$100k tiers, https://ladybird.org). A tier grid needs sponsors to fill it; an
  empty one advertises absence. Helix's single OpenCollective line (https://helix-editor.com)
  is the honest small-org equivalent.
- **"Trusted by top companies" with no logos** — Dioxus ships exactly this failure mode
  (https://dioxuslabs.com). Never claim trust you can't name.
- **Volume over fit in sponsor listings** — Joplin's wall mixes essay-writing services
  (EssayPro, WritePaper) into an OSS page (https://joplinapp.org); for a privacy-first libre
  brand, curate or skip.
- **Discord as a download funnel** — Graphite routes desktop builds through Discord
  #announcements (https://graphite.art). For an unknown org this is a hard conversion wall and
  contradicts "accessible to all."
- **Minimalist landing as a statement** — Ghostty's two-link page (https://ghostty.org) works
  because of who ships it. l1br3's problem is the opposite: nobody knows the products yet.
- **Paid cloud/hosting tiers** (Joplin Cloud https://joplinapp.org/plans/, Zellij.online
  https://zellij.online, RustDesk Pro https://rustdesk.com/pricing). Legitimate, but they
  divide a 1-person org's attention before any project has a userbase.
- **Foundation / legal entity now** (Ladybird 501(c)(3) https://ladybird.org, ZSF
  https://ziglang.org, Syncthing Foundation https://syncthing.net/foundation). Governance and
  paperwork without a contributor community is overhead l1br3 can't spend yet.
- **Multi-language site** (Krita 25+, Zig 9, RustDesk ~11 — same citations as d6). Translation
  is a standing maintenance tax; English-only is the right scope for now.
- **Homepage political statements** (Syncthing's Ukraine statement,
  https://syncthing.net). The Mission section already carries the values; going further is a
  choice with costs a tools org doesn't need to pay.

## 6. Method notes, fetch failures, and open questions

- **l1br3.com unreachable (primary-source failure):** WebFetch and local `curl`/`getent` all
  failed; Cloudflare DoH confirmed no A/AAAA at the apex and NXDOMAIN for `www` while Porkbun
  NS records exist. `https://l1br3.github.io/` → 404. Current state (§1) is sourced from this
  repository instead — labeled throughout. If the records are restored, re-fetch and re-verify
  §1 before acting on it.
- **graphite.rs** → 301 → https://graphite.art (fetched at the redirect target).
- **lapce.dev** → 301 → https://lap.dev/lapce/ (fetched at the redirect target). The Lapce
  site is now company-branded (Lapdev) — its funding model lives off-page.
- **krita.org** returned empty HTML to the fetcher (JS-heavy); catalogued via a full-text
  reader pass, and the download page was verified separately by fetching
  https://krita.org/en/download/.
- **ghostty.org** is JS-rendered; the reader captured only logo + tagline + two links + meta
  tags — which is itself the finding (§2.17, §5).
- **www.dioxuslabs.com** did not resolve; the apex https://dioxuslabs.com did.
- Claims above describe what each fetched landing page showed. Several sites certainly have
  more than their landing page advertises (e.g., OBS and Joplin almost certainly have feeds;
  KeePassXC's donate page mechanisms unlisted here) — verify at the linked pages before
  relying on an "absent" for planning.
