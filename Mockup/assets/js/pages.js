window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.Pages = {
  /** Shared Prev / Next Page Pager */
  pager(currentId) {
    const pages = window.AnkurApp.DATA.pages;
    const idx = pages.findIndex(p => p.id === currentId);
    const prev = idx > 0 ? pages[idx - 1] : null;
    const next = idx < pages.length - 1 ? pages[idx + 1] : null;
    return `
      <div class="page-pager">
        ${prev ? `<button type="button" class="btn btn-ghost" onclick="window.AnkurApp.Router.go('${prev.id}')">← ${prev.label}</button>` : `<span></span>`}
        <span class="text-xs text-muted font-mono">Page ${idx + 1} of ${pages.length} • Dedicated Route #/${currentId}</span>
        ${next ? `<button type="button" class="btn btn-primary" onclick="window.AnkurApp.Router.go('${next.id}')">${next.label} →</button>` : `<button type="button" class="btn btn-primary" onclick="window.AnkurApp.Router.go('home')">Back to Home →</button>`}
      </div>
    `;
  },

  /** PAGE 1: HOME & WIDE DHAKA TREE HUB */
  home() {
    const S = window.AnkurApp.STATE;
    const pct = Math.min(100, Math.round((S.walletBalance / 200) * 100));
    const rem = Math.max(0, 200 - S.walletBalance);
    return `
      <!-- Claude-style Welcome & Quick Command Composer -->
      <div style="max-width:780px;margin:0 auto 22px;text-align:center;">
        <span class="tag tag-pine">UN SDG 12.5 &amp; 11.6 • 100% Customer-Only Dhaka Loop</span>
        <h1 class="page-title" style="margin-top:10px;">Earn from Trash. Grow Odor-Free with Your Neighborhood.</h1>
        <p class="page-lead" style="margin:8px auto 16px;">
          Welcome to the <strong>AnkurBangla</strong> circular workspace. Ask in Banglish/Bangla, jump into any dedicated slide feature on the left, or explore our sprawling Dhaka canopy below.
        </p>

        <div class="claude-composer" style="text-align:left;">
          <input id="home-quick-prompt" type="text" placeholder='Type in Banglish or Bangla: e.g., "Malibagh e 3 kg shobji ar 1 kg komolar khosha ache..."' />
          <div class="composer-toolbar">
            <div class="flex-wrap-gap">
              <button type="button" class="chip-btn" onclick="window.AnkurApp.Router.go('intake')">৳14/kg Rates &amp; Intake</button>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.Router.go('scanner')">Scan Wood / Citrus</button>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.Router.go('track')">Track Pickup ID</button>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.Router.go('shop')">Shop Bio-Soil</button>
            </div>
            <button type="button" class="btn btn-primary" onclick="window.AnkurApp.submitHomePrompt()">Parse in Intake →</button>
          </div>
        </div>
      </div>

      <!-- Wide Sprawling Dhaka 2D Tree Branching Hero -->
      <div class="tree-hero-card">
        <div class="flex-between">
          <div>
            <span class="eyebrow">Interactive 2D Dhaka Canopy • nurseries/1–6</span>
            <h2 class="section-heading mt-1">AnkurBangla Neighborhood Rooftop &amp; Nursery Network</h2>
          </div>
          <span id="tree-status-badge" class="tag tag-clay">Growing Dhaka canopy...</span>
        </div>

        <div id="tree-stage" class="tree-stage">
          <canvas id="tree-canvas"></canvas>
          <div id="tree-nodes-layer" class="tree-nodes-layer"></div>
          <div class="stump-plaque">
            <div class="font-display" style="font-size:1.35rem;font-weight:800;line-height:1.1;">AnkurBangla</div>
            <div style="font-size:0.7rem;color:#ECC874;font-weight:600;margin-top:3px;">Malibagh • Motijheel • Merul Badda</div>
          </div>
        </div>

        <div class="flex-wrap-gap mt-2" style="justify-content:center;">
          <button type="button" class="btn btn-primary" onclick="window.AnkurApp.Tree.replay()">↻ Replay Growth</button>
          <button type="button" class="btn btn-ghost" onclick="document.getElementById('global-photo-input').click()">↑ Preview Local Photos (1–6)</button>
          <button type="button" class="btn btn-soft" onclick="window.AnkurApp.openGalleryDrawer()">Open Side Photo Gallery</button>
        </div>
      </div>

      <!-- Wallet & Combined Pickup Row -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <div class="flex-between">
            <div>
              <span class="eyebrow">Customer Loyalty Wallet</span>
              <div class="stat-big text-pine mt-1">৳${S.walletBalance} <span class="text-sm text-muted" style="font-family:var(--font-sans);font-weight:600;">Available Credits</span></div>
            </div>
            <span class="tag tag-pine">Active Sub • ৳180/mo</span>
          </div>
          <div class="mt-3">
            <div class="flex-between text-xs" style="font-weight:700;margin-bottom:6px;">
              <span>Progress to ৳200 bKash Cashout Threshold (HITL Approved)</span>
              <span class="text-pine">${pct}%</span>
            </div>
            <div style="height:12px;background:var(--cream);border-radius:999px;border:1px solid var(--border-subtle);overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:var(--pine);border-radius:999px;transition:width 400ms;"></div>
            </div>
            <p class="text-xs text-muted mt-2">
              ${rem === 0 ? "<strong>৳200 bKash Cashout Unlocked!</strong> Request human-verified payout or redeem in Shop." : `Earn <strong>৳${rem}</strong> more in segregated organics/citrus to unlock bKash cashout, or redeem immediately in the Loyalty Shop.`}
            </p>
          </div>
        </div>

        <div class="surface-card-dark">
          <div class="flex-between">
            <span class="eyebrow" style="color:var(--gold);">Next Combined Doorstep Pickup</span>
            <span class="tag" style="background:rgba(255,255,255,0.12);color:#FFFDF7;">DHK-01 Malibagh</span>
          </div>
          <h3 class="font-display mt-2" style="font-size:1.45rem;">Tomorrow, 8:00 AM</h3>
          <p class="text-sm mt-2" style="color:rgba(247,241,225,0.85);">
            Segregated kitchen scraps &amp; fresh citrus collected in our <strong>Leakproof Hybrid Jute Bosta</strong> + regular dry trash cleared to ward STS in the same visit.
          </p>
          <div class="flex-between mt-3" style="padding-top:12px;border-top:1px solid rgba(255,255,255,0.14);">
            <span class="text-xs" style="color:rgba(247,241,225,0.75);">Tracking: <strong>${S.activeTrackingId}</strong></span>
            <button type="button" class="btn btn-gold" style="min-height:38px;padding:0 14px;font-size:0.78rem;" onclick="window.AnkurApp.Router.go('track')">Live Track →</button>
          </div>
        </div>
      </div>

      <!-- BanglaBin-Inspired 3-Step Flow -->
      <div class="surface-card mt-4">
        <span class="eyebrow">How AnkurBangla Works • ১-২-৩ সহজ ধাপ</span>
        <div class="grid-3 mt-3">
          <div class="surface-card-soft">
            <span class="tag tag-pine">1. Schedule / সময় দিন</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">Banglish Intake or Voice</h3>
            <p class="text-xs text-muted mt-1">Keep fresh citrus (৳14/kg), kitchen scraps (৳4/kg), and carbon browns (৳3/kg) segregated. Book in 15 seconds.</p>
          </div>
          <div class="surface-card-soft">
            <span class="tag tag-gold">2. Pickup / ডিজিটাল ওজন</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">ID-Verified Rider &amp; Hybrid Bosta</h3>
            <p class="text-xs text-muted mt-1">Ward-batched rider arrives with a visible digital scale &amp; leakproof jute bosta. Dry trash is cleared simultaneously.</p>
          </div>
          <div class="surface-card-soft">
            <span class="tag tag-clay">3. Earn &amp; Grow / আয় ও সার</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">Wallet Credits &amp; Odor-Free Soil</h3>
            <p class="text-xs text-muted mt-1">Earn weekly Wallet Credits redeemable for fragrant compost, 1:3:10 citrus spray, or human-verified bKash cashout at ৳200.</p>
          </div>
        </div>
      </div>

      ${this.pager("home")}
    `;
  },

  /** PAGE 2: SLIDE 01 — PROBLEM & DHAKA GAP */
  problem() {
    const S = window.AnkurApp.STATE;
    const V = window.AnkurApp.Visuals;
    const wet = S.wasteSlice === "wet";
    return `
      <span class="eyebrow">Slide 01 • Problem &amp; Market Validation</span>
      <h1 class="page-title">Dhaka's Waste &amp; Rooftop Gardening Gap</h1>
      <p class="page-lead">
        Dry recyclers like BanglaBin prove Dhaka households will segregate for cash—yet <strong>0% of Dhaka's 82% wet organic kitchen waste</strong> is captured, while apartment committees ban rooftop gardens over seepage and manure odor.
      </p>

      <div class="grid-2 mt-4">
        <!-- Interactive Donut Card -->
        <div class="surface-card">
          <div class="flex-between">
            <h2 class="section-heading">Dhaka Municipal Waste (6,464 T/day)</h2>
            <div class="flex-wrap-gap">
              <button type="button" class="chip-btn" style="${wet ? 'background:var(--pine);color:#FFFDF7;' : ''}" onclick="window.AnkurApp.setWasteSlice('wet')">Wet Organic (82%)</button>
              <button type="button" class="chip-btn" style="${!wet ? 'background:var(--gold);color:var(--ink);' : ''}" onclick="window.AnkurApp.setWasteSlice('dry')">Dry Scrap (18%)</button>
            </div>
          </div>
          <div class="mt-3">${V.wasteDonutSVG(S.wasteSlice)}</div>
          <div class="surface-card-soft mt-3">
            ${wet
              ? `<strong class="text-pine">82% Wet Organic (79.7%–84.9%, up to 90.1% in low-income DSCC):</strong><p class="text-xs text-muted mt-1">Mixed with dry trash, kitchen organics rot anaerobically in open STSs—creating toxic leachate, clogged monsoon drains, and neighborhood stench. Dry recyclers collect 0% of this stream.</p>`
              : `<strong class="text-clay">18% Dry Recyclables (Paper, Plastic, Metal, E-Waste):</strong><p class="text-xs text-muted mt-1">Already validated by services like BanglaBin (20K+ Dhaka customers, transparent digital weighing). AnkurBangla complements—never duplicates—this model by solving the massive 82% wet stream.</p>`
            }
          </div>
        </div>

        <!-- Rooftop Gap Card -->
        <div class="surface-card">
          <h2 class="section-heading">Multi-Family Apartment Gardening Gap</h2>
          <p class="text-xs text-muted mt-1">Verified across 2,736 Dhaka residential buildings (Islam et al., 2019).</p>
          <div class="mt-3">${V.rooftopGapSVG()}</div>
          <div class="grid-2 mt-3">
            <div class="surface-card-soft">
              <div class="stat-big text-pine">৳30–৳55/kg</div>
              <div class="text-xs text-muted mt-1">Active Dhaka retail organic soil price (Daraz BD verified benchmark)</div>
            </div>
            <div class="surface-card-soft">
              <div class="stat-big text-clay">0%</div>
              <div class="text-xs text-muted mt-1">Wet kitchen waste collected by existing dry recyclers</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Complementarity Table: Dry Recyclers vs AnkurBangla -->
      <div class="surface-card mt-4">
        <h2 class="section-heading">Why AnkurBangla Complements Dry Recyclers (e.g., BanglaBin)</h2>
        <div class="grid-3 mt-3">
          <div class="surface-card-soft">
            <span class="tag tag-gold">Dry Recyclers (BanglaBin)</span>
            <p class="text-xs text-muted mt-2">Collects Metals (৳35–1,200/kg), Paper (৳8–30/kg), E-Waste &amp; Appliances. Proves Dhaka residents love digital scales, tracking IDs &amp; bKash payouts.</p>
          </div>
          <div class="surface-card-soft">
            <span class="tag tag-danger">The Unsolved 82% Gap</span>
            <p class="text-xs text-muted mt-2">Daily wet kitchen waste, citrus rinds &amp; broken wood cause stairwell drips, leachate, odor complaints &amp; apartment rooftop garden bans.</p>
          </div>
          <div class="surface-card-soft" style="border-color:var(--pine);">
            <span class="tag tag-pine">AnkurBangla Closed Loop</span>
            <p class="text-xs text-muted mt-2">100% customer-only neighborhood loop: ৳180/mo combined collection + ৳14/kg citrus credits + leased zero-seepage rooftop corners -> fragrant odor-free bio-soil.</p>
          </div>
        </div>
      </div>

      ${this.pager("problem")}
    `;
  },

  /** PAGE 3: SLIDE 02 — ZERO-SUPPLIER CLOSED-LOOP SCIENCE */
  loop() {
    const S = window.AnkurApp.STATE;
    const V = window.AnkurApp.Visuals;

    const bostaInfo = {
      1: { title: "Layer 1: Washable Heavy-Duty Woven Jute Outer Shell", desc: "Reused for 6–12 months per household, eliminating single-use polythene bags completely while withstanding 15–20 kg wet loads." },
      2: { title: "Layer 2: Beeswax / Cellulose Moisture Barrier Liner", desc: "Inspired by Bangladesh's Sonali Bag biopolymer (jute-cellulose film biodegrading in 3–5 months; Aftab et al., 2025). Guarantees zero stairwell drips." },
      3: { title: "Layer 3: Replaceable Corrugated Cardboard Soak Pad", desc: "Sits at the base of the bosta to absorb free leachate during transport, then goes straight into the compost pot as carbon bulking!" }
    }[S.bostaLayer];

    const cKg = S.enzymeCitrusKg;
    const jaggeryKg = (cKg / 3).toFixed(2);
    const waterL = ((cKg / 3) * 10).toFixed(1);
    const bottles500ml = Math.round(((cKg / 3) * 10) * 1.75);

    const wetKg = S.compostWetKg;
    const brownKg = S.compostBrownKg;
    const ratio = brownKg > 0 ? wetKg / brownKg : 99;
    // Ideal moisture ~50-60% when brown is ~25-45% of wet weight
    const estMoisture = Math.min(82, Math.max(35, Math.round(74 - (brownKg / Math.max(1, wetKg)) * 42)));
    const estCN = Math.min(48, Math.max(14, Math.round(14 + (brownKg / Math.max(1, wetKg)) * 38)));
    const optimal = estMoisture >= 50 && estMoisture <= 60 && estCN >= 25 && estCN <= 35;

    return `
      <span class="eyebrow">Slide 02 • Customer-Only Scientific Architecture</span>
      <h1 class="page-title">Zero-Supplier Closed-Loop Science</h1>
      <p class="page-lead">
        Zero external suppliers—our customers supply the segregated organics, fresh citrus, carbon browns, and leased rooftop corners. Explore and test each scientific mechanism interactively.
      </p>

      <!-- 1. Interactive Hybrid Jute Bosta Cutaway -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <span class="tag tag-gold">Step 1 • Leakproof Transport</span>
          <h2 class="section-heading mt-2">Interactive Hybrid Jute Bosta Cutaway</h2>
          <div class="mt-3">${V.bostaCutawaySVG(S.bostaLayer)}</div>
        </div>
        <div class="surface-card">
          <div class="flex-wrap-gap">
            <button type="button" class="chip-btn" style="${S.bostaLayer===1?'background:var(--pine);color:#FFFDF7;':''}" onclick="window.AnkurApp.setBostaLayer(1)">1. Jute Shell</button>
            <button type="button" class="chip-btn" style="${S.bostaLayer===2?'background:var(--pine);color:#FFFDF7;':''}" onclick="window.AnkurApp.setBostaLayer(2)">2. Biopolymer Liner</button>
            <button type="button" class="chip-btn" style="${S.bostaLayer===3?'background:var(--pine);color:#FFFDF7;':''}" onclick="window.AnkurApp.setBostaLayer(3)">3. Cardboard Pad</button>
          </div>
          <h3 class="font-display mt-3" style="font-size:1.25rem;color:var(--pine);">${bostaInfo.title}</h3>
          <p class="text-sm text-muted mt-2">${bostaInfo.desc}</p>
          <div class="surface-card-soft mt-3 text-xs">
            <strong>Why it beats standard jute &amp; polythene:</strong> Standard woven sacks drip foul leachate on apartment stairs; polythene destroys circularity. Our 3-layer hybrid stays 100% drip-free.
          </div>
        </div>
      </div>

      <!-- 2. Interactive 1:3:10 Citrus Bio-Enzyme Calculator -->
      <div class="grid-2 mt-4">
        <div class="surface-card">
          <span class="tag tag-gold">Step 2 • 1:3:10 Citrus Bio-Enzyme Simulator</span>
          <h2 class="section-heading mt-2">Fresh Citrus Fermentation Calculator</h2>
          <p class="text-xs text-muted mt-1">
            Citrus peels hold 70–98% antimicrobial D-limonene that stalls compost bacteria if dumped raw. Fermenting at <strong>1:3:10</strong> (88% of eco-enzyme studies) creates fragrant spray + safe residue.
          </p>
          <div class="mt-3">
            <div class="flex-between text-xs" style="font-weight:700;margin-bottom:6px;">
              <span>Fresh Citrus Peels Input (৳14/kg tier)</span>
              <span class="font-mono text-pine">${cKg} kg</span>
            </div>
            <input type="range" min="1.5" max="45" step="1.5" value="${cKg}" oninput="window.AnkurApp.setEnzymeCitrus(this.value)" />
          </div>
          <div class="grid-3 mt-3">
            <div class="surface-card-soft">
              <div class="text-xs text-muted">1 Part Jaggery</div>
              <div class="font-display text-pine" style="font-size:1.3rem;font-weight:800;">${jaggeryKg} kg</div>
            </div>
            <div class="surface-card-soft">
              <div class="text-xs text-muted">10 Parts Water</div>
              <div class="font-display text-clay" style="font-size:1.3rem;font-weight:800;">${waterL} L</div>
            </div>
            <div class="surface-card-soft" style="background:rgba(134,176,110,0.18);">
              <div class="text-xs text-pine">500 ml Yield</div>
              <div class="font-display text-pine" style="font-size:1.3rem;font-weight:800;">~${bottles500ml} btls</div>
            </div>
          </div>
          <p class="text-xs text-muted mt-2">Cured 30 days in sealed drums (+ yeast pinch), burped daily in Week 1. Strained residue enters compost safely.</p>
        </div>

        <!-- 3. Interactive C:N & Moisture Odor-Control Simulator -->
        <div class="surface-card">
          <span class="tag tag-pine">Step 3 • Odor-Locking Carbon Brown Simulator</span>
          <h2 class="section-heading mt-2">Moisture (50–60%) &amp; C:N (25:1–35:1) Balance</h2>
          <p class="text-xs text-muted mt-1">
            Adjust wet kitchen waste vs. shredded cardboard, dry leaves &amp; raw sawdust to keep the Matir Khamba strictly inside the aerobic odor-free window!
          </p>
          <div class="mt-3">
            <div class="flex-between text-xs" style="font-weight:700;margin-bottom:4px;">
              <span>Wet Kitchen Scraps (~70% moisture)</span>
              <span class="font-mono">${wetKg} kg</span>
            </div>
            <input type="range" min="2" max="15" step="0.5" value="${wetKg}" oninput="window.AnkurApp.setCompostMix('wet', this.value)" />
          </div>
          <div class="mt-2">
            <div class="flex-between text-xs" style="font-weight:700;margin-bottom:4px;">
              <span>Carbon Browns (Cardboard / Sawdust / Raw Chips)</span>
              <span class="font-mono">${brownKg} kg</span>
            </div>
            <input type="range" min="0.5" max="10" step="0.5" value="${brownKg}" oninput="window.AnkurApp.setCompostMix('brown', this.value)" />
          </div>
          <div class="grid-2 mt-3">
            <div class="surface-card-soft">
              <div class="text-xs text-muted">Est. Moisture Window</div>
              <div class="font-display" style="font-size:1.3rem;font-weight:800;color:${estMoisture>=50&&estMoisture<=60?'var(--pine)':'var(--danger)'};">${estMoisture}%</div>
              <div class="text-xs text-muted">Target: 50–60%</div>
            </div>
            <div class="surface-card-soft">
              <div class="text-xs text-muted">Est. C:N Ratio</div>
              <div class="font-display" style="font-size:1.3rem;font-weight:800;color:${estCN>=25&&estCN<=35?'var(--pine)':'var(--clay)'};">${estCN}:1</div>
              <div class="text-xs text-muted">Target: 25:1–35:1</div>
            </div>
          </div>
          <div class="mt-2">
            <span class="tag ${optimal ? 'tag-pine' : 'tag-danger'}">
              ${optimal ? "✓ Optimal Aerobic Zone — Zero Foul Odor (45–60 Day Harvest)" : estMoisture > 60 ? "⚠ Too Wet — Add more cardboard/sawdust to prevent anaerobic odor!" : "⚠ Too Dry — Add wet kitchen organics or citrus mist!"}
            </span>
          </div>
        </div>
      </div>

      ${this.pager("loop")}
    `;
  },

  /** PAGE 4: BANGLABIN-STYLE RATE CARD + SCREEN 2 BANGLISH QUICK-INTAKE */
  intake() {
    const S = window.AnkurApp.STATE;
    const D = window.AnkurApp.DATA;
    const I = S.intake;
    const total = Math.round(I.kitchen * 4 + I.citrus * 14 + I.browns * 3);
    const lowConf = I.conf < 0.75;
    const streams = [];
    if (I.kitchen > 0) streams.push({ type: "kitchen_organics", kg: I.kitchen, rate_bdt: 4 });
    if (I.citrus > 0) streams.push({ type: "fresh_citrus_peels", kg: I.citrus, rate_bdt: 14 });
    if (I.browns > 0) streams.push({ type: "carbon_browns", kg: I.browns, rate_bdt: 3 });

    const jsonObj = {
      zone: I.zone,
      pickup_slot: I.slot,
      streams,
      est_credit_bdt: total,
      confidence: Number(I.conf.toFixed(2)),
      needs_human_review: lowConf,
      unicode_nfc: true,
      raw_input_preview: (I.text || "").normalize("NFC").slice(0, 68)
    };

    return `
      <span class="eyebrow">Screen 2 • Published Rates &amp; Banglish Quick-Intake</span>
      <h1 class="page-title">Transparent Rates &amp; Banglish Pickup Composer</h1>
      <p class="page-lead">
        Inspired by BanglaBin's published rate clarity, paired with a Claude-like Banglish/Bangla composer. Simple weight × rate math runs deterministically; structured JSON previews include Google PAIR controls.
      </p>

      <!-- BanglaBin-Inspired Bilingual Rate Card -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <h2 class="section-heading">Current Dhaka Credit Rates / বর্তমান দর</h2>
          <span class="tag tag-pine">Visible Digital Scale • Zero Haggling</span>
        </div>
        <div class="grid-2 mt-3">
          ${D.rateCard.map(r => `
            <div class="rate-row">
              <div>
                <div style="font-weight:800;font-size:0.9rem;color:var(--ink);">${r.en} <span class="text-muted" style="font-weight:600;">• ${r.bn}</span></div>
                <div class="text-xs text-muted">${r.note}</div>
              </div>
              <div style="text-align:right;flex-shrink:0;">
                <div class="font-display text-pine" style="font-size:1.15rem;font-weight:800;">${r.rate}</div>
                <div class="text-xs text-clay" style="font-weight:700;">${r.trend}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Main Split Workspace: Left Composer + Calc + Map | Right JSON Artifact + PAIR -->
      <div class="split-pane mt-4">
        <div style="display:flex;flex-direction:column;gap:18px;">
          <!-- Claude-Style Banglish Composer -->
          <div class="claude-composer">
            <div class="flex-between" style="margin-bottom:8px;">
              <label for="intake-textarea" class="text-xs" style="font-weight:800;color:var(--pine);">Banglish / Bangla / English Pickup Message</label>
              <span class="tag tag-pine font-mono">Unicode NFC: Active</span>
            </div>
            <textarea id="intake-textarea" rows="3" oninput="window.AnkurApp.updateIntakeField('text', this.value, this)">${I.text}</textarea>
            <div class="composer-toolbar">
              <button id="voice-note-btn" type="button" class="btn btn-clay" style="min-height:40px;font-size:0.8rem;" onclick="window.AnkurApp.simulateVoice()">
                🎙 <span id="voice-btn-label">Simulate Voice Note</span>
                <span id="voice-eq" class="voice-eq hidden"><span></span><span></span><span></span></span>
              </button>
              <button type="button" class="btn btn-primary" style="min-height:40px;font-size:0.8rem;" onclick="window.AnkurApp.parseIntakeText()">Parse Message</button>
            </div>
            <div class="composer-chips">
              <button type="button" class="chip-btn" onclick="window.AnkurApp.applyIntakePreset(0)">1. Malibagh (3kg veg + 1kg citrus)</button>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.applyIntakePreset(1)">2. Motijheel 4B (2kg veg + 1.5kg browns)</button>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.applyIntakePreset(2)">3. Merul Badda (2.5kg citrus + 4kg raw wood)</button>
              <button type="button" class="chip-btn warn" onclick="window.AnkurApp.applyIntakePreset(3)">4. Ambiguous Low-Conf (0.58 Graceful Failure)</button>
            </div>
          </div>

          <!-- Deterministic Calculator -->
          <div class="surface-card">
            <div class="flex-between">
              <h2 class="section-heading">Deterministic Weight × Rate Breakdown</h2>
              <select class="field-input" style="width:auto;" onchange="window.AnkurApp.updateIntakeField('zone', this.value)">
                ${D.zones.map(z => `<option value="${z.name}" ${I.zone===z.name?'selected':''}>${z.name} (${z.code})</option>`).join("")}
                <option value="Unknown Ward" ${I.zone==="Unknown Ward"?'selected':''}>Unspecified Ward</option>
              </select>
            </div>
            <div class="grid-3 mt-3">
              <div class="surface-card-soft">
                <div class="text-xs" style="font-weight:800;">Kitchen Organics</div>
                <div class="text-xs text-pine" style="font-weight:700;">৳4 / kg</div>
                <input id="input-kitchen" type="number" min="0" max="50" step="0.5" value="${I.kitchen}" class="field-input mt-2 font-mono" oninput="window.AnkurApp.updateIntakeField('kitchen', this.value, this)" />
              </div>
              <div class="surface-card-soft" style="background:rgba(236,200,116,0.22);border-color:rgba(135,96,62,0.3);">
                <div class="text-xs" style="font-weight:800;">Fresh Citrus Peels</div>
                <div class="text-xs text-clay" style="font-weight:700;">৳14 / kg (Premium)</div>
                <input id="input-citrus" type="number" min="0" max="50" step="0.5" value="${I.citrus}" class="field-input mt-2 font-mono" oninput="window.AnkurApp.updateIntakeField('citrus', this.value, this)" />
              </div>
              <div class="surface-card-soft">
                <div class="text-xs" style="font-weight:800;">Carbon Browns</div>
                <div class="text-xs text-muted" style="font-weight:700;">৳3 / kg (Untreated)</div>
                <input id="input-browns" type="number" min="0" max="50" step="0.5" value="${I.browns}" class="field-input mt-2 font-mono" oninput="window.AnkurApp.updateIntakeField('browns', this.value, this)" />
              </div>
            </div>

            <div class="surface-card-soft mt-3 flex-between" style="background:rgba(47,79,56,0.07);border-color:rgba(47,79,56,0.2);">
              <div>
                <div class="text-xs text-muted" style="font-weight:700;">Transparent Formula</div>
                <div class="font-mono text-sm text-pine" style="font-weight:700;">(${I.kitchen}×৳4) + (${I.citrus}×৳14) + (${I.browns}×৳3) = ৳${total}</div>
              </div>
              <button type="button" class="btn btn-primary" onclick="window.AnkurApp.bookPickupFromIntake()">Book &amp; Credit +৳${total} →</button>
            </div>
          </div>

          <!-- Interactive Dhaka Ward Pin-Drop Map -->
          <div class="surface-card">
            <div class="flex-between" style="margin-bottom:10px;">
              <div>
                <h3 class="section-heading">Pin Your Dhaka Ward / ম্যাপে পিন দিন</h3>
                <p class="text-xs text-muted">Click any ward cluster on the map to snap your pickup route.</p>
              </div>
              <span class="tag tag-gold">Selected: ${I.zone}</span>
            </div>
            ${window.AnkurApp.Visuals.dhakaWardMapSVG(I.zone, I.pinX, I.pinY)}
          </div>
        </div>

        <!-- Right Artifact Pane: Graceful Failure + JSON + PAIR -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          ${lowConf ? `
            <div class="surface-card" style="background:rgba(135,96,62,0.14);border:2px solid var(--clay);">
              <span class="tag tag-danger">Graceful Failure • Confidence ${I.conf.toFixed(2)} (&lt; 0.75)</span>
              <h3 class="font-display mt-2" style="font-size:1.2rem;">"I'm not sure" — Clarification Needed</h3>
              <p class="text-xs mt-2"><strong>Why:</strong> Missing exact kg weights, ward zone, and whether the broken wood is untreated or varnished/MDF.</p>
              <p class="text-xs mt-1"><strong>Next Step:</strong> Adjust the weight fields on the left, scan the wood photo, or ask a human hub operator. (Never a dead-end Error 500.)</p>
              <div class="flex-wrap-gap mt-2">
                <button type="button" class="btn btn-clay" style="min-height:40px;font-size:0.78rem;" onclick="window.AnkurApp.showToast('Human Hub Operator alerted for HITL intake verification.')">Ask Hub Operator</button>
                <button type="button" class="btn btn-ghost" style="min-height:40px;font-size:0.78rem;" onclick="window.AnkurApp.Router.go('scanner')">Open Wood Scanner</button>
              </div>
            </div>
          ` : ""}

          <div class="surface-card-dark">
            <div class="flex-between" style="margin-bottom:10px;">
              <span class="eyebrow" style="color:var(--gold);">Structured JSON Artifact</span>
              <span class="tag font-mono" style="background:${lowConf?'var(--clay)':'rgba(134,176,110,0.28)'};color:#FFFDF7;">conf: ${I.conf.toFixed(2)}</span>
            </div>
            <pre class="json-artifact">${JSON.stringify(jsonObj, null, 2)}</pre>

            <div class="mt-3" style="padding-top:14px;border-top:1px solid rgba(255,255,255,0.14);">
              <div class="text-xs" style="color:rgba(247,241,225,0.75);font-weight:700;margin-bottom:8px;">Google PAIR Feedback &amp; Control</div>
              <div class="grid-2" style="gap:8px;">
                <button type="button" class="btn" style="background:var(--sage);color:var(--pine-dark);" onclick="window.AnkurApp.showToast('Marked [Correct] — Logged to golden_set.csv feedback queue.')">[Correct]</button>
                <button type="button" class="btn btn-gold" onclick="document.getElementById('input-kitchen').focus();window.AnkurApp.showToast('Edit Weight/Zone active on left pane.');">[Edit Weight/Zone]</button>
                <button type="button" class="btn" style="background:rgba(255,255,255,0.14);color:#FFFDF7;" onclick="window.AnkurApp.showToast('Marked [Wrong] — Flagged for Banglish parser improvement.')">[Wrong]</button>
                <button type="button" class="btn btn-clay" onclick="window.AnkurApp.showToast('Routed to Human Hub Operator (HITL) — Response in ~5 min.')">[Ask Human]</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      ${this.pager("intake")}
    `;
  },

  /** PAGE 5: BANGLABIN-INSPIRED LIVE PICKUP TRACKER */
  track() {
    const S = window.AnkurApp.STATE;
    const t = S.trackings[S.activeTrackingId] || Object.values(S.trackings)[0];
    const allIds = Object.keys(S.trackings);
    const steps = [
      { num: 1, title: "Pickup Requested", bn: "অনুরোধ গৃহীত", desc: "Segregated streams & zone logged" },
      { num: 2, title: "Ward Geo-Batched", bn: "ওয়ার্ড রাউটিং", desc: "Clustered with neighbor pickups" },
      { num: 3, title: "Verified Rider En Route", bn: "রাইডার পথে", desc: "ID-checked runner + Hybrid Bosta" },
      { num: 4, title: "Weighed & Credited", bn: "ডিজিটাল ওজন ও ক্রেডিট", desc: "Visible scale + instant Wallet Credits" }
    ];

    return `
      <span class="eyebrow">BanglaBin-Inspired Transparency • পিকআপ ট্র্যাক করুন</span>
      <h1 class="page-title">Track Your Doorstep Pickup</h1>
      <p class="page-lead">
        Enter your 6-digit tracking token (or pick a live sample below) to see your ward batch status, NID-verified neighborhood rider, and digital weighing receipt.
      </p>

      <!-- Search Box -->
      <div class="claude-composer mt-4">
        <div class="flex-between">
          <input id="track-search-input" type="text" value="${t.id}" placeholder="Enter Tracking ID e.g. AB-104829" style="flex:1;min-width:180px;" />
          <button type="button" class="btn btn-primary" onclick="window.AnkurApp.lookupTracking()">Track Status →</button>
        </div>
        <div class="composer-chips">
          <span class="text-xs text-muted" style="align-self:center;font-weight:700;">Active Tokens:</span>
          ${allIds.map(id => `<button type="button" class="chip-btn" style="${id===t.id?'background:var(--pine);color:#FFFDF7;':''}" onclick="window.AnkurApp.selectTracking('${id}')">${id}</button>`).join("")}
        </div>
      </div>

      <!-- Tracking Status Card -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <div>
            <span class="tag tag-pine font-mono">${t.id}</span>
            <h2 class="section-heading mt-1">${t.statusLabel}</h2>
            <p class="text-xs text-muted mt-1">${t.zone} • Scheduled Window: <strong>${t.slot}</strong></p>
          </div>
          <button type="button" class="btn btn-soft" onclick="window.AnkurApp.advanceTrackingStep('${t.id}')">Simulate Next Stage →</button>
        </div>

        <div class="stepper mt-4">
          ${steps.map(st => {
            const cls = st.num < t.step ? "done" : st.num === t.step ? "current" : "";
            return `
              <div class="step-node ${cls}">
                <div class="flex-between">
                  <span class="tag ${st.num<=t.step?'tag-pine':'tag-clay'} font-mono">0${st.num}</span>
                  ${st.num < t.step ? '<span class="text-pine" style="font-weight:800;">✓</span>' : ''}
                </div>
                <div style="font-weight:800;font-size:0.88rem;margin-top:8px;">${st.title}</div>
                <div class="text-xs text-clay" style="font-weight:600;">${st.bn}</div>
                <div class="text-xs text-muted mt-1">${st.desc}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="grid-2 mt-4">
          <div class="surface-card-soft">
            <span class="eyebrow">Safety First • Verified Runner</span>
            <div style="font-weight:800;margin-top:6px;">${t.rider}</div>
            <p class="text-xs text-muted mt-1">Equipment: ${t.bosta} + Calibrated Digital Hanging Scale. Address shared strictly with assigned runner.</p>
          </div>
          <div class="surface-card-soft">
            <span class="eyebrow">Digital Weighing Preview</span>
            <div class="font-mono text-xs mt-2">
              Kitchen: ${t.kitchenKg} kg (৳4) • Citrus: ${t.citrusKg} kg (৳14) • Browns: ${t.brownsKg} kg (৳3)
            </div>
            <div class="font-display text-pine mt-1" style="font-size:1.35rem;font-weight:800;">Estimated Credit: +৳${t.creditBdt}</div>
          </div>
        </div>
      </div>

      ${this.pager("track")}
    `;
  },

  /** PAGE 6: SLIDE 03 & SCREEN 3 — NON-WRAPPER AI, SAFETY SCANNER & GOLDEN SET */
  scanner() {
    const S = window.AnkurApp.STATE;
    const scan = window.AnkurApp.DATA.scans[S.activeScan];
    const V = window.AnkurApp.Visuals;

    return `
      <span class="eyebrow">Slide 03 &amp; Screen 3 • Practical AI &amp; Google PAIR</span>
      <h1 class="page-title">Wood &amp; Citrus Safety Scanner + PAIR Guardrails</h1>
      <p class="page-lead">
        Screens incoming broken wood to block heavy-metal leaching (Cu, Cr, As) and verifies fresh citrus for 1:3:10 fermentation. Includes our live Thin-Wrapper Test &amp; Golden Set evaluator.
      </p>

      <!-- Scanner Split Pane -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <div class="text-xs text-muted" style="font-weight:800;text-transform:uppercase;margin-bottom:10px;">Select Static Sample Scan (or Upload Local Photo)</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${Object.entries(window.AnkurApp.DATA.scans).map(([key, item], idx) => `
              <button type="button" class="layer-item ${S.activeScan===key?'active':''}" onclick="window.AnkurApp.setActiveScan('${key}')">
                <span class="tag ${item.badgeClass} font-mono">0${idx+1}</span>
                <div style="min-width:0;">
                  <div style="font-weight:800;font-size:0.88rem;color:var(--ink);">${item.title}</div>
                  <div class="text-xs text-muted">${item.bn} • conf: ${item.conf.toFixed(2)}</div>
                </div>
              </button>
            `).join("")}
          </div>
          <div class="mt-3">
            <input id="scanner-file-input" type="file" accept="image/*" class="hidden" onchange="window.AnkurApp.handleScannerPhoto(event)" />
            <button type="button" class="btn btn-ghost" style="width:100%;" onclick="document.getElementById('scanner-file-input').click()">↑ Preview Local Photo on Scanner Card</button>
          </div>
        </div>

        <div class="surface-card">
          <div class="flex-between">
            <span class="tag ${scan.badgeClass}">${scan.badge}</span>
            <span class="tag tag-pine font-mono">Confidence: ${scan.conf.toFixed(2)}</span>
          </div>
          <h2 class="section-heading mt-2">${scan.title}</h2>
          <div class="text-xs text-clay" style="font-weight:600;">${scan.bn}</div>

          <div class="surface-card-soft mt-3" style="height:175px;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:8px;">
            ${S.customScanImg ? `<img src="${S.customScanImg}" alt="Uploaded sample" style="width:100%;height:100%;object-fit:cover;border-radius:10px;"/>` : V.scannerSVG(S.activeScan)}
          </div>

          <div class="surface-card-soft mt-3">
            <div class="eyebrow">Scientific &amp; Safety Rationale</div>
            <p class="text-sm mt-1">${scan.rationale}</p>
            <div class="text-xs text-pine mt-2" style="font-weight:800;">${scan.action}</div>
          </div>

          <div class="flex-wrap-gap mt-3">
            <button type="button" class="btn btn-primary" onclick="window.AnkurApp.showToast('Scanner verdict marked [Correct].')">[Correct]</button>
            <button type="button" class="btn btn-ghost" onclick="window.AnkurApp.showToast('Scanner verdict flagged [Wrong] for model review.')">[Wrong]</button>
            <button type="button" class="btn btn-clay" onclick="window.AnkurApp.showToast('Routed to Human Hub Operator for manual inspection.')">[Ask Hub Operator]</button>
          </div>
        </div>
      </div>

      <!-- Interactive Thin-Wrapper Test & Golden Set Explorer -->
      <div class="grid-2 mt-4">
        <div class="surface-card">
          <div class="flex-between">
            <div>
              <span class="eyebrow">Aethermind 15% AI Rubric</span>
              <h2 class="section-heading mt-1">Live "Thin-Wrapper" Stress Test</h2>
            </div>
            <button type="button" class="btn ${S.thinWrapperApiDeleted ? 'btn-clay' : 'btn-soft'}" onclick="window.AnkurApp.toggleThinWrapper()">
              ${S.thinWrapperApiDeleted ? "Restore External AI API" : "Simulate AI API Deleted"}
            </button>
          </div>
          <p class="text-xs text-muted mt-2">
            "If the external LLM API call is deleted, is anything of ours left?" Toggle the switch to verify our core circular platform stays 100% operational.
          </p>
          <div class="grid-2 mt-3" style="gap:10px;">
            <div class="surface-card-soft"><strong class="text-pine">✓ ONLINE</strong><div class="text-xs text-muted">Deterministic ৳/kg Payout Math</div></div>
            <div class="surface-card-soft"><strong class="text-pine">✓ ONLINE</strong><div class="text-xs text-muted">Wallet Ledger &amp; ৳180/mo Billing</div></div>
            <div class="surface-card-soft"><strong class="text-pine">✓ ONLINE</strong><div class="text-xs text-muted">Ward Clustering &amp; Tracking IDs</div></div>
            <div class="surface-card-soft" style="${S.thinWrapperApiDeleted ? 'border-color:var(--clay);background:rgba(236,200,116,0.22);' : ''}">
              <strong style="color:${S.thinWrapperApiDeleted?'var(--clay)':'var(--pine)'};">${S.thinWrapperApiDeleted ? "↳ GRACEFUL FALLBACK" : "✓ ONLINE"}</strong>
              <div class="text-xs text-muted">${S.thinWrapperApiDeleted ? "Form sliders + HITL review take over seamlessly" : "Banglish JSON + Vision Toxicity Assist"}</div>
            </div>
          </div>
        </div>

        <div class="surface-card">
          <div class="flex-between">
            <div>
              <span class="eyebrow">Auditable QA • golden_set.csv</span>
              <h2 class="section-heading mt-1">30-Row Bangla/Banglish Benchmark</h2>
            </div>
            <span class="tag tag-pine font-mono">27/30 (90.0%) Pass</span>
          </div>
          <div style="overflow-x:auto;margin-top:12px;">
            <table style="width:100%;border-collapse:collapse;font-size:0.74rem;">
              <thead>
                <tr style="border-bottom:1px solid var(--border-strong);text-align:left;color:var(--muted);">
                  <th style="padding:6px;">ID</th><th style="padding:6px;">Sample Query</th><th style="padding:6px;">Expected Output</th><th style="padding:6px;">Conf</th>
                </tr>
              </thead>
              <tbody>
                ${window.AnkurApp.DATA.goldenSet.map(r => `
                  <tr style="border-bottom:1px solid var(--border-subtle);">
                    <td style="padding:6px;" class="font-mono">${r.id}</td>
                    <td style="padding:6px;">${r.input}</td>
                    <td style="padding:6px;font-weight:700;color:var(--pine);">${r.expected}</td>
                    <td style="padding:6px;" class="font-mono">${r.conf}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      ${this.pager("scanner")}
    `;
  },

  /** PAGE 7: SCREEN 4 — NEIGHBORHOOD LOYALTY SHOP */
  shop() {
    const S = window.AnkurApp.STATE;
    const q = (S.shopQuery || "").normalize("NFC").toLowerCase().trim();
    const filtered = window.AnkurApp.DATA.products.filter(p => {
      if (S.shopCategory !== "all" && p.cat !== S.shopCategory) return false;
      if (S.shopAptSafeOnly && !p.aptSafe) return false;
      if (q) {
        const hay = `${p.name} ${p.bn} ${p.note} ${p.keywords}`.normalize("NFC").toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    return `
      <div class="flex-between">
        <div>
          <span class="eyebrow">Screen 4 • 100% Customer-Only Circular Store</span>
          <h1 class="page-title">Neighborhood Loyalty Shop</h1>
        </div>
        <span class="tag tag-pine font-mono">Unicode NFC Bangla/Banglish Search</span>
      </div>
      <p class="page-lead">
        Redeem earned Wallet Credits (৳${S.walletBalance} available) for fragrant odor-free bio-compost, 1:3:10 citrus bio-enzyme sprays, and seepage-safe terracotta Khamba kits made right in your Dhaka ward.
      </p>

      <!-- Search & Filters -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <input id="shop-search-input" type="search" value="${S.shopQuery}" class="field-input" style="flex:1;min-width:220px;"
            placeholder='Try Bangla/Banglish: "gondho chara sar", "কম্পোস্ট", "citrus", "khamba"...'
            oninput="window.AnkurApp.setShopQuery(this.value)" />
          <label class="btn btn-ghost" style="user-select:none;">
            <input type="checkbox" ${S.shopAptSafeOnly ? "checked" : ""} onchange="window.AnkurApp.toggleShopAptSafe(this.checked)" />
            Apartment-Safe / Zero Seepage
          </label>
        </div>
        <div class="flex-wrap-gap mt-3">
          ${[
            ["all", "All Products"],
            ["compost", "Odor-Free Compost"],
            ["spray", "Citrus Bio-Enzyme Spray"],
            ["kits", "Terracotta Khamba & Saplings"]
          ].map(([cat, lbl]) => `
            <button type="button" class="btn ${S.shopCategory===cat?'btn-primary':'btn-ghost'}" style="min-height:40px;font-size:0.8rem;" onclick="window.AnkurApp.setShopCategory('${cat}')">${lbl}</button>
          `).join("")}
        </div>
      </div>

      <!-- Products Grid -->
      <div class="grid-3 mt-4">
        ${filtered.length ? filtered.map(p => `
          <div class="surface-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              ${window.AnkurApp.Visuals.productThumbSVG(p.cat)}
              <div class="flex-between mt-2">
                <span class="tag ${p.aptSafe ? 'tag-pine' : 'tag-gold'}">${p.aptSafe ? "Apartment-Safe • 0 Seepage" : "Open Garden Blend"}</span>
                <span class="font-display text-pine" style="font-size:1.25rem;font-weight:800;">৳${p.price}</span>
              </div>
              <h3 class="font-display mt-2" style="font-size:1.05rem;">${p.name}</h3>
              <div class="text-xs text-clay" style="font-weight:600;">${p.bn}</div>
              <p class="text-xs text-muted mt-2">${p.note}</p>
            </div>
            <button type="button" class="btn btn-primary mt-3" style="width:100%;" onclick="window.AnkurApp.addToCart('${p.id}')">+ Add to Cart (Credit Eligible)</button>
          </div>
        `).join("") : `<div class="surface-card" style="grid-column:1/-1;text-align:center;">No products matched "${q}". Try "gondho chara sar", "citrus", or "khamba".</div>`}
      </div>

      ${this.pager("shop")}
    `;
  },

  /** PAGE 8: SCREEN 5 — LEASE A ROOFTOP CORNER PORTAL */
  rooftop() {
    const S = window.AnkurApp.STATE;
    const V = window.AnkurApp.Visuals;
    const layerSpecs = {
      1: { title: "L1: Raised 6-Inch Steel Frame", desc: "Lifts every compost stack off the concrete roof slab—guaranteeing zero slab contact, airflow underneath, and effortless sweeping." },
      2: { title: "L2: Heavy-Duty Lipped Waterproof Catch Tray", desc: "Industrial-grade HDPE drip pan sits below every unit to guarantee 0% moisture ever touches the building ceiling." },
      3: { title: "L3: Corrugated Cardboard & Sawdust Moisture Bed", desc: "Absorbs any excess liquid, locking aerobic moisture at 50–60% and preventing ammonia or rotten odor." },
      4: { title: "L4: Perforated Terracotta Matir Khamba + HDPE Bins", desc: "Modeled on India's Daily Dump Khamba: passive aeration produces rich, fragrant bio-soil in 45–60 days." }
    }[S.rooftopLayer];

    const rentBase = S.rooftopSqft === 120 ? 2000 : S.rooftopSqft === 150 ? 2500 : 3000;
    const freeFlats = Math.min(S.rooftopFlats, S.rooftopSqft === 120 ? 10 : S.rooftopSqft === 150 ? 15 : 20);
    const tonnes = ((S.rooftopFlats / 100) * 12).toFixed(1);

    return `
      <span class="eyebrow">Screen 5 • Zero-Seepage Engineering</span>
      <h1 class="page-title">Lease a Rooftop Corner Portal</h1>
      <p class="page-lead">
        Turn an unused 120–200 sq ft shaded apartment rooftop corner into a clean circular micro-hub—solving Dhaka's 34% vs. 60% apartment gardening gap with zero slab contact.
      </p>

      <!-- Exploded 4-Layer Visual -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <h2 class="section-heading">Interactive 4-Layer Seepage-Proof Stack</h2>
          <p class="text-xs text-muted mt-1">Click any layer in the diagram to inspect the engineering spec.</p>
          <div class="mt-3">${V.rooftopStackSVG(S.rooftopLayer)}</div>
        </div>
        <div class="surface-card">
          <span class="tag tag-pine">Layer 0${S.rooftopLayer} Engineering Spec</span>
          <h3 class="font-display mt-2" style="font-size:1.3rem;color:var(--pine);">${layerSpecs.title}</h3>
          <p class="text-sm text-muted mt-2">${layerSpecs.desc}</p>
          <div class="flex-wrap-gap mt-3">
            ${[1,2,3,4].map(n => `<button type="button" class="chip-btn" style="${S.rooftopLayer===n?'background:var(--pine);color:#FFFDF7;':''}" onclick="window.AnkurApp.setRooftopLayer(${n})">Layer ${n}</button>`).join("")}
          </div>
        </div>
      </div>

      <!-- Building Committee Interactive Estimator -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <h2 class="section-heading">Building Committee Hub Estimator</h2>
          <div class="mt-3">
            <div class="text-xs text-muted" style="font-weight:800;margin-bottom:8px;">1. Shaded Rooftop Corner Size</div>
            <div class="grid-3">
              ${[120, 150, 200].map(sz => `
                <button type="button" class="btn ${S.rooftopSqft===sz?'btn-primary':'btn-ghost'}" onclick="window.AnkurApp.setRooftopField('rooftopSqft', ${sz})">${sz} sq ft</button>
              `).join("")}
            </div>
          </div>

          <div class="mt-3">
            <div class="flex-between text-xs" style="font-weight:800;margin-bottom:6px;">
              <span>2. Participating Flats in Building / Cluster</span>
              <span class="tag tag-pine font-mono">${S.rooftopFlats} Flats</span>
            </div>
            <input type="range" min="10" max="100" step="5" value="${S.rooftopFlats}" oninput="window.AnkurApp.setRooftopField('rooftopFlats', Number(this.value))" />
          </div>

          <div class="mt-3">
            <div class="text-xs text-muted" style="font-weight:800;margin-bottom:8px;">3. Committee Benefit Option</div>
            <div class="grid-2">
              <button type="button" class="btn ${S.rooftopBenefit==='rent'?'btn-primary':'btn-ghost'}" onclick="window.AnkurApp.setRooftopField('rooftopBenefit', 'rent')">Monthly Cash Rent (৳2k–3k)</button>
              <button type="button" class="btn ${S.rooftopBenefit==='barter'?'btn-primary':'btn-ghost'}" onclick="window.AnkurApp.setRooftopField('rooftopBenefit', 'barter')">Free Weekly Trash + Refills</button>
            </div>
          </div>
        </div>

        <div class="surface-card-dark">
          <span class="eyebrow" style="color:var(--gold);">Estimated Committee Return</span>
          <div class="stat-big mt-2" style="color:#FFFDF7;">
            ${S.rooftopBenefit === "rent" ? `৳${rentBase.toLocaleString()} / mo` : `${freeFlats} Free Flats + Refills`}
          </div>
          <p class="text-xs mt-2" style="color:rgba(247,241,225,0.82);">
            ${S.rooftopBenefit === "rent"
              ? `Direct monthly roof-corner lease for ${S.rooftopSqft} sq ft paid to your building committee, with full operator maintenance.`
              : `Free weekly segregated + dry trash pickup for ${freeFlats} flats (worth ৳${(freeFlats*180).toLocaleString()}/mo) plus monthly compost & citrus spray refills.`
            }
          </p>
          <div class="grid-2 mt-3" style="gap:10px;">
            <div style="background:rgba(255,255,255,0.1);padding:12px;border-radius:12px;">
              <div class="text-xs" style="color:rgba(247,241,225,0.75);">Annual Organics Diverted</div>
              <div class="font-display text-gold" style="font-size:1.3rem;font-weight:800;">${tonnes} Tonnes</div>
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:12px;border-radius:12px;">
              <div class="text-xs" style="color:rgba(247,241,225,0.75);">Slab Seepage Risk</div>
              <div class="font-display" style="font-size:1.3rem;font-weight:800;color:var(--sage);">0%</div>
            </div>
          </div>
          <button type="button" class="btn btn-gold mt-3" style="width:100%;" onclick="window.AnkurApp.showToast('Site inspection requested for ${S.rooftopSqft} sq ft rooftop corner!')">Request Rooftop Site Inspection</button>
        </div>
      </div>

      ${this.pager("rooftop")}
    `;
  },

  /** PAGE: DATA RETENTION, TECH STACK, HARDWARE BOM & SMART CITY COLLABORATION */
  datastack() {
    const S = window.AnkurApp.STATE;
    const D = window.AnkurApp.DATA;
    const comp = D.hardwareComponents.find(c => c.id === S.activeComponentId) || D.hardwareComponents[0];
    const compImgSrc = S.resolvedComponentSrc[comp.id] || `./components/${comp.id}.svg`;
    const totalBom = D.hardwareComponents.reduce((sum, c) => sum + c.costBdt, 0) + 550; // + enclosure/wiring/PCB

    return `
      <span class="eyebrow">Data Retention • Tech Stack • Smarter &amp; Lower-Emission Dhaka</span>
      <h1 class="page-title">Data Tech Stack, Modular Hardware &amp; Smart City Collaboration</h1>
      <p class="page-lead">
        Built for university-scale dependability: a <strong>~৳${totalBom.toLocaleString()} modular ESP32 kit</strong> archives raw + calibrated rooftop telemetry across Dhaka's seasons—powering clean local soil today and open climate research for a smarter, lower-emission city tomorrow.
      </p>

      <!-- 1. Interactive Modular Hardware BOM & Component Inspector -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <div class="flex-between">
            <div>
              <span class="eyebrow">Local Dhaka BOM • Single-Layer DIY PCB</span>
              <h2 class="section-heading mt-1">Modular Hub Sensor Kit (~৳4,200)</h2>
            </div>
            <button type="button" class="btn btn-soft" style="min-height:38px;font-size:0.78rem;" onclick="window.AnkurApp.openGalleryDrawer('components')">🖼 Component Gallery (1–7)</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
            ${D.hardwareComponents.map(c => `
              <button type="button" class="layer-item ${S.activeComponentId===c.id?'active':''}" onclick="window.AnkurApp.setActiveComponent(${c.id})">
                <span class="tag tag-pine font-mono">#${c.id}</span>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:800;font-size:0.86rem;color:var(--ink);">${c.name}</div>
                  <div class="text-xs text-muted">${c.role}</div>
                </div>
                <span class="font-mono text-xs text-clay" style="font-weight:800;">~৳${c.costBdt}</span>
              </button>
            `).join("")}
          </div>
          <div class="text-xs text-muted mt-2">+ Weatherproof enclosure, connectors &amp; single-layer DIY PCB (~৳550) = <strong>~৳4,200 total</strong>.</div>
        </div>

        <div class="surface-card">
          <div class="flex-between">
            <span class="tag tag-gold font-mono">${comp.protocol}</span>
            <span class="tag tag-pine font-mono">Local Dhaka Est: ~৳${comp.costBdt}</span>
          </div>
          <h2 class="section-heading mt-2">${comp.name}</h2>
          <div class="text-xs text-clay" style="font-weight:700;">${comp.role}</div>

          <div class="surface-card-soft mt-3" style="height:190px;padding:0;overflow:hidden;position:relative;">
            <img id="datastack-comp-img" src="${compImgSrc}" alt="${comp.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />
            <span class="tag font-mono" style="position:absolute;bottom:8px;right:8px;background:rgba(36,56,42,0.88);color:#FFFDF7;">components/${comp.id}.jpg</span>
          </div>

          <p class="text-sm text-muted mt-3">${comp.desc}</p>
          <div class="surface-card-soft mt-3" style="border-color:var(--pine);">
            <div class="eyebrow">Engineering &amp; Honesty Guardrail</div>
            <p class="text-xs mt-1" style="font-weight:600;">${comp.guardrail}</p>
          </div>
        </div>
      </div>

      <!-- 2. Research-Grade Data Retention & Live Telemetry Curve -->
      <div class="grid-2 mt-4">
        <div class="surface-card">
          <div class="flex-between">
            <div>
              <span class="eyebrow">Longitudinal 45–60 Day Telemetry</span>
              <h2 class="section-heading mt-1">Moisture, Core Temp &amp; Operator Alerts</h2>
            </div>
            <span class="tag tag-pine font-mono">CSV / Parquet Ready</span>
          </div>
          <div class="mt-3">${window.AnkurApp.Visuals.telemetryCurveSVG()}</div>
          <p class="text-xs text-muted mt-2">
            Every moisture reading, MQ-135 odor alert, and daily ESP32-CAM A/B chili pot photo (Bhamare et al., 2023) is archived with probe IDs, calibration dates, and feedstock recipes.
          </p>
        </div>

        <div class="surface-card-dark">
          <span class="eyebrow" style="color:var(--gold);">End-to-End Tech Stack (Phase A → Phase B)</span>
          <h2 class="font-display mt-1" style="font-size:1.35rem;color:#FFFDF7;">Zero-Wrapper Modular Architecture</h2>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px;">
            <div style="background:rgba(255,255,255,0.08);padding:12px;border-radius:12px;">
              <strong class="text-gold text-xs">1. Edge / Rooftop Layer (Dec 11–20 Build)</strong>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.85);">ESP32 + DS18B20 + Capacitive Moisture + BME280 + MQ-135 + HX711 + ESP32-CAM on a repairable single-layer DIY PCB.</div>
            </div>
            <div style="background:rgba(255,255,255,0.08);padding:12px;border-radius:12px;">
              <strong class="text-gold text-xs">2. Data Retention &amp; Deterministic Core (Post-Dec 11)</strong>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.85);">PostgreSQL + pgvector time-series tables archiving raw + calibrated readings, deterministic ৳ payout ledgers, and Unicode NFC Bangla search.</div>
            </div>
            <div style="background:rgba(255,255,255,0.08);padding:12px;border-radius:12px;">
              <strong class="text-gold text-xs">3. Practical AI &amp; Google PAIR Layer</strong>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.85);">Banglish-to-JSON intake, wood-toxicity vision check, A/B leaf-area CV tracking, 30-row golden_set.csv QA, and human-approved bKash cashouts.</div>
            </div>
            <div style="background:rgba(255,255,255,0.08);padding:12px;border-radius:12px;">
              <strong class="text-gold text-xs">4. Open Research Export (Q2 2027+)</strong>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.85);">Anonymized CSV/Parquet seasonal snapshots (zero resident PII) ready for university climate, soil, and emission mitigation papers.</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Interactive Anonymized Research Dataset Preview + Simulated CSV Export -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <div>
            <span class="eyebrow">Open Data Pipeline • Zero Resident PII</span>
            <h2 class="section-heading mt-1">Archived Time-Series Schema Preview</h2>
          </div>
          <div class="flex-wrap-gap">
            <label class="btn btn-ghost" style="min-height:40px;font-size:0.78rem;user-select:none;">
              <input type="checkbox" ${S.anonymizeExport ? "checked" : ""} onchange="window.AnkurApp.toggleAnonymizeExport(this.checked)" />
              Strip Resident PII (Anonymized)
            </label>
            <button type="button" class="btn btn-primary" style="min-height:40px;font-size:0.78rem;" onclick="window.AnkurApp.downloadSampleCSV()">↓ Download Sample CSV</button>
          </div>
        </div>

        <div style="overflow-x:auto;margin-top:12px;">
          <table style="width:100%;border-collapse:collapse;font-size:0.73rem;">
            <thead>
              <tr style="border-bottom:1.5px solid var(--border-strong);text-align:left;color:var(--muted);">
                <th style="padding:7px;">timestamp</th>
                <th style="padding:7px;">hub_id</th>
                <th style="padding:7px;">batch_id</th>
                <th style="padding:7px;">probe / cal_date</th>
                <th style="padding:7px;">moisture (raw → %)</th>
                <th style="padding:7px;">temp_c</th>
                <th style="padding:7px;">mq135</th>
                <th style="padding:7px;">leaf_px</th>
                <th style="padding:7px;">resident_ref</th>
              </tr>
            </thead>
            <tbody>
              ${D.telemetrySampleRows.map(r => `
                <tr style="border-bottom:1px solid var(--border-subtle);">
                  <td style="padding:7px;" class="font-mono">${r.ts}</td>
                  <td style="padding:7px;font-weight:700;">${r.hub}</td>
                  <td style="padding:7px;" class="font-mono">${r.batch}</td>
                  <td style="padding:7px;" class="font-mono">${r.probe} (${r.cal})</td>
                  <td style="padding:7px;font-weight:700;color:${r.mPct>62?'var(--danger)':'var(--pine)'};" class="font-mono">${r.mRaw} → ${r.mPct}%</td>
                  <td style="padding:7px;" class="font-mono">${r.tempC}°C</td>
                  <td style="padding:7px;" class="font-mono">${r.mqRatio}</td>
                  <td style="padding:7px;" class="font-mono">${r.leafPx}</td>
                  <td style="padding:7px;color:${S.anonymizeExport?'var(--pine)':'var(--danger)'};font-weight:700;">${S.anonymizeExport ? "[REDACTED — ZERO PII]" : r.flatPii}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 4. Collaborative Intentions: Smarter, Efficient Dhaka & Lessened Greenhouse Emissions -->
      <div class="surface-card mt-4">
        <span class="eyebrow">Collaborative Vision • Smarter City &amp; Emission Mitigation</span>
        <h2 class="section-heading mt-1">Our Collaborative Intentions for a Cleaner, Lower-Emission Dhaka</h2>
        <p class="text-sm text-muted mt-1">
          Diverting wet organic waste from anaerobic open Secondary Transfer Stations (STSs) and landfills directly curbs uncontrolled methane (CH₄) and toxic leachate—while turning neighborhood rooftops into living urban cooling &amp; research nodes.
        </p>

        <div class="grid-3 mt-3">
          <div class="surface-card-soft" style="border-color:var(--pine);">
            <span class="tag tag-pine">1. University &amp; Lab Co-Research</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">BRACU, BIGD &amp; Local Researchers</h3>
            <p class="text-xs text-muted mt-1">Share anonymized seasonal Dhaka rooftop datasets (moisture, thermal curing, A/B plant growth) so researchers can validate urban composting kinetics, soil NPK/heavy-metal safety, and Phase 3 Tier-2 SCD40 CO₂ flux.</p>
          </div>
          <div class="surface-card-soft" style="border-color:var(--clay);">
            <span class="tag tag-gold">2. Resident &amp; Committee Co-Ownership</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">Zero-Friction Neighborhood Hubs</h3>
            <p class="text-xs text-muted mt-1">Partner directly with Dhaka flat committees via zero-seepage leased corners, visible digital weighing, and batch QR labels—transforming waste bills into hyperlocal bio-soil and cooler green rooftops.</p>
          </div>
          <div class="surface-card-soft" style="border-color:var(--sage);">
            <span class="tag tag-clay">3. Smarter City &amp; Lower Emissions</span>
            <h3 class="font-display mt-2" style="font-size:1.05rem;">Decentralized Ward Efficiency (Phase 3)</h3>
            <p class="text-xs text-muted mt-1">Cut wet waste haulage trips, eliminate single-use polythene, and prevent anaerobic STS rotting—creating an open-source (MIT) blueprint that future municipal wards and civic climate teams can replicate affordably.</p>
          </div>
        </div>

        <!-- Grounded Phased Rollout Table -->
        <div class="mt-4">
          <h3 class="font-display" style="font-size:1.05rem;color:var(--pine);margin-bottom:10px;">Grounded Small-Scale Implementation Roadmap</h3>
          <div class="grid-3">
            ${D.rolloutPhases.map(p => `
              <div class="surface-card-soft">
                <span class="tag tag-pine font-mono">${p.window}</span>
                <div style="font-weight:800;font-size:0.9rem;margin-top:8px;">${p.phase}</div>
                <p class="text-xs text-muted mt-1">${p.deliverable}</p>
                <div class="text-xs text-clay mt-2" style="font-weight:700;">${p.discipline}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      ${this.pager("datastack")}
    `;
  },

  /** PAGE 9: SLIDES 04 & 05 — 1-HUB UNIT ECONOMICS & SDG SCALE SIMULATOR */
  economics() {
    const h = window.AnkurApp.STATE.economicsHubs;
    const rev = 46550 * h;
    const cost = 34780 * h;
    const net = 11770 * h;

    return `
      <span class="eyebrow">Slides 04 &amp; 05 • Business Model &amp; UN SDG 12.5 / 11.6 Impact</span>
      <h1 class="page-title">Interactive Unit Economics &amp; Dhaka Scale Simulator</h1>
      <p class="page-lead">
        Slide from <strong>1 Pilot Hub (100 Flats)</strong> up to <strong>10 Dhaka Wards (1,000 Flats)</strong> to inspect live monthly P&amp;L, 25.3% operating margin, ~3.5–4 month CapEx payback, and annual SDG impact.
      </p>

      <!-- Hub Scale Slider -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <div>
            <h2 class="section-heading">Scale Operational Rooftop Hubs</h2>
            <div class="text-xs text-muted">Each hub serves 100 flats • CapEx ৳35k–৳45k/hub • Payback ~3.5–4 months</div>
          </div>
          <span class="tag tag-pine font-mono" style="font-size:0.9rem;padding:6px 14px;">${h} Hub${h>1?'s':''} (${h*100} Flats)</span>
        </div>
        <div class="mt-3">
          <input type="range" min="1" max="10" step="1" value="${h}" oninput="window.AnkurApp.setEconomicsHubs(this.value)" />
        </div>

        <div class="grid-3 mt-4">
          <div class="surface-card-soft">
            <div class="text-xs text-muted" style="font-weight:700;">Monthly Revenue</div>
            <div class="stat-big text-pine mt-1">৳${rev.toLocaleString()}</div>
          </div>
          <div class="surface-card-soft">
            <div class="text-xs text-muted" style="font-weight:700;">Monthly Operating Cost</div>
            <div class="stat-big text-clay mt-1">৳${cost.toLocaleString()}</div>
          </div>
          <div class="surface-card-soft" style="background:rgba(134,176,110,0.22);border-color:var(--sage);">
            <div class="text-xs text-pine" style="font-weight:800;">Net Monthly Contribution (25.3%)</div>
            <div class="stat-big text-pine mt-1">+৳${net.toLocaleString()}</div>
          </div>
        </div>
      </div>

      <!-- Bar Chart + Annual SDG Impact -->
      <div class="split-pane mt-4">
        <div class="surface-card">
          <h2 class="section-heading">Monthly P&amp;L Breakdown (${h} Hub${h>1?'s':''})</h2>
          <div class="mt-3">${window.AnkurApp.Visuals.economicsBarSVG(h)}</div>
          <div class="text-xs text-muted mt-2">
            OpEx includes: Weekly loyalty rebates (৳${(5080*h).toLocaleString()}), neighborhood operator + runner (৳${(18000*h).toLocaleString()}), roof lease &amp; consumables (৳${(7200*h).toLocaleString()}), delivery/buffer (৳${(4500*h).toLocaleString()}).
          </div>
        </div>

        <div class="surface-card-dark">
          <span class="eyebrow" style="color:var(--gold);">UN SDG 12.5 &amp; 11.6 Annual Impact</span>
          <h2 class="font-display mt-1" style="font-size:1.45rem;color:#FFFDF7;">Measurable Circular Impact (${h} Hub${h>1?'s':''})</h2>
          <div class="grid-2 mt-3" style="gap:10px;">
            <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:14px;">
              <div class="stat-big" style="color:#FFFDF7;">${12 * h}+ T</div>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.8);">Wet organics diverted / year</div>
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:14px;">
              <div class="stat-big text-gold">${(960 * h).toLocaleString()}</div>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.8);">Citrus bio-enzyme bottles / year</div>
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:14px;">
              <div class="stat-big" style="color:var(--sage);">${(3.8 * h).toFixed(1)} T</div>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.8);">Odor-free bio-soil returned</div>
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:14px;border-radius:14px;">
              <div class="stat-big" style="color:#FFFDF7;">0</div>
              <div class="text-xs mt-1" style="color:rgba(247,241,225,0.8);">Single-use polythene bags</div>
            </div>
          </div>
        </div>
      </div>

      ${this.pager("economics")}
    `;
  },

  /** PAGE 10: SLIDE 07 — RESEARCH, 3-MIN PITCH & APA 7 REFERENCES */
  research() {
    const chIdx = window.AnkurApp.STATE.pitchChapter;
    const chapters = [
      { time: "0:00–0:08", title: "Clip 1: Dhaka Waste & Rooftop Gap", desc: "6,464 T/day waste (2020 World Bank baseline), ~82% wet organic kitchen scraps, and 34% apartment vs. 60% house gardening (Islam et al., 2019)." },
      { time: "0:08–0:16", title: "Clip 2: Clean Rooftop Loop", desc: "Raised terracotta Khamba pots + drip trays stop seepage, while 1:3:10 citrus bio-enzyme and cardboard/sawdust lock 55% aerobic moisture." },
      { time: "0:16–0:24", title: "Clip 3: ~৳4,200 Modular ESP32 Kit", desc: "ESP32 core, DS18B20 temp, capacitive moisture, BME280 weather, MQ-135 odor watchdog, HX711 scale, and ESP32-CAM built with local Dhaka parts." },
      { time: "0:24–0:40", title: "Clips 4–5: Research Data Retention & Pilot", desc: "Raw + calibrated 45–60 day telemetry & daylight A/B vision archive (zero PII, CSV/Parquet ready) + 100-flat hub paying back in <4 months." }
    ];
    const ch = chapters[chIdx];

    return `
      <span class="eyebrow">Slide 07 • Verifiable Literature &amp; Submission Proof</span>
      <h1 class="page-title">Field Evidence, 3-Min Pitch &amp; APA 7 Citations</h1>
      <p class="page-lead">
        Every operational parameter in AnkurBangla—moisture (50–60%), 1:3:10 bio-enzyme, CCA wood toxicity, and Dhaka's 34% apartment gap—is anchored in peer-reviewed research.
      </p>

      <!-- Interactive 3-Min YouTube Pitch Breakdown -->
      <div class="surface-card-dark mt-4">
        <div class="flex-between">
          <div>
            <span class="eyebrow" style="color:var(--gold);">3-Minute YouTube Pitch Walkthrough</span>
            <h2 class="font-display mt-1" style="font-size:1.35rem;color:#FFFDF7;">${ch.time} — ${ch.title}</h2>
          </div>
          <button type="button" class="btn btn-gold" onclick="window.AnkurApp.showToast('Link your unlisted YouTube pitch URL in pages.js before Dec 5!')">▶ Open Video Link</button>
        </div>
        <p class="text-sm mt-2" style="color:rgba(247,241,225,0.85);">${ch.desc}</p>
        <div class="grid-4 mt-3">
          ${chapters.map((c, idx) => `
            <button type="button" class="btn" style="min-height:42px;font-size:0.75rem;justify-content:flex-start;background:${idx===chIdx?'var(--gold)':'rgba(255,255,255,0.1)'};color:${idx===chIdx?'var(--ink)':'#FFFDF7'};" onclick="window.AnkurApp.setPitchChapter(${idx})">
              ${c.time} • ${c.title.split(" ")[0]}
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Structured APA 7th Edition Citations -->
      <div class="surface-card mt-4">
        <div class="flex-between">
          <h2 class="section-heading">APA 7th Edition References (9 Verified Sources)</h2>
          <span class="tag tag-pine">Open Source MIT License</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px;">
          ${window.AnkurApp.DATA.apaRefs.map((ref, i) => `
            <div class="surface-card-soft flex-between" style="align-items:flex-start;">
              <div style="flex:1;min-width:220px;">
                <span class="tag tag-gold" style="margin-bottom:4px;">${i+1}. ${ref.tag}</span>
                <div class="text-xs" style="line-height:1.55;">
                  ${ref.citation}
                  ${ref.doi ? ` <a href="${ref.doi}" target="_blank" rel="noopener noreferrer" style="color:var(--pine);font-weight:700;text-decoration:underline;">${ref.doi}</a>` : ""}
                </div>
              </div>
              <button type="button" class="chip-btn" onclick="window.AnkurApp.copyCitation(${i})">Copy</button>
            </div>
          `).join("")}
        </div>
      </div>

      ${this.pager("research")}
    `;
  }
};
