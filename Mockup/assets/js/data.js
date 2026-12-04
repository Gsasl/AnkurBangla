window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.DATA = {
  imageFolder: "nurseries",
  growthDurationMs: 2800,

  pages: [
    { id: "home",      group: "Workspace",        label: "Home & Tree Hub",         badge: "Hero",     title: "AnkurBangla Circular Workspace" },
    { id: "intake",    group: "Workspace",        label: "Rates & Quick-Intake",    badge: "৳14/kg",   title: "Bilingual Rates & Banglish Intake" },
    { id: "track",     group: "Workspace",        label: "Track Pickup",            badge: "Live ID",  title: "Track Your Doorstep Pickup" },
    { id: "scanner",   group: "Workspace",        label: "AI & Safety Scanner",     badge: "Slide 03", title: "Non-Wrapper AI & Safety Scanner" },
    { id: "shop",      group: "Workspace",        label: "Loyalty Shop",            badge: "NFC",      title: "Neighborhood Loyalty Shop" },
    { id: "rooftop",   group: "Workspace",        label: "Rooftop Host Portal",     badge: "0% Seep",  title: "Lease a Rooftop Corner Portal" },
    { id: "problem",   group: "Pitch Deep-Dives", label: "01. Problem & Dhaka Gap", badge: "Slide 01", title: "Dhaka's Waste & Rooftop Gap" },
    { id: "loop",      group: "Pitch Deep-Dives", label: "02. Closed-Loop Science", badge: "Slide 02", title: "Zero-Supplier Closed-Loop Science" },
    { id: "economics", group: "Pitch Deep-Dives", label: "04–05. Economics & SDG",  badge: "Slide 04", title: "1-Hub Unit Economics & SDG Impact" },
    { id: "research",  group: "Pitch Deep-Dives", label: "07. Research & Pitch",    badge: "APA 7",    title: "Field Evidence, Video & APA 7" }
  ],

  clusters: [
    { id: 1, name: "Malibagh Roof Hub #1",    zone: "Malibagh",    code: "DHK-01", flats: 45, desc: "150 sq ft shaded apartment corner serving 45 flats with raised terracotta Khamba stacks & catch trays.", stock: "60 kg Odor-Free Ready" },
    { id: 2, name: "Motijheel Amtola Corner", zone: "Motijheel",   code: "DHK-02", flats: 35, desc: "Neighborhood partner stall stocking hardy balcony saplings & AnkurBangla odor-free bio-soil.",       stock: "45 kg Odor-Free Ready" },
    { id: 3, name: "Merul Badda Eco-Hub",     zone: "Merul Badda", code: "DHK-03", flats: 50, desc: "Student-supported circular compost corner near BRACU running 1:3:10 citrus bio-enzyme drums.",        stock: "38 Bottles Citrus Spray" },
    { id: 4, name: "Shantinagar Terrace",     zone: "Shantinagar", code: "DHK-01", flats: 40, desc: "Zero-seepage multi-family apartment rooftop with elevated steel frames & cardboard soak beds.",      stock: "52 kg Odor-Free Ready" },
    { id: 5, name: "Khilgaon Green Pocket",   zone: "Khilgaon",    code: "DHK-04", flats: 30, desc: "Community balcony & school eco-club starter sapling and hybrid jute bosta exchange point.",          stock: "30 Starter Kits" },
    { id: 6, name: "Rampura Circular Stall",  zone: "Rampura",     code: "DHK-03", flats: 35, desc: "Local residential corner hub offering odor-free bio-soil refills & weekly organic drop-offs.",       stock: "40 kg Odor-Free Ready" }
  ],

  zones: [
    { code: "DHK-01", name: "Malibagh",    bn: "মালিবাগ–শান্তিনগর",   x: 155, y: 158, activeFlats: 85, nextWindow: "Tomorrow 8:00 AM" },
    { code: "DHK-02", name: "Motijheel",   bn: "মতিঝিল–আমতলা",      x: 140, y: 225, activeFlats: 60, nextWindow: "Tomorrow 9:30 AM" },
    { code: "DHK-03", name: "Merul Badda", bn: "মেরুল বাড্ডা–রামপুরা", x: 255, y: 92,  activeFlats: 90, nextWindow: "Today 5:00 PM" },
    { code: "DHK-04", name: "Khilgaon",    bn: "খিলগাঁও–বাসাবো",     x: 245, y: 185, activeFlats: 55, nextWindow: "Tomorrow 10:15 AM" }
  ],

  rateCard: [
    { stream: "fresh_citrus",     en: "Fresh Citrus Peels",  bn: "তাজা কমলা / লেবুর খোসা", rate: "৳14/kg",  trend: "↗ High Demand", note: "2.5–3× premium for 1:3:10 bio-enzyme fermentation" },
    { stream: "kitchen_organics", en: "Kitchen Organics",    bn: "সবজি ও ফলের খোসা",       rate: "৳4/kg",   trend: "→ Stable",      note: "Segregated wet kitchen scraps, zero polythene" },
    { stream: "carbon_browns",    en: "Carbon Browns",       bn: "কার্ডবোর্ড, শুকনা পাতা, কাঁচা কাঠ", rate: "৳3/kg",   trend: "→ Stable",      note: "Unbleached cardboard, sawdust, vetted raw wood only" },
    { stream: "subscription",     en: "Combined Flat Bundle",bn: "মাসিক হোম সাবস্ক্রিপশন",  rate: "৳180/mo", trend: "★ Best Value",  note: "Segregated organics + regular dry trash cleared in 1 visit" }
  ],

  initialTrackings: {
    "AB-104829": {
      id: "AB-104829",
      zone: "Malibagh (DHK-01)",
      slot: "Tomorrow 8:00 AM",
      rider: "Md. Kamrul Hasan (NID Verified • #R-14)",
      bosta: "1× Leakproof Hybrid Jute Bosta",
      step: 2,
      kitchenKg: 3,
      citrusKg: 1,
      brownsKg: 0.5,
      creditBdt: 28,
      statusLabel: "Ward Geo-Batched (8 flats on route)"
    },
    "AB-209341": {
      id: "AB-209341",
      zone: "Merul Badda (DHK-03)",
      slot: "Today 5:00 PM",
      rider: "Tariqul Islam (NID Verified • #R-08)",
      bosta: "2× Leakproof Hybrid Jute Bostas",
      step: 3,
      kitchenKg: 2.5,
      citrusKg: 2,
      brownsKg: 3,
      creditBdt: 47,
      statusLabel: "Rider En Route with Digital Scale"
    }
  },

  scans: {
    raw_wood: {
      badge: "ACCEPTED • 10–40 mm CARBON CHIPS",
      badgeClass: "tag-pine",
      title: "Untreated Raw Timber / Bamboo",
      bn: "রঙহীন কাঁচা কাঠ / বাঁশ",
      conf: 0.93,
      rationale: "Raw mango, gamari, bamboo, and unpainted wooden crates are safe for co-composting. Sun-drying and thermophilic compost heat neutralize wood pests while stabilizing C:N at 25:1–35:1.",
      action: "Credit Tier: ৳3/kg Carbon Browns • Approved for 10–40 mm chipper."
    },
    mdf_wood: {
      badge: "REJECTED • HEAVY-METAL TOXICITY HAZARD",
      badgeClass: "tag-danger",
      title: "Varnished / MDF / CCA-Treated Wood",
      bn: "বার্নিশ / এমডিএফ / রাসায়নিক কাঠ",
      conf: 0.96,
      rationale: "Strict toxicity filter triggered: MDF, particleboard, plywood, varnished furniture, and CCA-treated timber leach heavy metals (Copper, Chromium, Arsenic) and synthetic glues into urban food soil (Journal of Fungi, 2023).",
      action: "Rejected from Soil Stream • Diverted safely to dry-waste STS disposal."
    },
    fresh_citrus: {
      badge: "ROUTED • 1:3:10 BIO-ENZYME PREMIUM",
      badgeClass: "tag-gold",
      title: "Fresh Citrus Peels (Komola / Malta / Lemon)",
      bn: "তাজা কমলা / মাল্টা / লেবুর খোসা",
      conf: 0.95,
      rationale: "Fresh citrus rinds contain 70–98% antimicrobial D-limonene that inhibits compost bacteria if dumped raw (Negro et al., 2020). Routing to 30-day 1:3:10 bio-enzyme fermentation yields high-margin spray, and de-limonened residue safely enters compost.",
      action: "Credit Tier: ৳14/kg (2.5–3× Premium) • Ferment 30 days in burped drums."
    },
    blurry: {
      badge: "GRACEFUL FAILURE • CONFIDENCE 0.42 (< 0.75)",
      badgeClass: "tag-clay",
      title: "I'm not sure — Photo Too Blurry / Low-Light",
      bn: "ছবিটি ঝাপসা — অনুগ্রহ করে আলোতে পুনরায় তুলুন",
      conf: 0.42,
      rationale: "Why: Motion blur and low lighting prevent reliable detection of varnish sheen or wood grain. Next Step: Retake the photo in bright daylight near a balcony/window, or tap [Ask Hub Operator] for manual review. Zero dead-end Error 500.",
      action: "HITL Safeguard Active • No unverified wood enters the compost stream."
    }
  },

  goldenSet: [
    { id: "GS-01", lang: "Banglish", input: "Malibagh e 3 kg shobji khosha ar 1 kg taja komolar khosha ache", expected: "Malibagh | K:3, C:1 -> ৳26", conf: "0.94", pass: true },
    { id: "GS-02", lang: "Bangla",   input: "মতিঝিল ৪বি তে ২ কেজি সবজি ও ১.৫ কেজি শুকনা পাতা আছে", expected: "Motijheel | K:2, B:1.5 -> ৳13", conf: "0.92", pass: true },
    { id: "GS-03", lang: "English",  input: "Merul Badda 2.5 kg fresh citrus peels and 4 kg raw bamboo", expected: "Merul Badda | C:2.5, B:4 -> ৳47", conf: "0.96", pass: true },
    { id: "GS-04", lang: "Banglish", input: "kalke kichu moyla ar bhanga kath nite parben?", expected: "Graceful Failure (<0.75) -> HITL", conf: "0.58", pass: true },
    { id: "GS-05", lang: "Banglish", input: "varnished table er bhanga MDF board ache 5 kg", expected: "REJECT Wood Toxicity (Cu/Cr/As)", conf: "0.95", pass: true },
    { id: "GS-06", lang: "Bangla",   input: "গন্ধ ছাড়া সার ১ কেজি আর কমলার স্প্রে চাই", expected: "RAG Match: Odor-Free Compost + Spray", conf: "0.91", pass: true }
  ],

  products: [
    {
      id: "p1",
      name: "Fragrant Odor-Free Bio-Compost (1 kg)",
      bn: "গন্ধহীন জৈব সার (১ কেজি)",
      cat: "compost",
      price: 45,
      aptSafe: true,
      keywords: "gondho chara sar odor free compost bio soil কম্পোস্ট গন্ধ ছাড়া সার মাটি",
      note: "45–60 day cured at 50–60% aerobic moisture, lightly misted with diluted citrus bio-enzyme."
    },
    {
      id: "p2",
      name: "Odor-Free Compost Family Pack (5 kg)",
      bn: "ফ্যামিলি জৈব সার প্যাক (৫ কেজি)",
      cat: "compost",
      price: 210,
      aptSafe: true,
      keywords: "gondho chara sar family pack 5kg compost কম্পোস্ট সার বস্তা",
      note: "Zero-seepage apartment-safe blend delivered in a reusable hybrid jute bosta."
    },
    {
      id: "p3",
      name: "1:3:10 Citrus Bio-Enzyme Spray (500 ml)",
      bn: "সাইট্রাস বায়ো-এনজাইম স্প্রে (৫০০ মি.লি.)",
      cat: "spray",
      price: 130,
      aptSafe: true,
      keywords: "citrus bio enzyme spray komola freshener tonic লেবু কমলা স্প্রে",
      note: "30-day fermented jaggery:peel:water air freshener, odor neutralizer & diluted foliar plant tonic."
    },
    {
      id: "p4",
      name: "Aerated Terracotta Matir Khamba Kit",
      bn: "মাটির খাম্বা কম্পোস্ট কিট",
      cat: "kits",
      price: 450,
      aptSafe: true,
      keywords: "terracotta matir khamba pot starter kit মাটির খাম্বা টব",
      note: "Perforated clay stack + corrugated cardboard/sawdust moisture bed + waterproof catch tray."
    },
    {
      id: "p5",
      name: "Hardy Balcony Sapling + Odor-Free Mix",
      bn: "ব্যালকনি চারা + গন্ধহীন মাটি",
      cat: "kits",
      price: 180,
      aptSafe: true,
      keywords: "sapling neem marigold tulsi balcony plant চারা গাছ নিম তুলসী",
      note: "Neem, Marigold, or Tulsi starter potted in seepage-safe apartment bio-soil."
    },
    {
      id: "p6",
      name: "Nutrient-Dense Garden Compost (5 kg)",
      bn: "বাগানের পুষ্টিকর কম্পোস্ট (৫ কেজি)",
      cat: "compost",
      price: 195,
      aptSafe: false,
      keywords: "garden compost open yard rooftop সার বাগান",
      note: "High-nutrient cured bio-compost formulated for open yards & independent rooftop gardens."
    }
  ],

  apaRefs: [
    { tag: "Rooftop Gap", citation: "Islam, M., Nayeem, A. A., Majumder, A. K., & Elahi, K. T. (2019). Study on the status of roof top gardening in selected residential areas of Dhaka City, Bangladesh. Malaysian Journal of Sustainable Agriculture, 3(2), 31–34.", doi: "https://doi.org/10.26480/mjsa.02.2019.31.34" },
    { tag: "C:N & Moisture", citation: "Sustainability. (2024). Composting as a sustainable solution for organic solid waste management: Moisture (50–60%) and C:N odor controls. Sustainability, 16(15), 6329.", doi: "https://doi.org/10.3390/su16156329" },
    { tag: "1:3:10 Enzyme", citation: "Mishra, S. K., et al. (2022). Production and characterization of citrus, neem, and marigold bio-enzymes (1:3:10) for eco-friendly household and agricultural applications. Discovery, 58(315).", doi: "" },
    { tag: "Matir Khamba", citation: "Bhat, H., & Manasi, S. (2023). Eco-innovations in waste management: A study of Daily Dump's decentralized composting model (ISEC Working Paper No. 497). Institute for Social and Economic Change.", doi: "" },
    { tag: "Wood Toxicity", citation: "Journal of Fungi. (2023). Heavy metal leaching and fungal bioremediation of chromated copper arsenate (CCA)-treated wood waste (Cu, Cr, As). Journal of Fungi, 9(4), 469.", doi: "https://doi.org/10.3390/jof9040469" },
    { tag: "D-Limonene", citation: "Negro, V., Ruggeri, B., Fino, D., & Tonini, D. (2020). Citrus waste valorisation and D-limonene inhibition in biological waste treatment. Biomass and Bioenergy, 143, 105844.", doi: "" },
    { tag: "Eco-Enzyme Review", citation: "Rasit, N., Fern, L. H., & Ghani, W. A. W. A. K. (2023). Eco-enzyme as disinfectant and organic valorization agent: A systematic literature review. International Journal of Public Health Science (IJPHS), 12(3), 1171–1180.", doi: "" },
    { tag: "Biopolymer Liner", citation: "Aftab, et al. (2025). Biopolymer & jute-cellulose sustainable packaging study. Polymer Engineering & Science, 65(3), 1268–1282.", doi: "https://4spepublications.onlinelibrary.wiley.com/doi/10.1002/pen.27074" },
    { tag: "Vision AI", citation: "Bhamare, A., Upadhyay, V., & Bansal, P. (2023). AI based Plant Growth Monitoring System using Computer Vision. IEEE TEMSCON-ASPAC.", doi: "https://doi.org/10.1109/TEMSCON-ASPAC59527.2023.10531548" }
  ]
};
