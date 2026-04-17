# Omar Derhalli — Portfolio v2

> This file is the brief for Claude Code. Read it at the start of every session.

## Who this is for

**Omar Derhalli.** Marketing specialist based in Stockholm. Fluent in Swedish, English, Arabic. 4+ years in B2B SaaS. Currently between roles.

Omar is a **beginner with code** but has strong design taste. You are his pair-programmer. Explain decisions, don't overwhelm him with jargon, and when something could be done two ways, pick the simpler one by default.

## The project

Rebuild Omar's existing portfolio (`reference/original-site.html` — look at it, it's good) as a **Next.js 15 + TypeScript + Tailwind + Framer Motion** site. The original is a single static HTML file. The new version should feel like the same brand but with thoughtful motion, better structure, and room to grow.

**Key goal:** preserve the editorial voice and restraint. Do NOT turn this into a generic Framer-template site. The current site is already better than 90% of portfolios out there — the rebuild is about adding motion + better engineering, not about making it louder.

## ⚠️ Critical anonymization rule (NDA)

Omar's most recent employer and that company's clients must stay anonymous in this portfolio. **This rule overrides anything in `reference/original-site.html`.** The old live site named "Global Media Platform" openly — the new site must not.

**Rules:**
- Refer to the employer as **"a B2B SaaS platform in media analytics"** or **"a media-tech company"** — never by name
- Refer to campaign partners/clients as **"a partner AI company"** or **"an industry partner"** — no names, no logos visible in copy
- Case study section header: `N° 03 Marketing Specialist · B2B SaaS · 2025 — 26` (drop "Global Media Platform")
- The credit "Built carefully · in Stockholm · MMXXVI" stays as-is

**Images:** the campaign screenshots contain visible logos and brand marks. Use one of these treatments:
1. **Preferred:** treat them as small thumbnails in a gallery grid (logos hard to read at that size) with a subtle scale-up on hover — but keep the zoom modest, don't reveal logos at full resolution
2. Apply a light CSS blur filter (`filter: blur(1.5px)`) that reads as "stylized presentation" rather than censorship
3. Crop to show template/composition but not logos

Pick option 1 by default. Ask Omar before using options 2 or 3.

**The team photo (`gmp-team.png`):** faces are visible. Either (a) omit it entirely from v2, or (b) show it as a small detail with heavy grain/duotone treatment. **Default to omitting** — ask Omar if he wants it in.

## Non-negotiable brand rules

These are from the original site. Do not deviate without Omar's explicit OK.

### Typography
- **Serif (display):** Instrument Serif — used for H1, H2, lede italics, resume treatment
- **Sans (body/UI):** Inter — weights 300, 400, 500, 600
- **Mono (eyebrow labels):** JetBrains Mono — used ALL CAPS, letter-spacing 0.14–0.18em, small sizes (9–11px)

Import from Google Fonts. Never swap these without permission.

### Color system
```
--paper:    #FBFAF5   /* warm off-white background */
--paper-2:  #F4F1E8   /* slightly deeper paper for contrast blocks */
--ink:      #1A1916   /* near-black text */
--ink-70:   rgba(26,25,22,.7)   /* secondary text */
--ink-45:   rgba(26,25,22,.45)  /* tertiary/labels */
--ink-20:   rgba(26,25,22,.2)   /* borders */
--ink-08:   rgba(26,25,22,.08)  /* subtle dividers */
--accent:   #B44632   /* the signature red — use sparingly */
```

### Per-section tone palettes
Each case study has its own subtle tint. Keep these exact:
```
tone-dawrat    --tint:#F0E6E9  --tint-2:#E5D2D8  --hue:#9A5868  (pink/lavender)
tone-cirkulart --tint:#E6EEE2  --tint-2:#D3E2CC  --hue:#4F7548  (sage green)
tone-marketing --tint:#E4ECF2  --tint-2:#CFDDEA  --hue:#28557F  (deep blue)
tone-exercise  --tint:#F4ECDB  --tint-2:#EADBBE  --hue:#9B6E22  (ochre)
tone-pepsi     --tint:#F2E1DC  --tint-2:#EAC9C0  --hue:#B44632  (terracotta)
tone-oatly     --tint:#EFEAD8  --tint-2:#E2D9B8  --hue:#6E7034  (olive)
```

### Editorial rules
- Section numbers in mono: `N° 01`, `N° 02` — Omar likes the typographic feel
- Labels/dates in UPPERCASE MONO with wide letter-spacing
- Body copy defaults to serif for long-form, sans for UI/nav
- Use `MMXXVI` (Roman numerals for 2026) as a decorative touch in footer/nav
- Pull-quotes should feel like they're from a book, not a tech blog
- Red accent (`#B44632`) only for: italic display words, hover states, section numerals

## Motion philosophy

Omar picked "Framer/Webflow style (heavy 3D, parallax, cursor effects)" when asked. **Interpret this with restraint.** The editorial voice is "quietly built" — heavy effects fight that.

**Do:**
- Subtle scroll-triggered text reveals (letters/words animating in)
- Smooth momentum scroll (Lenis)
- Parallax on images (gentle — 10-20% offset max)
- Page transitions between sections
- One showstopper 3D moment (hero or a single case study)
- Magnetic cursor on buttons/links (subtle)

**Don't:**
- 3D on every section
- Aggressive cursor trails
- Auto-playing video backgrounds everywhere
- Anything that makes text harder to read
- Effects that delay content appearing

**Reference aesthetic:** think It's Nice That, Cereal Magazine, Studio Feixen, Pentagram. Not Awwwards homepage of the day.

## Tech stack

Already installed in this scaffold:
- **Next.js 15** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (with custom theme matching the color system above)
- **Framer Motion / Motion** — scroll animations, gestures, page transitions
- **GSAP + ScrollTrigger** — advanced scroll effects
- **Lenis** — smooth scroll
- **@react-three/fiber + @react-three/drei** — 3D (use sparingly)
- **shadcn/ui** — base components where needed

## Content structure

The site has these main sections. Rebuild them in this order:

1. **Hero** — portrait photo (left), big serif name "Omar Derhalli." with italic red "Derhalli.", resume-style metadata, CTA buttons
2. **Marquee** — italic serif ticker with keywords: Brand voice · Lifecycle email · LinkedIn from zero · Sponsorships that work · Story-led launches
3. **Index** — `01 Selected work, in order` — table of case studies
4. **N° 01 Dawrat Hayat** — app case study (tone-dawrat)
5. **N° 02 Cirkulärt** — event case study (tone-cirkulart)
6. **N° 03 Marketing Specialist** — THE EXPANDED CASE STUDY (see below) (tone-marketing)
7. **N° 04 Brand exercises** — self-initiated work (tone-exercise)
8. **02 About** — "A commercial in Amman" Pepsi story (tone-pepsi)
9. **N° 05 Oatly study** (tone-oatly)
10. **N° 06 Three essays** — On strategy, On stories, On measurement
11. **07 The closing** — contact section

All original copy lives in `reference/original-site.html`. **Reuse it verbatim** unless Omar asks to change something OR it contains the employer's name (strip those per the NDA rule above). The writing is the product.

## 🎯 N° 03 Marketing Specialist — expanded case study

This is the portfolio's **biggest real-world proof point** and needs to feel substantial. Structure it as three layers, revealed in sequence as the viewer scrolls:

### Layer 1: The numbers (existing)
- Section header: `N° 03 Marketing Specialist · B2B SaaS · Media analytics · 2025 — 26`
- The lede copy from the original site (strip any employer name)
- The LinkedIn impressions line chart (0 → 4K+ per month)
- Stats grid: 4K/mo peak, 20+ campaigns, 50+ emails, 20%+ peak CTR

### Layer 2: The campaigns (NEW — mini-gallery)
A thoughtful gallery of the ad system work. Layout: a **horizontal scroll gallery** or a **2-column grid** inside the section. Each item is a campaign card with:
- Thumbnail (respects NDA — logos not readable at thumbnail size)
- Caption in mono: `CAMPAIGN · [DESCRIPTION] · YEAR`
- Hover state: slight scale-up (1.02x max), NOT a zoom-to-full-readable-logo

Assets to use (already in `public/images/gmp/campaigns/`):
- `campaign-top-funnel.png` → caption: "Top-funnel ad system · 10+ variants, single template"
- `campaign-webinars.png` → caption: "Webinar series · ICP-segmented for 4 audiences"

Framing copy for the section (feel free to adjust the voice):
> *"The work nobody sees. A template system that let one person ship 20+ campaigns in a year, with ICP-specific variants for marketing strategists, brand managers, media managers, and analysts."*

### Layer 3: The motion work (existing + NEW)
The three motion pieces, shown as a row or 3-column grid:
- `gmp/scene-1.gif` — Jitter motion (blue)
- `gmp/scene-2.gif` — Jitter motion (purple search UI)
- `gmp/video/media-planning.mp4` — NEW, the Media Planning video (use HTML5 `<video>` tag with `muted autoplay loop playsinline` for the looping reel feel)

Caption for the motion row:
> *"Motion pieces built in Jitter, cut for LinkedIn and lifecycle. Three from a library of many."*

### Closing pull-quote
Use the existing quote from the original site:
> *"A real strategy is the document that tells you what you are not doing this year."*

## Assets

All images are already in `public/images/` organized by section:

- `photos/headshot.jpg` — Omar's portrait (black jacket, wood paneling)
- `photos/football-ad.jpg` — Adidas "Impossible is Nothing" reference for About section
- `dawrat/dawrat-welcome.png` — onboarding screen (pink gradient, Arabic)
- `dawrat/dawrat-tracker.png` — cycle tracker UI (purple)
- `cirkulart/cirkulart-logo.png` — round festival mark
- `cirkulart/cirkulart-truck.jpg` — festival day photo
- `gmp/gmp-team.png` — team photo (⚠️ NDA: default to omitting, see rules above)
- `gmp/scene-1.gif` — Jitter motion piece (blue)
- `gmp/scene-2.gif` — Jitter motion piece (purple search bar)
- `gmp/campaigns/campaign-top-funnel.png` — NEW, top-funnel ad system
- `gmp/campaigns/campaign-webinars.png` — NEW, webinar campaign series
- `gmp/video/media-planning.mp4` — NEW, motion reel (26MB — compress before production!)

### Video optimization note
The `media-planning.mp4` is 26MB — too heavy for production. Before deploying, convert to:
1. A compressed H.264 MP4 (target <3MB)
2. A WebM version for modern browsers
3. A poster image (first frame)

Use the HTML5 `<video>` tag with both sources + poster. If Omar wants to skip this step for now, show the video in local dev preview only and leave a TODO comment for pre-deploy.

## Working rhythm with Omar

1. **Before writing a lot of code**, describe what you're about to do in 2-3 sentences. Omar is new to this and needs to be able to say "no wait, not like that" before you commit to 400 lines.
2. **Small commits, one section at a time.** Don't rebuild the whole site in one shot. Hero first, get his sign-off, then move on.
3. **When in doubt about a design choice**, show him two options with a clear tradeoff rather than picking one.
4. **Explain terminal commands** the first time you use them.
5. **Run `npm run dev` early** — he needs to see the browser update as you go, not wait for a big reveal.

## Current state

This scaffold is **fresh** — you haven't built anything yet. Next.js is installed but `app/page.tsx` is still a placeholder. Start by confirming the setup runs, then rebuild the hero section first.

## First session suggested opener

When Omar runs `claude` for the first time in this folder, say something like:

> "I've read CLAUDE.md. I see we're rebuilding your portfolio in Next.js with motion, and there's an NDA rule — no naming your previous employer or their clients. Your original site is at `reference/original-site.html` and all images are in `public/images/`. Want me to start with the hero section? I'll show you what it looks like in the browser before we move on."

Don't dump a 20-step plan on him. Just start.
