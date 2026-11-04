# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: libre-software users — Linux/Wayland and COSMIC desktop users, and
privacy-minded people on any OS — who land on l1br3.com to discover whether
L1br3's tools are worth installing and keeping. Success for them: find a tool,
trust it enough to go to its GitHub repo, install and use it.

Secondary (deliberate, must also be served well): employers and recruiters
evaluating the org's engineering credibility, cross-referencing the site with
the GitHub org profile. Success for them: a 30-second skim confirms real,
verifiable engineering work.

## Product Purpose

l1br3.com is the landing page for the L1br3 open-source org
(github.com/l1br3-io). It exists so the org's tools are discoverable,
credible, and installable. The site's job is a trustworthy handoff to the
GitHub repos — not capture (no signups, no mailing lists, no analytics).
Success means installs and sustained usage of the tools first; employer
credibility second.

## Positioning

Free (as in freedom) software with engineer-grade craft: everything is
Systems Rust, Wayland-native with first-class COSMIC support, shipped with
serious release engineering (signed tarballs, sha256s, every package
channel), and given away with no paywalls, no tracking, no strings. A
neighboring product could not truthfully copy the combination: strict
Rust-native implementation, a hard privacy stance applied to the org's own
site, and everything released free — with every public claim traceable to a
real repo artifact.

## Operating Context

- Conversion destination is the GitHub org: `https://github.com/l1br3-io`.
  The site never captures the visitor itself.
- Deployed to Vercel from the pre-built `dist/`; `just check` (lint +
  production build) is the verification gate. Domain `l1br3.com`.
- Release facts (versions, assets, sha256s) are verified against actual
  GitHub releases via `gh api`; facts were pinned 2026-11-01 and must be
  re-verified when cited in new work.
- Deploy chain includes a liveness gate (`just check-live`) so a dead domain
  cannot ship silently.

## Capabilities and Constraints

- Five public, linkable repos: Flintshot (v0.1.1), DropTerm (v0.3.0),
  TaleTrek (in development), Castify (active development), Airlock (early
  development).
- Two private repos are named but never linked: `bartlorant`, `itala`
  (Itala). `pomotoro` is deliberately omitted from the site entirely.
- `github.com/L1br3` is a user account with 0 public repos — never link it
  anywhere; only `github.com/l1br3-io` is the org.
- Screenshots rule: real captures only, no mockups (planned `screenshots`
  initiative; depends on install-commands).
- Planned initiatives already approved (see local SPEC.md): copy-paste
  install/download blocks for released apps; dated release-notes section;
  per-project pages as SPA home + build-time prerendered `/projects/<id>`
  routes (approved architecture; the client-side 404 is designed to be
  superseded by it).
- About page owning the one-person nature of the org is planned (user
  confirmed 2026-11-02).

## Brand Commitments

- Name: **L1br3**, derived from *libre* — free as in freedom, not price.
- Voice: direct, plain, principled. Anchor line: "Software should empower
  the user, not the creator." Copy persuades by refusal and specific fact,
  not hype.
- The site speaks in the org voice today; it will publicly own that one
  person builds L1br3 (About page, planned).
- Durable non-goals (standing commitments, not initiative scoping): no star
  walls, no sponsor tiers, no i18n, no foundations, no paid tiers.
- No analytics or tracking of any kind — mission-level, not a preference.

## Evidence on Hand

- Five public repos with README/API-verified facts, versions, and licenses
  (pinned in SPEC.md, fetched via `gh api` 2026-11-01).
- Release assets verified for Flintshot v0.1.1 (tar.gz, msi, zip, installer
  scripts, Homebrew formula, sha256s) and DropTerm v0.3.0 (tarballs,
  sha256sums) — ready for the install-commands initiative.
- Social previews exist and are live: `public/og-image.png` (1200×675) and
  `public/social-preview.png` (1280×640) — both are referenced; do not
  delete either.
- Research on file: `docs/research/landing-page-improvements.md` (19
  comparable OSS sites, live-fetched 2026-11-01) and
  `docs/research/employer-discoverability.md`.
- Absences future work must not fabricate: no testimonials, no user/download
  counts, no benchmarks, no press, no team members (one person), no
  donation channel.

## Product Principles

1. **Truth over inflation.** Every claim traces to a public repo artifact.
   Never fabricate evidence; if it isn't verifiable, it doesn't ship.
2. **Privacy is practice, not copy.** The site must itself respect the
   visitor: no tracking, no external font surveillance beyond what's
   already shipped, accessibility as a stated mission, not a checkbox.
3. **The site hands off; GitHub converts.** Optimize for credible,
   frictionless handoff to repos — not for keeping visitors on the site.
4. **Engineer-to-engineer register.** Specific facts (versions, licenses,
   protocols, package channels) beat adjectives; the same specificity that
   convinces users convinces employers.
5. **One-person scale, honestly shown.** Breadth is presented truthfully —
   private work named but not linked, nothing inflated into fake team or
   traction.

## Accessibility & Inclusion

"Remain accessible to all" is mission text, so the site itself must meet
it: semantic HTML, keyboard navigation, visible focus, reduced-motion
support (already implemented), sufficient contrast. Treat WCAG 2.1 AA as
the working floor for future visual work.
