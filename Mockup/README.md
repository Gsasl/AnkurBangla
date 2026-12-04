# AnkurBangla — AI-Powered Waste-to-Soil & Hyperlocal Circular Compost Ecosystem

> **Tagline:** *Earn from Trash. Grow Odor-Free with Your Neighborhood.*  
> **Competition:** Aethermind 2026 — The National Innovation Challenge (BUCC, BRAC University)  
> **Track:** Agriculture (Agro / Agritech) | **UN SDG Targets:** SDG 12.5 (Primary) & SDG 11.6 (Secondary)  
> **Round 1 Status:** 100% Static Frontend Mockup (Zero backend, database, external API, or AI/ML inference code before Dec 11, 12:00 PM)

## Folder Structure

```text
ankurbangla-web-mockup/
├── index.html                  # Claude-inspired multi-page workspace shell
├── render.yaml                 # Render static site blueprint
├── LICENSE                     # MIT Open Source License
├── README.md                   # Project overview, deploy steps & AI disclosure
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Color palette, typography & spacing variables
│   │   ├── layout.css          # Collapsible Claude-style sidebar, drawers & modals
│   │   └── components.css      # Interactive diagrams, tree hero, rate cards & charts
│   ├── js/
│   │   ├── data.js             # Verified Dhaka data, rate card, scans, shop & APA 7 refs
│   │   ├── state.js            # Client-side state (wallet, cart, pickups, local photos)
│   │   ├── router.js           # Hash-based multi-page router (#/home .. #/research)
│   │   ├── tree.js             # Wide Dhaka 2D Canvas tree animation & strict post-growth reveal
│   │   ├── visuals.js          # Interactive SVG charts, Dhaka ward map & exploded diagrams
│   │   ├── pages.js            # 10 dedicated feature pages matching every pitch slide
│   │   └── app.js              # Bootstrapping, sidebar, photo gallery, cart & toasts
│   └── svg/
│       └── logo.svg            # AnkurBangla sprout emblem
└── nurseries/
    ├── README.txt              # Photo placement guide
    └── 1.svg ... 6.svg         # Fallback placeholders (replace with 1.jpg ... 6.jpg)
```

## Dedicated Pages (Zero Long-Scroll Dumping)

1. **`#/home`** — Home & Loyalty Hub (Wide Dhaka 2D Tree Animation, Wallet Progress, Combined Pickup, 3-Step Flow)
2. **`#/problem`** — Slide 01: Dhaka's Waste & Rooftop Gap (Interactive 6,460 T/day Donut Chart, 60% vs. 34% Gap Visual, BanglaBin Complementarity Matrix)
3. **`#/loop`** — Slide 02: Zero-Supplier Closed Loop (3-Layer Hybrid Bosta Cutaway, 1:3:10 Citrus Fermentation Calculator, C:N & Moisture Balance Simulator)
4. **`#/intake`** — Bilingual Rate Card & Banglish Quick-Intake (Claude-style Prompt Composer, Unicode NFC, Deterministic `৳14/৳4/৳3` Math, Live JSON & Google PAIR Controls, Dhaka Pin-Drop Map)
5. **`#/track`** — Live Pickup Tracker (6-digit Tracking ID lookup & 4-stage status stepper)
6. **`#/scanner`** — Slide 03: Non-Wrapper AI & Safety Scanner (4 Preset Scans, Graceful Failure `0.42`, Thin-Wrapper Test Toggle, `golden_set.csv` Evaluator)
7. **`#/shop`** — Neighborhood Loyalty Shop (Unicode NFC Bangla/Banglish Search, Apartment-Safe Filter, Slide-Out Cart & Wallet Redemption)
8. **`#/rooftop`** — Lease a Rooftop Corner Portal (4-Layer Seepage-Proof Exploded Stack + Committee Benefit Estimator)
9. **`#/economics`** — Slides 04 & 05: 1-Hub Unit Economics & UN SDG 12.5/11.6 Scale-Up Simulator (1–10 Hubs)
10. **`#/research`** — Slide 07: 3-Min YouTube Pitch Chapters, 9 APA 7 Citations with DOIs & Aethermind Compliance Audit

## Adding Your Nursery & Hub Photos (`nurseries/1`–`6`)

Drop your real Dhaka nursery/rooftop images into the `nurseries/` folder named:
- `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`, `5.jpg`, `6.jpg` (`.png`, `.webp`, and `.jpeg` are also auto-detected).
- The Hero 2D Tree automatically keeps all 6 photo frames hidden until the branching animation reaches 100%, then fades them in smoothly.
- You can also click **Preview Local Photos** inside the app or Side Gallery to test local images before pushing to GitHub.

## Deploying to GitHub Pages or Render

### GitHub Pages
1. Push this folder's contents to your public GitHub repository (created on/after Nov 25, 2026).
2. Go to **Settings -> Pages -> Deploy from a branch (`main` / root)**.

### Render Static Site
1. Connect your GitHub repo on [Render](https://render.com) -> **New Static Site**.
2. Leave Build Command blank and set Publish Directory to `.` (or use `render.yaml`).

## AI Tools, APIs & Open-Source Library Disclosure (Aethermind 2026)

- **External APIs / Backend / ML Code in Round 1:** None (100% static HTML/CSS/Vanilla JS).
- **Fonts:** Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) with local system fallbacks.
- **Icons & Visuals:** Custom hand-authored inline SVG icons, HTML5 2D Canvas animation, and SVG data visualizations.
- **AI Assistance:** UI prototyping, responsive CSS layout, and copy structuring assisted by AI collaborator tools; all scientific citations, Dhaka fieldwork metrics, and unit economics verified by Team AnkurBangla.
