<div align="center">

# 🌱 AnkurBangla

### AI-Powered Waste-to-Soil & Circular Compost Ecosystem

*Earn from trash. Grow odor-free or organically enriched compost with your neighborhood.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-ankurbangla.onrender.com-2E7D32?style=for-the-badge&logo=render&logoColor=white)](https://ankurbangla.onrender.com/#/home)
[![Aethermind 2026](https://img.shields.io/badge/Aethermind%202026-Agro%20%2F%20Agritech-1B5E20?style=for-the-badge)](https://aethermind.bracucc.org)
[![UN SDG](https://img.shields.io/badge/UN%20SDG-12.5%20%26%2011.6-BF8B2E?style=for-the-badge)](https://sdgs.un.org/goals)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](Mockup/LICENSE)

[Explore Live Mockup](https://ankurbangla.onrender.com/#/home) · [Pitch Deck (PDF)](#) · [3-Min Video Pitch (YouTube)](#) · [Report Issue](https://github.com/Gsasl/AnkurBangla/issues)

</div>

---

> **Aethermind 2026 — Round 1 Submission Notice**
> In accordance with **Sections 3.2 and 5.3** of the *Aethermind 2026 Official Rulebook*, this repository currently contains **only the static Round 1 frontend mockup/prototype and project documentation**. All backend services, database schemas, API integrations, IoT telemetry ingestion, and AI/ML pipelines will be implemented and committed during the official **10-Day Product Building Phase (December 11, 2026, 12:00 PM – December 20, 2026, 11:59 PM)**.

---

## Overview

**AnkurBangla** turns Dhaka apartment rooftops into hyper-local circular composting hubs. By combining weekly household kitchen-waste collection, odor-free `1:3:10` citrus bio-enzyme composting, low-cost ESP32 edge telemetry, and practical computer vision, AnkurBangla converts urban wet waste into QR-traceable organic bio-soil—while rewarding residents with weekly loyalty credits and keeping rooftops seepage- and odor-free.

---

## 1. The Problem: Dhaka's Waste & Rooftop Gap

Dhaka generates massive volumes of organic kitchen waste every day, yet existing dry-waste recyclers ignore wet organics and apartment committees frequently ban rooftop gardens due to seepage and odor concerns.

| Indicator | Dhaka Baseline | Impact |
| :--- | :---: | :--- |
| **Wet Organic Waste Share** | **~82%** | Out of **6,464 tonnes/day** of Dhaka municipal waste (World Bank baseline) |
| **Wet Waste Collected by Dry Recyclers** | **0%** | Diverted to open STSs & landfills, driving leachate and methane emissions |
| **Independent Houses Gardening** | **60.0%** | Surveyed across **2,736 Dhaka buildings** (Islam et al., 2019) |
| **Multi-Family Apartments Gardening** | **34.0%** | **-26% gap** driven by rooftop seepage & odor restrictions |
| **Retail Organic Soil Price** | **৳30–৳55 / kg** | Active local urban gardening demand across Dhaka |

---

## 2. The Solution: Zero-Supplier Closed Loop

Residents receive weekly organic loyalty credits (**৳14/kg** fresh citrus peels, **৳4/kg** kitchen organics, **৳3/kg** untreated carbon browns) alongside regular dry-trash clearance (**৳180/mo** flat bundle) in a single doorstep visit. Collected kitchen waste is converted on leased neighborhood rooftops into **odor-free bio-soil within 45–60 days**.

1. **Hybrid Jute Bosta:** Washable woven jute shell lined with a cellulose/beeswax moisture barrier (inspired by Sonali Bag biopolymer) and a replaceable corrugated cardboard leachate pad—eliminating stairwell drips and single-use polythene bags.
2. **Fresh Citrus Bio-Enzyme Spray (`1:3:10` | ৳14/kg tier):** Fermented over 30 days from `1 part Jaggery : 3 parts Fresh Citrus Peels : 10 parts Water` (+ yeast) to safely remove antimicrobial D-limonene, suppress odors, and produce high-margin household spray.
3. **Carbon Brown Base (`50–60%` Moisture | `25:1–35:1` C:N):** Shredded cardboard, dry leaves, sawdust, and vetted untreated wood chips lock aerobic moisture and eliminate anaerobic stench.
4. **Zero-Seepage Rooftop Stack:** Raised 6-inch steel frames, heavy-duty lipped waterproof catch trays, cardboard/sawdust soak beds, and aerated terracotta *Matir Khamba* pots guarantee **0% concrete slab contact**.

**Flexible Product Lines:**
- **Odor-Free Bio-Compost:** Formulated for apartment balconies, indoor planters, and eco-friendly living spaces.
- **Nutrient-Dense Garden Compost:** Tailored for full-scale rooftop and outdoor gardens.

---

## 3. Non-Wrapper AI Architecture & Modular Edge Kit

AnkurBangla is architected around deterministic financial ledgers, domain-specific rooftop telemetry, computer vision, and human-centered safeguards aligned with **Google PAIR** guidelines—not a thin LLM prompt wrapper.

### Practical AI & System Safeguards
- **Thin-Wrapper Resilience:** Core weight × rate payout math, loyalty wallet ledgers, ward geo-batching, and tracking IDs run deterministically and stay 100% operational even if external AI APIs are offline.
- **Wood-Toxicity & Vision Monitoring:** Screens incoming broken wood to reject varnished/MDF/CCA-treated timber (blocking Cu, Cr, As heavy-metal leaching) and captures daily daylight ESP32-CAM snapshots for A/B chili pot leaf-area tracking (Bhamare et al., 2023).
- **Golden Set Evaluation:** Benchmarked against a **30-row Bangla/Banglish test suite** (`golden_set.csv`, Unicode NFC normalized) for localized reliability.
- **Graceful Failure Handling:** Automatically triggers an *"I'm not sure"* clarification or **daylight retake prompt** whenever parser or vision confidence drops below `0.75`—zero dead-end Error 500s.
- **Human-in-the-Loop (HITL) Gate:** Requires explicit hub-operator verification before approving resident **bKash cashouts (≥৳200)** or ambiguous material intakes.
- **FAIR Data Retention:** Archives raw + calibrated sensor readings with probe IDs and calibration dates, stripping resident PII for open academic CSV/Parquet exports.

### Modular Edge Kit (~৳4,200 Local Dhaka BOM)

| # | Component | Role in Hub Telemetry | Est. Cost (BDT) |
| :-: | :--- | :--- | :---: |
| 1 | **ESP32 DevKit Wi-Fi Core** | 15-min duty-cycle telemetry controller & offline buffer | ৳650 |
| 2 | **DS18B20 Waterproof Temp Probe** | Thermophilic compost core & citrus drum thermal tracking | ৳250 |
| 3 | **Capacitive Soil Moisture Probes (×2)** | Corrosion-resistant `50–60%` aerobic moisture monitoring | ৳450 |
| 4 | **BME280 Microclimate Sensor** | Ambient Dhaka rooftop temp, humidity & pressure baseline | ৳450 |
| 5 | **MQ-135 Odor & Ammonia Watchdog** | Early-warning anaerobic odor detector (`Rs/R0` ratio) | ৳300 |
| 6 | **HX711 + 20 kg Load Cell Scale** | Transparent digital weighing for credit calculation | ৳600 |
| 7 | **ESP32-CAM Daylight Vision Sentinel** | Daily A/B test-pot leaf growth archive | ৳950 |
| + | **Single-Layer DIY PCB, Enclosure & Wiring** | Locally etched repairable PCB + weatherproof housing | ৳550 |
| | **Total Estimated BOM** | **Complete Modular Rooftop Pod** | **~৳4,200** |

---

## 4. Business Model & Unit Economics

Each micro-hub serves **100 apartment flats** with diversified recurring subscription and circular product revenue streams, achieving profitability at the single-hub level.

### 1-Hub Monthly Breakdown (100 Flats)

| Revenue Stream | Monthly Revenue (BDT) |
| :--- | :---: |
| Combined Flat Collection Subscriptions (৳180/mo) | ৳18,000 |
| Odor-Free Bio-Compost Sales | ৳14,400 |
| `1:3:10` Citrus Bio-Enzyme Spray | ৳10,400 |
| Rooftop Starter Kits & Saplings | ৳3,750 |
| **Total Monthly Revenue** | **৳46,550** |

| Unit Economics Metric | Value |
| :--- | :--- |
| **Operating Cost** | **৳34,780 / mo** *(operator & runner ৳18,000, roof lease & consumables ৳7,200, weekly loyalty rebates ৳5,080, delivery/buffer ৳4,500)* |
| **Net Monthly Contribution** | **+৳11,770 / mo** (**25.3% net margin**) |
| **Hub CapEx & Payback** | **৳35,000 – ৳45,000 CapEx** → **~3.5–4 months payback** |

---

## 5. UN SDG Alignment & Annual Hub Impact

AnkurBangla directly advances two United Nations Sustainable Development Goal targets:
- **SDG Target 12.5:** Substantially reduce waste generation through prevention, reduction, recycling, and reuse.
- **SDG Target 11.6:** Reduce the adverse per capita environmental impact of cities, paying special attention to municipal waste management.

### Projected Annual Impact (Per 100-Flat Hub)
- **12+ tonnes** of wet organic waste diverted from Dhaka STSs & landfills
- **3.8 tonnes** of odor-free bio-soil returned locally
- **960 bottles** (500 ml) of citrus bio-enzyme spray produced
- **0** single-use polythene trash bags used in collection

---

## 6. Phased Implementation Roadmap

| Phase | Timeline | Milestone |
| :--- | :--- | :--- |
| **Phase 1 — Bench & Roof MVP** | **Dec 2026** | Round 1 static UI deployed on Render (`ankurbangla.onrender.com`), followed by the **Dec 11–20** build sprint integrating the ~৳4,200 ESP32 pod, PostgreSQL + pgvector backend API, and A/B vision pipeline. |
| **Phase 2 — 1-Hub Roof Pilot** | **Q1 2027 (60 Days)** | Single-building Dhaka rooftop pilot (~100 flats), 1 full 45–60 day *Matir Khamba* curing cycle, QR-traceable bio-soil batches, and human-approved bKash payouts. |
| **Phase 3 — University Archive** | **Q2 2027+** | Open anonymized **FAIR CSV/Parquet** seasonal datasets, Tier-2 SCD40 CO₂ flux assays, and partner-lab soil NPK/heavy-metal validation with university researchers. |

---

## 7. Interactive Round 1 Mockup Structure & Local Setup

The Round 1 mockup is a **zero-build, zero-dependency static web application** engineered to run smoothly on `file://`, GitHub Pages, and Render static hosting (`Mockup/render.yaml`).

### Repository Structure
```text
AnkurBangla/
├── README.md
└── Mockup/
    ├── index.html              # Workspace shell, drawers (Gallery & Cart), and photo lightbox
    ├── render.yaml             # Render static site configuration & SPA fallback rewrite
    ├── LICENSE                 # MIT License
    ├── assets/
    │   ├── css/
    │   │   ├── tokens.css      # Botanical palette, typography & elevation variables
    │   │   ├── layout.css      # Responsive collapsible sidebar, topbar & modal/drawer layout
    │   │   └── components.css  # Composer, interactive 2D tree stage, sliders & cards
    │   ├── js/
    │   │   ├── data.js         # Rates, Dhaka wards, BOM specs, Golden Set & APA 7 citations
    │   │   ├── state.js        # Client-side state & dynamic image resolver
    │   │   ├── visuals.js      # Interactive inline SVG charts, Dhaka ward map & cutaways
    │   │   ├── tree.js         # Animated HTML5 Canvas 2D Dhaka canopy & hub photo nodes
    │   │   ├── pages.js        # 11 dedicated interactive workspace & pitch deep-dive views
    │   │   ├── router.js       # Hash-based SPA router (#/home … #/research)
    │   │   └── app.js          # Event handlers, cart/wallet simulation & CSV export
    │   └── svg/
    │       └── logo.svg        # Lightweight vector brand mark
    ├── nurseries/              # Hub & rooftop visuals (1–6) for the 2D canopy & gallery
    └── components/             # Hardware kit visuals (1–7) for the Data & Tech Stack view
```

### Dedicated Interactive Routes
`#/home` · `#/intake` · `#/track` · `#/scanner` · `#/shop` · `#/rooftop` · `#/problem` · `#/loop` · `#/datastack` · `#/economics` · `#/research`

### Run Locally (Zero Build Step)
```bash
# 1. Clone the repository
git clone [https://github.com/Gsasl/AnkurBangla.git](https://github.com/Gsasl/AnkurBangla.git)
cd AnkurBangla/Mockup

# 2. Option A — Serve locally with Python (recommended)
python -m http.server 8000
# Open http://localhost:8000/#/home

# 3. Option B — Serve with Node (no install required)
npx serve .

# 4. Option C — Open Mockup/index.html directly in any modern browser
```

---

## 8. Key Research Anchors (APA 7th Edition)

All core operational parameters in AnkurBangla are anchored in peer-reviewed literature (full formatted citations with DOIs are available inside the live app at [`#/research`](https://ankurbangla.onrender.com/#/research)):
- **Dhaka Rooftop Gap (60% vs. 34%):** Islam, Nayeem, Majumder, & Elahi (2019), *Malaysian Journal of Sustainable Agriculture*.
- **Aerobic Moisture (50–60%) & C:N Odor Control:** *Sustainability* (2024), 16(15), 6329.
- **`1:3:10` Citrus Bio-Enzyme & D-Limonene Valorization:** Mishra et al. (2022), *Discovery*; Negro et al. (2020), *Biomass and Bioenergy*; Rasit et al. (2023), *IJPHS*.
- **Decentralized Terracotta *Matir Khamba* Model:** Bhat & Manasi (2023), *ISEC Working Paper No. 497*.
- **CCA / Treated Wood Heavy-Metal Toxicity Filter:** *Journal of Fungi* (2023), 9(4), 469.
- **Jute-Cellulose Biopolymer Moisture Liner:** Aftab et al. (2025), *Polymer Engineering & Science*.
- **Computer Vision Plant Growth Monitoring:** Bhamare, Upadhyay, & Bansal (2023), *IEEE TEMSCON-ASPAC*.

---

## 9. AI, Third-Party Tools & Open-Source Disclosures

In compliance with **Section 7.2 of the Aethermind 2026 Official Rulebook**, all external platforms, open-source technologies, and AI tools used in Round 1 are disclosed below:

- **Hosting & Deployment:** [Render](https://render.com) Static Site deployment configured via `Mockup/render.yaml` (`ankurbangla.onrender.com`).
- **Frontend Stack & Open-Source Assets:** 100% vanilla HTML5, CSS3, and modular ES6 JavaScript (zero npm frameworks or bundlers), HTML5 Canvas 2D API, custom inline SVG data visualizations, and [Google Fonts](https://fonts.google.com) (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono` with system font fallbacks for 3G networks).
- **AI Assistance (Scaffolding, Documentation & Architecture):** Google Gemini was used to assist with Round 1 static UI prototyping, Banglish/Bangla Golden Set formatting, pitch script refinement, and README documentation.
- **AI-Generated & Third-Party Media:** AI-generated documentary-style B-roll clips and ambient audio tracks were produced for the 3-minute pitch video; concept/reference visuals in the slide deck and mockup galleries are labeled and credited in the submission deck.
- **Planned Round 3 AI & Hardware Stack (Dec 11–20):** ESP32 / ESP32-CAM firmware (Arduino/ESP-IDF), FastAPI/Node backend with PostgreSQL + pgvector time-series retention, OpenCV/Vision plant growth & wood-toxicity classifier, 30-row Bangla Golden Set evaluation pipeline, and Google PAIR human-in-the-loop bKash cashout verification.

---

## 10. Team AnkurBangla

Built for **Aethermind 2026: The National Innovation Challenge**, hosted by the **BRAC University Computer Club (BUCC)** — **BRAC University**.

| Member | Focus Area | GitHub |
| :--- | :--- | :--- |
| **Gazi Salahuddin Abtahi** | Concept, Frontend, Prototype | [@Gsasl](https://github.com/Gsasl) |
| **Rahib Kibria Choudhury** | Voiceover, Flow, Debug, Editor | *Add handle* |
| **Yeafez Ahmed Amio** | Pitch, Video, Plan | *Add handle* |
| **Joy Kumer Tarafder** | Video, Audio, Visuals, Production | [@Y2m777a5](https://github.com/Y2m777a5)  |

---

## 11. License

This project is open source and licensed under the **MIT License**. See [`Mockup/LICENSE`](Mockup/LICENSE) for full details.
