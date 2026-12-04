window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.Visuals = {
  /** Slide 01: Interactive 6,460 T/day Dhaka MSW Donut Chart */
  wasteDonutSVG(activeSlice) {
    const wetActive = activeSlice === "wet";
    const C = 2 * Math.PI * 66; // ~414.69
    const wetLen = C * 0.82;
    const dryLen = C * 0.18;
    return `
      <svg viewBox="0 0 210 210" style="width:100%;max-width:220px;display:block;margin:0 auto;">
        <circle cx="105" cy="105" r="66" fill="none" stroke="#EFE7D4" stroke-width="24"/>
        <circle cx="105" cy="105" r="66" fill="none"
          stroke="#2F4F38" stroke-width="${wetActive ? 28 : 22}"
          stroke-dasharray="${wetLen} ${C}" stroke-dashoffset="0"
          transform="rotate(-90 105 105)" style="cursor:pointer;transition:stroke-width 200ms;"
          onclick="window.AnkurApp.setWasteSlice('wet')" />
        <circle cx="105" cy="105" r="66" fill="none"
          stroke="#ECC874" stroke-width="${!wetActive ? 28 : 22}"
          stroke-dasharray="${dryLen} ${C}" stroke-dashoffset="${-wetLen}"
          transform="rotate(-90 105 105)" style="cursor:pointer;transition:stroke-width 200ms;"
          onclick="window.AnkurApp.setWasteSlice('dry')" />
        <text x="105" y="99" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="26" font-weight="800" fill="${wetActive ? '#2F4F38' : '#87603E'}">${wetActive ? '82%' : '18%'}</text>
        <text x="105" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5E5041">${wetActive ? 'Wet Organic' : 'Dry Recyclables'}</text>
        <text x="105" y="136" text-anchor="middle" font-size="9.5" fill="#87603E">of 6,464 T/day</text>
      </svg>
    `;
  },

  /** Slide 01: Rooftop Gardening Gap Visual (60% vs 34%) */
  rooftopGapSVG() {
    return `
      <svg viewBox="0 0 360 155" style="width:100%;height:auto;display:block;">
        <text x="8" y="22" font-size="11.5" font-weight="700" fill="#261E16">Independent Houses (60.0%)</text>
        <rect x="8" y="30" width="340" height="24" rx="12" fill="#EFE7D4"/>
        <rect x="8" y="30" width="204" height="24" rx="12" fill="#2F4F38"/>
        <text x="220" y="46" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#2F4F38">60.0%</text>

        <text x="8" y="84" font-size="11.5" font-weight="700" fill="#261E16">Multi-Family Apartments (34.0%)</text>
        <rect x="8" y="92" width="340" height="24" rx="12" fill="#EFE7D4"/>
        <rect x="8" y="92" width="116" height="24" rx="12" fill="#87603E"/>
        <text x="132" y="108" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#87603E">34.0% (-26% gap)</text>

        <text x="8" y="142" font-size="10" fill="#5E5041">Source: Islam et al. (2019), 2,736 Dhaka residential buildings surveyed</text>
      </svg>
    `;
  },

  /** Slide 02: Interactive 3-Layer Hybrid Jute Bosta Cutaway */
  bostaCutawaySVG(activeLayer) {
    const l1 = activeLayer === 1, l2 = activeLayer === 2, l3 = activeLayer === 3;
    return `
      <svg viewBox="0 0 320 220" style="width:100%;max-width:320px;display:block;margin:0 auto;">
        <!-- Outer Woven Jute -->
        <rect x="38" y="22" width="244" height="176" rx="22" fill="${l1 ? '#ECC874' : '#E7D8B6'}" stroke="#54422E" stroke-width="${l1 ? 4 : 2}" stroke-dasharray="7 4" style="cursor:pointer;" onclick="window.AnkurApp.setBostaLayer(1)"/>
        <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#54422E">1. Washable Woven Jute Outer Shell</text>

        <!-- Cellulose / Beeswax Moisture Barrier -->
        <rect x="64" y="58" width="192" height="120" rx="16" fill="${l2 ? '#86B06E' : '#DCE8D2'}" stroke="#2F4F38" stroke-width="${l2 ? 4 : 2}" style="cursor:pointer;" onclick="window.AnkurApp.setBostaLayer(2)"/>
        <text x="160" y="84" text-anchor="middle" font-size="10.5" font-weight="800" fill="#24382A">2. Cellulose / Beeswax Liner</text>
        <text x="160" y="100" text-anchor="middle" font-size="9.5" fill="#2F4F38">(Sonali Bag Biopolymer Inspired)</text>

        <!-- Corrugated Cardboard Soak Pad -->
        <rect x="82" y="128" width="156" height="36" rx="8" fill="${l3 ? '#87603E' : '#B9926E'}" stroke="#54422E" stroke-width="${l3 ? 3.5 : 1.5}" style="cursor:pointer;" onclick="window.AnkurApp.setBostaLayer(3)"/>
        <text x="160" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFDF7">3. Cardboard Leachate Pad</text>

        <text x="160" y="213" text-anchor="middle" font-size="10" font-weight="700" fill="#5E5041">Click any layer to inspect • Holds 15–20 kg wet load drip-free</text>
      </svg>
    `;
  },

  /** Intake: Interactive Dhaka Ward Pin-Drop Geo-Cluster Map (BanglaBin-inspired) */
  dhakaWardMapSVG(selectedZone, pinX, pinY) {
    const zones = window.AnkurApp.DATA.zones;
    return `
      <svg id="dhaka-ward-map" viewBox="0 0 360 270" style="width:100%;height:auto;border-radius:16px;background:#EFE7D4;border:1px solid rgba(84,66,46,0.2);cursor:crosshair;display:block;">
        <!-- Subtle Dhaka street/river geometry -->
        <path d="M0 70 Q120 95 210 55 T360 80" fill="none" stroke="#86B06E" stroke-width="10" opacity="0.22"/>
        <path d="M90 0 L130 270 M220 0 L205 270 M0 165 L360 155" stroke="#FFFDF7" stroke-width="5" opacity="0.75"/>
        <path d="M40 245 Q175 262 325 235" fill="none" stroke="#6FA3B0" stroke-width="12" opacity="0.28"/>
        <text x="275" y="254" font-size="9" font-weight="700" fill="#5E5041">Hatirjheel / Canal Belt</text>

        <!-- Geo-Cluster Halos -->
        ${zones.map(z => {
          const active = z.name === selectedZone;
          return `
            <g style="cursor:pointer;" onclick="window.AnkurApp.selectZoneFromMap('${z.name}', ${z.x}, ${z.y})">
              <circle cx="${z.x}" cy="${z.y}" r="${active ? 34 : 26}" fill="${active ? 'rgba(47,79,56,0.22)' : 'rgba(134,176,110,0.2)'}" stroke="${active ? '#2F4F38' : '#86B06E'}" stroke-width="${active ? 2.5 : 1.5}" stroke-dasharray="${active ? '' : '4 3'}"/>
              <circle cx="${z.x}" cy="${z.y}" r="6" fill="${active ? '#2F4F38' : '#87603E'}"/>
              <rect x="${z.x - 44}" y="${z.y + 10}" width="88" height="20" rx="10" fill="#FFFDF7" stroke="rgba(84,66,46,0.2)"/>
              <text x="${z.x}" y="${z.y + 23}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2F4F38">${z.name} (${z.code})</text>
            </g>
          `;
        }).join("")}

        <!-- User Dropped Pin -->
        <g transform="translate(${pinX}, ${pinY})">
          <circle cx="0" cy="0" r="11" fill="rgba(236,200,116,0.55)"/>
          <path d="M0 -18 C-7 -18 -11 -12 -11 -6 C-11 2 0 12 0 12 C0 12 11 2 11 -6 C11 -12 7 -18 0 -18 Z" fill="#87603E" stroke="#FFFDF7" stroke-width="2"/>
          <circle cx="0" cy="-7" r="3.5" fill="#ECC874"/>
        </g>
      </svg>
    `;
  },

  /** Scanner Visual SVG */
  scannerSVG(key) {
    const map = {
      raw_wood: `<svg viewBox="0 0 220 130" style="width:200px;height:120px;"><rect x="18" y="30" width="184" height="28" rx="6" fill="#87603E"/><rect x="32" y="68" width="156" height="26" rx="6" fill="#54422E"/><path d="M34 44h150M48 81h120" stroke="#ECC874" stroke-width="2.5" stroke-dasharray="8 5" opacity="0.6"/><circle cx="182" cy="30" r="14" fill="#2F4F38"/><path d="M176 30l4 4 8-8" stroke="#FFFDF7" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
      mdf_wood: `<svg viewBox="0 0 220 130" style="width:200px;height:120px;"><rect x="30" y="24" width="160" height="82" rx="8" fill="#54422E"/><path d="M36 30l148 70M184 30L36 100" stroke="#B42318" stroke-width="7" stroke-linecap="round"/><text x="110" y="122" text-anchor="middle" font-size="10" font-weight="800" fill="#B42318">Cu / Cr / As Heavy-Metal Risk</text></svg>`,
      fresh_citrus: `<svg viewBox="0 0 220 130" style="width:200px;height:120px;"><circle cx="110" cy="64" r="44" fill="#ECC874" stroke="#87603E" stroke-width="5"/><circle cx="110" cy="64" r="33" fill="#FFFDF7" opacity="0.65"/><path d="M110 31v66M77 64h66M87 41l46 46M133 41L87 87" stroke="#87603E" stroke-width="2.5"/></svg>`,
      blurry: `<svg viewBox="0 0 220 130" style="width:200px;height:120px;"><rect x="30" y="20" width="160" height="90" rx="14" fill="#5E5041" opacity="0.22"/><text x="110" y="76" text-anchor="middle" font-family="Fraunces, serif" font-size="40" font-weight="800" fill="#54422E">?</text></svg>`
    };
    return map[key] || map.raw_wood;
  },

  /** Rooftop: 4-Layer Seepage-Proof Exploded Stack Diagram */
  rooftopStackSVG(activeLayer) {
    const layers = [
      { id: 4, y: 20,  h: 36, fill: "#87603E", text: "L4: Perforated Terracotta Khamba + HDPE Bin" },
      { id: 3, y: 66,  h: 30, fill: "#ECC874", text: "L3: Corrugated Cardboard & Sawdust Moisture Bed" },
      { id: 2, y: 106, h: 28, fill: "#2F4F38", text: "L2: Heavy-Duty Lipped Waterproof Catch Tray" },
      { id: 1, y: 144, h: 30, fill: "#54422E", text: "L1: Raised 6-inch Steel Frame (Zero Slab Contact)" }
    ];
    return `
      <svg viewBox="0 0 380 212" style="width:100%;height:auto;display:block;">
        ${layers.map(l => {
          const act = activeLayer === l.id;
          const txtFill = l.id === 3 ? "#261E16" : "#FFFDF7";
          return `
            <g style="cursor:pointer;" onclick="window.AnkurApp.setRooftopLayer(${l.id})">
              <rect x="${act ? 12 : 24}" y="${l.y}" width="${act ? 356 : 332}" height="${l.h}" rx="10" fill="${l.fill}" opacity="${act ? 1 : 0.78}" stroke="${act ? '#261E16' : 'none'}" stroke-width="2.5"/>
              <text x="190" y="${l.y + l.h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${txtFill}">${l.text}</text>
            </g>
          `;
        }).join("")}
        <!-- Concrete Slab -->
        <rect x="8" y="186" width="364" height="16" rx="4" fill="#D5CCB8"/>
        <text x="190" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5E5041">Dhaka Apartment Concrete Roof Slab — 100% Dry &amp; Protected</text>
      </svg>
    `;
  },

  /** Economics: Interactive Revenue vs Cost SVG Bar Chart */
  economicsBarSVG(hubs) {
    const items = [
      { label: "Trash Sub",   val: 18000 * hubs, color: "#2F4F38" },
      { label: "Bio-Compost", val: 14400 * hubs, color: "#86B06E" },
      { label: "Citrus Spray",val: 10400 * hubs, color: "#ECC874" },
      { label: "Starter Kits",val: 3750  * hubs, color: "#87603E" },
      { label: "OpEx Cost",   val: 34780 * hubs, color: "#54422E" },
      { label: "Net Profit",  val: 11770 * hubs, color: "#24382A" }
    ];
    const maxV = Math.max(...items.map(i => i.val));
    return `
      <svg viewBox="0 0 460 190" style="width:100%;height:auto;display:block;">
        ${items.map((it, idx) => {
          const x = 18 + idx * 72;
          const barH = Math.max(14, Math.round((it.val / maxV) * 120));
          const y = 148 - barH;
          const kVal = (it.val / 1000).toFixed(1) + "k";
          return `
            <g>
              <rect x="${x}" y="${y}" width="50" height="${barH}" rx="8" fill="${it.color}"/>
              <text x="${x + 25}" y="${y - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#261E16">৳${kVal}</text>
              <text x="${x + 25}" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5E5041">${it.label}</text>
            </g>
          `;
        }).join("")}
        <line x1="10" y1="150" x2="450" y2="150" stroke="rgba(84,66,46,0.25)" stroke-width="1.5"/>
      </svg>
    `;
  },

  /** Product Card Thumbnail SVG */
  productThumbSVG(cat) {
    if (cat === "spray") {
      return `<svg viewBox="0 0 120 76" style="width:100%;height:76px;border-radius:12px;background:#F7EFE0;"><rect x="46" y="24" width="28" height="42" rx="8" fill="#ECC874" stroke="#87603E" stroke-width="2.5"/><rect x="52" y="14" width="16" height="10" rx="3" fill="#2F4F38"/><path d="M68 18h14" stroke="#2F4F38" stroke-width="3" stroke-linecap="round"/><circle cx="88" cy="18" r="2.5" fill="#86B06E"/><circle cx="94" cy="14" r="2" fill="#86B06E"/></svg>`;
    }
    if (cat === "kits") {
      return `<svg viewBox="0 0 120 76" style="width:100%;height:76px;border-radius:12px;background:#EAF2E5;"><path d="M40 40h40l-6 26H46z" fill="#87603E"/><rect x="36" y="34" width="48" height="7" rx="3" fill="#54422E"/><path d="M60 34V16" stroke="#2F4F38" stroke-width="3"/><path d="M60 25C48 24 44 16 46 11c8 0 13 6 14 14z" fill="#86B06E"/><path d="M60 22c12-1 16-9 14-14-8 0-13 6-14 14z" fill="#2F4F38"/></svg>`;
    }
    return `<svg viewBox="0 0 120 76" style="width:100%;height:76px;border-radius:12px;background:#EFE7D4;"><rect x="34" y="18" width="52" height="46" rx="10" fill="#54422E"/><rect x="40" y="24" width="40" height="34" rx="6" fill="#2F4F38"/><circle cx="60" cy="41" r="10" fill="#86B06E"/><path d="M60 47V35" stroke="#FFFDF7" stroke-width="2.5"/></svg>`;
  }
,

  /** Data Stack: 45-Day Moisture Band (50-60%) & Thermophilic Temperature Curve SVG */
  telemetryCurveSVG() {
    return `
      <svg viewBox="0 0 460 190" style="width:100%;height:auto;display:block;">
        <!-- Optimal 50-60% Moisture Band -->
        <rect x="44" y="64" width="396" height="34" fill="rgba(134,176,110,0.22)"/>
        <text x="436" y="77" text-anchor="end" font-size="9" font-weight="800" fill="#2F4F38">Target Aerobic Band (50–60%)</text>

        <!-- Axes -->
        <line x1="44" y1="24" x2="44" y2="152" stroke="rgba(84,66,46,0.3)" stroke-width="1.5"/>
        <line x1="44" y1="152" x2="440" y2="152" stroke="rgba(84,66,46,0.3)" stroke-width="1.5"/>

        <!-- Y Labels -->
        <text x="38" y="34" text-anchor="end" font-size="9" fill="#5E5041">75%</text>
        <text x="38" y="84" text-anchor="end" font-size="9" font-weight="700" fill="#2F4F38">55%</text>
        <text x="38" y="148" text-anchor="end" font-size="9" fill="#5E5041">30%</text>

        <!-- Moisture Curve (spike on Day 18 -> sawdust alert -> returns to 55%) -->
        <polyline fill="none" stroke="#2F4F38" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
          points="56,84 120,76 184,46 216,80 284,82 356,86 426,90"/>

        <!-- Core Temp Curve (Thermophilic peak ~50C then cures to 29C) -->
        <polyline fill="none" stroke="#87603E" stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round"
          points="56,120 120,88 184,60 216,66 284,84 356,114 426,134"/>

        <!-- Alert Callout Dot on Day 18 -->
        <circle cx="184" cy="46" r="5.5" fill="#B42318" stroke="#FFFDF7" stroke-width="2"/>
        <rect x="192" y="24" width="146" height="22" rx="6" fill="#FEF3F2" stroke="rgba(180,35,24,0.3)"/>
        <text x="265" y="38" text-anchor="middle" font-size="9" font-weight="800" fill="#B42318">Alert: 66.4% → Sawdust Added</text>

        <!-- X Labels -->
        <text x="56" y="168" text-anchor="middle" font-size="9.5" fill="#5E5041">Day 1</text>
        <text x="184" y="168" text-anchor="middle" font-size="9.5" fill="#5E5041">Day 18</text>
        <text x="284" y="168" text-anchor="middle" font-size="9.5" fill="#5E5041">Day 30</text>
        <text x="426" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2F4F38">Day 45 (Cured)</text>

        <!-- Legend -->
        <line x1="54" y1="184" x2="72" y2="184" stroke="#2F4F38" stroke-width="3"/>
        <text x="78" y="187" font-size="9.5" font-weight="700" fill="#261E16">Moisture (%)</text>
        <line x1="168" y1="184" x2="186" y2="184" stroke="#87603E" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="192" y="187" font-size="9.5" font-weight="700" fill="#87603E">Core Temp (°C)</text>
      </svg>
    `;
  }

};
