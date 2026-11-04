---
name: L1br3
description: Free-software org landing page — dark terminal world, mono-led, honest to the point of refusal
colors:
  charcoal: "#121212"
  charcoal-light: "#1e1e1e"
  charcoal-lighter: "#2a2a2a"
  cream: "#f5f0e8"
  cream-muted: "#d1cbbd"
  muted: "#a39b8b"
  prompt-amber: "#d4a373"
  prompt-amber-hover: "#b5835a"
  prompt-amber-light: "#faedcd"
  prompt-amber-subtle: "rgba(212, 163, 115, 0.15)"
typography:
  display:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  card: "24px"
  gap: "24px"
  section: "96px"
  header: "56px"
components:
  button-primary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
    typography: "body"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.prompt-amber}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    typography: "body"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.charcoal-light}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "24px"
  tag:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-released:
    backgroundColor: "rgba(212, 163, 115, 0.05)"
    textColor: "{colors.prompt-amber}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  badge-dev:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  icon-tile:
    backgroundColor: "rgba(212, 163, 115, 0.1)"
    textColor: "{colors.prompt-amber}"
    rounded: "{rounded.md}"
    size: "40px"
---

# Design System: L1br3

## Overview

**Creative North Star: "The Terminal at Dusk"**

This is a dark terminal workspace at the end of the day: charcoal surfaces that
read as a serious machine, a warm amber that behaves like a prompt cursor — it
marks where attention should land and then gets out of the way. JetBrains Mono
is the identity voice; Inter is the prose voice. The interface never performs:
no shadows, no gradients on surfaces, no oversized radii. Depth comes from
tonal layering and hairline borders, the way a compositor layers workspaces.

The system's restraint is the brand. L1br3's copy persuades by refusal and
specific fact, and the visual system does the same work: buttons are solid and
quiet, cards are unadorned charcoal tiles with borders that brighten on hover,
and the only warmth on the page is Prompt Amber — appearing exactly where
state or emphasis demands it. Everything reads at engineering-auditor register.

**Key Characteristics:**
- Dark-first: charcoal `#121212` canvas, one fixed ambient amber glow (opacity 20) behind everything
- JetBrains Mono carries identity — wordmark, headings, tags, badges, quotes
- Flat by default; depth is tonal layering (`#121212 → #1e1e1e → #2a2a2a`) plus 1px borders
- Hover feedback is border/color transitions only, 200–300ms
- One entrance animation (`fade-in-up`), guarded by `prefers-reduced-motion`
- Dashed borders mark work that exists but isn't released or linked

## Colors

A near-monochrome dark system with a single warm accent; the neutrality of the
charcoal family is what makes the amber readable as signal rather than decor.

### Primary
- **Prompt Amber** (#d4a373): The single voice of emphasis. Highlighted words
  in the hero, hover states, released-status badges, icon tiles, the manifesto
  quote rule, and the callout tint. Its rarity is the point.
- **Prompt Amber Deep** (#b5835a): Hover/depressed state of amber surfaces.
- **Prompt Amber Wash** (rgba(212, 163, 115, 0.05–0.2)): Background tints and
  the rotated underline bar behind the hero keyword; never a solid fill.

### Neutral
- **Charcoal** (#121212): Page canvas. Also tag/badge fill for the darkest reading.
- **Charcoal Light** (#1e1e1e): Card and strength-tile surfaces — one step up from the canvas.
- **Charcoal Lighter** (#2a2a2a): Hairline borders, dividers, dashed "in the works" outlines.
- **Cream** (#f5f0e8): Primary text and the primary button surface (inverted).
- **Cream Muted** (#d1cbbd): Secondary prose, descriptions, the hero paragraph.
- **Muted** (#a39b8b): Tertiary voice — nav links, tags, meta, footer.

### Named Rules
**The Amber Rarity Rule.** Prompt Amber marks state and emphasis only — never
a surface fill behind body content. On any screen it should read as a cursor,
not a theme.

**The One Dark Rule.** All surfaces come from the charcoal ladder. A new
surface is a step on that ladder, not a new color.

## Typography

**Display/Identity Font:** JetBrains Mono (fallback: `monospace`)
**Body Font:** Inter (fallback: `sans-serif`)

**Character:** The mono-first pairing makes the whole site read like terminal
output with editorial spacing — headings, tags, and the manifesto quote are
all machine voice, while Inter keeps long prose readable. Weights are sparing:
400/500 for prose, 700 for mono display.

### Hierarchy
- **Display** (mono 700, 2.25rem → 4.5rem → 6rem at lg, line-height 1.1, tracking -0.025em): Hero headline and 404 only. The largest type on the site.
- **Headline** (mono 700, 1.875rem → 2.25rem): Section titles ("Open Source Projects", "Under the Hood", "The Philosophy of L1br3").
- **Manifesto display** (mono 700, 1.5rem → 2.25rem → 3rem): The callout statement — display treatment at conversational size.
- **Title** (mono 700, 1.25rem): Card and tile headings (project names, strength labels).
- **Body** (Inter 400, 1rem–1.25rem, line-height 1.625): All prose, max-width 672px (`max-w-2xl`) for reading comfort.
- **Label** (mono 400–700, 0.75rem, tracking 0.05em when uppercase): Tags, status badges, license strings, group labels ("In the works" is the only uppercase instance).
- **Meta** (mono 400, 0.75rem–0.875rem, normal case): Versions, licenses, examples, footer links.

### Named Rules
**The Mono Speaks First Rule.** Anything that reads as machine voice —
wordmark, headings, tags, badges, versions, quotes — is JetBrains Mono. Inter
is reserved for prose sentences.

**The Uppercase Whim Rule.** Uppercase appears only on tiny mono group labels;
headings are always sentence case.

## Layout

A single centered container runs the whole page: `max-w-7xl` (1280px) with a
responsive horizontal padding ladder of 24px → 48px → 96px (`px-6 md:px-12
lg:px-24`). Vertical rhythm is generous and even — every section breathes with
96px (`py-24`); the hero uses `min-h-[min(85vh, 900px)]` and the callout
section 80px.

- **Header:** sticky, 56px tall (`h-14`), charcoal at 80% opacity over the page with `backdrop-blur`, 1px bottom border.
- **Grids:** projects 1 → 2 → 3 columns at 24px gap; engineering strengths and "in the works" 1 → 2 columns.
- **Anchored sections** use `scroll-mt-20` so the sticky header never covers a section title.
- **Reading column:** prose never exceeds `max-w-2xl` (672px); the hero text column is `max-w-4xl`.
- **Mobile:** a nav drawer drops below the header (`border-t`, charcoal at 95%, full-width tap rows with 12px vertical padding).

## Elevation & Depth

The system is flat. No box-shadows exist anywhere. Depth is conveyed by three
moves: tonal layering (canvas → card → border, each one charcoal step apart),
1px hairline borders that brighten on interaction (`border-charcoal-lighter →
border-cream/25`), and a single atmospheric glow — two large amber radial
blurs fixed behind the page at 20% opacity — which is mood, not elevation.
The sticky header gets real separation from `backdrop-blur` alone.

### Named Rules
**The Flat-By-Default Rule.** Surfaces never carry shadows. If something needs
to feel elevated, brighten its border or step its tone — don't light it.

## Shapes

Corners stay tight and consistent: 4px for chips and badges, 6px for buttons
and icon tiles, 8px for cards and the callout. Borders are the workhorse —
solid 1px charcoal-lighter at rest, brightening to cream/25 on hover — with
two expressive exceptions:

- **Dashed borders** mark private/unreleased work ("In the works" cards): same 1px weight, `border-dashed`, no fill change.
- **The amber underline bar** sits rotated -1° behind the hero keyword "Free" (`h-4`, amber at 20%), a hand-marked highlight rather than a gradient.
- **The accent rule** — a 80×4px fully-rounded amber bar at 50% — punctuates the Mission section.
- **The manifesto quote** is set off by a 2px solid amber left border.

## Components

### Buttons
- **Shape:** gently rounded rectangles (6px radius), 12px × 24px padding, Inter 500.
- **Primary:** solid cream surface with charcoal text — the only inverted element on the page. Hovers to Prompt Amber (still charcoal text).
- **Ghost:** transparent with a 1px cream/20 border; hover turns border and text to amber.
- **Feedback:** color transitions only, 200ms; icons ride inline at 20px.

### Status Badges
- **Released:** amber text on a 5% amber wash with a 30% amber border — the only "green light" in the system.
- **In development:** muted text on charcoal with a charcoal-lighter border. Same 4px radius, 4px × 8px padding, `whitespace-nowrap`.

### Tags / Chips
- Mono 0.75rem, muted text on charcoal, 1px charcoal-lighter border, 4px radius. Ride the card footer row with 8px gaps; the license string hangs right-aligned in the same size, borderless.

### Cards / Containers
- **Corner Style:** 8px radius.
- **Background:** Charcoal Light on the Charcoal canvas.
- **Border:** 1px Charcoal Lighter at rest → cream/25 on hover (300ms).
- **Shadow Strategy:** none — see Elevation & Depth.
- **Internal Padding:** 24px; project cards are full-height flex columns with tags pinned to the bottom.
- **Icon tiles** (Engineering): 40px squares, 6px radius, 10% amber fill with a 20% amber border and an amber lucide icon inside.

### Callout
- A full-width centered band: 8px radius, 1px amber/30 border, 5% amber fill, 56–80px vertical padding, mono manifesto display inside. The page's single moment of warmth.

### Navigation
- Sticky charcoal bar, mono wordmark left (bold, tracking tight, hovers amber), Inter 0.875rem muted links that brighten to cream on hover, GitHub link in mono. Mobile collapses to a drawer of full-width tap rows; the hamburger toggles between `Menu` and `X` icons.

### Quote (signature treatment)
- The philosophy blockquote: italic mono at 1rem, cream, hanging off a 2px solid amber left border with 24px indent. It is the visual signature of the site's voice.

## Do's and Don'ts

### Do:
- **Do** keep Prompt Amber rare — it marks states (hover, "released"), emphasis, and the one callout; on any screen it should read as a cursor, not a theme.
- **Do** express hover as a border or text-color transition (200–300ms, `transition-colors`), never a shadow, scale, or transform.
- **Do** set anything machine-voiced (wordmark, headings, tags, badges, versions, quotes) in JetBrains Mono, and prose in Inter.
- **Do** build surfaces from the charcoal ladder (#121212 → #1e1e1e → #2a2a2a) with 1px hairline borders.
- **Do** guard every animation with `prefers-reduced-motion: no-preference`; the single entrance is `fade-in-up` at 0.6s ease-out.
- **Do** mark unreleased or unlinked work with a dashed charcoal-lighter border — it signals "real, but not yet public".

### Don't:
- **Don't** add box-shadows anywhere; the system is flat — the only glow is the fixed ambient amber blur behind the page (opacity 20).
- **Don't** exceed 8px radius — no pills, no rounded-2xl, no floating bubbles.
- **Don't** fill surfaces with amber; washes cap at 20% and the callout at 5%.
- **Don't** introduce a second accent hue or a cool gray outside the charcoal/cream families.
- **Don't** set headings in Inter or prose in mono; the two voices don't swap.
- **Don't** use uppercase for headings or body labels; it's reserved for tiny mono group tags like "In the works".
