window.AnkurApp = window.AnkurApp || {};

(function (App) {
  let toastTimer = null;

  App.showToast = function (msg) {
    const el = document.getElementById("toast-banner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  };

  App.syncSidebarWallet = function () {
    const bal = App.STATE.walletBalance;
    const pct = Math.min(100, Math.round((bal / 200) * 100));
    document.querySelectorAll(".wallet-val").forEach(el => (el.textContent = bal));
    const bar = document.getElementById("sidebar-wallet-bar");
    if (bar) bar.style.width = `${pct}%`;
    App.renderCart();
  };

  /* Sidebar Toggle (Claude-style collapsible on desktop + drawer on mobile) */
  App.toggleSidebar = function () {
    const shell = document.getElementById("app-shell");
    const backdrop = document.getElementById("mobile-backdrop");
    if (window.innerWidth <= 960) {
      const open = shell.classList.toggle("mobile-sidebar-open");
      backdrop.classList.toggle("open", open);
    } else {
      shell.classList.toggle("sidebar-collapsed");
      setTimeout(() => {
        if (App.STATE.currentPage === "home") App.Tree.mount(false);
      }, 280);
    }
  };

  App.closeMobileSidebar = function () {
    const shell = document.getElementById("app-shell");
    const backdrop = document.getElementById("mobile-backdrop");
    if (shell) shell.classList.remove("mobile-sidebar-open");
    if (backdrop) backdrop.classList.remove("open");
  };

  /* Build Left Sidebar Navigation */
  App.buildSidebarNav = function () {
    const navWrap = document.getElementById("sidebar-nav-container");
    if (!navWrap) return;
    const groups = ["Workspace", "Pitch Deep-Dives"];
    navWrap.innerHTML = groups.map(g => {
      const items = App.DATA.pages.filter(p => p.group === g);
      return `
        <div class="sidebar-group-label">${g}</div>
        ${items.map(p => `
          <button type="button" class="sidebar-nav-item" data-page="${p.id}" onclick="window.AnkurApp.Router.go('${p.id}')">
            <span>${p.label}</span>
            <span class="nav-badge">${p.badge}</span>
          </button>
        `).join("")}
      `;
    }).join("");
  };

  /* Home Quick Prompt */
  App.submitHomePrompt = function () {
    const inp = document.getElementById("home-quick-prompt");
    if (inp && inp.value.trim()) {
      App.STATE.intake.text = inp.value.normalize("NFC").trim();
    }
    App.Router.go("intake");
    App.parseIntakeText();
  };

  /* Slide 01 & 02 Interactive Controls */
  App.setWasteSlice = function (slice) {
    App.STATE.wasteSlice = slice;
    App.Router.renderCurrent(false);
  };
  App.setBostaLayer = function (n) {
    App.STATE.bostaLayer = n;
    App.Router.renderCurrent(false);
  };
  App.setEnzymeCitrus = function (val) {
    App.STATE.enzymeCitrusKg = parseFloat(val) || 3;
    App.Router.renderCurrent(false);
  };
  App.setCompostMix = function (kind, val) {
    if (kind === "wet") App.STATE.compostWetKg = parseFloat(val) || 6;
    if (kind === "brown") App.STATE.compostBrownKg = parseFloat(val) || 2.5;
    App.Router.renderCurrent(false);
  };

  /* Screen 2: Intake Handlers */
  function renderKeepingFocus(elId, caretPos) {
    App.Router.renderCurrent(false);
    if (!elId) return;
    const el = document.getElementById(elId);
    if (!el) return;
    el.focus();
    if (typeof caretPos === "number" && typeof el.setSelectionRange === "function" && el.type !== "number") {
      try { el.setSelectionRange(caretPos, caretPos); } catch (_) {}
    }
  }

  App.updateIntakeField = function (field, val, el) {
    const I = App.STATE.intake;
    const activeId = el ? el.id : null;
    const caret = el && typeof el.selectionStart === "number" ? el.selectionStart : null;
    if (field === "kitchen" || field === "citrus" || field === "browns") {
      I[field] = Math.max(0, parseFloat(val) || 0);
      if (I.kitchen + I.citrus + I.browns > 0) I.conf = Math.max(I.conf, 0.92);
    } else if (field === "zone") {
      I.zone = val;
      const z = App.DATA.zones.find(item => item.name === val);
      if (z) { I.pinX = z.x; I.pinY = z.y; I.slot = z.nextWindow; }
    } else {
      I[field] = String(val).normalize("NFC");
    }
    renderKeepingFocus(activeId, caret);
  };

  App.selectZoneFromMap = function (name, x, y) {
    const I = App.STATE.intake;
    I.zone = name;
    I.pinX = x;
    I.pinY = y;
    const z = App.DATA.zones.find(item => item.name === name);
    if (z) I.slot = z.nextWindow;
    App.Router.renderCurrent(false);
    App.showToast(`Map pin snapped to ${name} ward cluster!`);
  };

  App.applyIntakePreset = function (idx) {
    const presets = [
      { text: "Malibagh e 3 kg shobji khosha ar 1 kg taja komolar khosha ache, kalke sokale niben?", zone: "Malibagh", slot: "Tomorrow 8:00 AM", kitchen: 3, citrus: 1, browns: 0, conf: 0.94, pinX: 155, pinY: 158 },
      { text: "Motijheel flat 4B te 2 kg kitchen waste, 1.5 kg cardboard ar shukna pata ache", zone: "Motijheel", slot: "Tomorrow 9:30 AM", kitchen: 2, citrus: 0, browns: 1.5, conf: 0.91, pinX: 140, pinY: 225 },
      { text: "Merul Badda - 2.5 kg fresh citrus peels & 4 kg raw mango wood scraps", zone: "Merul Badda", slot: "Today 5:00 PM", kitchen: 0, citrus: 2.5, browns: 4, conf: 0.96, pinX: 255, pinY: 92 },
      { text: "kalke kichu moyla ar bhanga kath nite parben?", zone: "Unknown Ward", slot: "Tomorrow (Unconfirmed)", kitchen: 0, citrus: 0, browns: 0, conf: 0.58, pinX: 180, pinY: 140 }
    ];
    Object.assign(App.STATE.intake, presets[idx]);
    App.Router.renderCurrent(false);
  };

  App.parseIntakeText = function () {
    const I = App.STATE.intake;
    const t = (I.text || "").normalize("NFC").toLowerCase();
    if (t.includes("kichu") || t.includes("bhanga kath")) {
      I.conf = 0.58;
      I.zone = "Unknown Ward";
    } else {
      I.conf = 0.93;
    }
    App.Router.renderCurrent(false);
    App.showToast("Parsed with Unicode NFC normalization!");
  };

  App.simulateVoice = function () {
    const eq = document.getElementById("voice-eq");
    const lbl = document.getElementById("voice-btn-label");
    if (eq) eq.classList.remove("hidden");
    if (lbl) lbl.textContent = "Listening...";
    setTimeout(() => {
      App.applyIntakePreset(0);
      App.showToast("Banglish voice note captured (simulated)!");
    }, 1200);
  };

  App.bookPickupFromIntake = function () {
    const I = App.STATE.intake;
    const total = Math.round(I.kitchen * 4 + I.citrus * 14 + I.browns * 3);
    if (total <= 0) {
      App.showToast("Please add at least one stream weight before booking.");
      return;
    }
    const randId = "AB-" + Math.floor(300000 + Math.random() * 690000);
    App.STATE.trackings[randId] = {
      id: randId,
      zone: I.zone,
      slot: I.slot,
      rider: "Md. Kamrul Hasan (NID Verified • #R-14)",
      bosta: "1× Leakproof Hybrid Jute Bosta",
      step: 1,
      kitchenKg: I.kitchen,
      citrusKg: I.citrus,
      brownsKg: I.browns,
      creditBdt: total,
      statusLabel: "Pickup Requested — Awaiting Ward Batch"
    };
    App.STATE.activeTrackingId = randId;
    App.STATE.walletBalance += total;
    App.syncSidebarWallet();
    App.showToast(`Booked! Tracking ${randId} created & +৳${total} credited.`);
    App.Router.go("track");
  };

  /* Tracker Handlers */
  App.lookupTracking = function () {
    const inp = document.getElementById("track-search-input");
    const id = (inp ? inp.value : "").trim().toUpperCase();
    if (App.STATE.trackings[id]) {
      App.STATE.activeTrackingId = id;
      App.Router.renderCurrent(false);
    } else {
      App.showToast(`Tracking ID "${id}" not found. Try AB-104829 or book one in Intake!`);
    }
  };
  App.selectTracking = function (id) {
    App.STATE.activeTrackingId = id;
    App.Router.renderCurrent(false);
  };
  App.advanceTrackingStep = function (id) {
    const t = App.STATE.trackings[id];
    if (!t) return;
    t.step = t.step >= 4 ? 1 : t.step + 1;
    const labels = [
      "",
      "Pickup Requested — Awaiting Ward Batch",
      "Ward Geo-Batched (8 flats on route)",
      "Rider En Route with Digital Scale",
      "Digitally Weighed & Wallet Credited!"
    ];
    t.statusLabel = labels[t.step];
    App.Router.renderCurrent(false);
  };

  /* Scanner & Thin-Wrapper Handlers */
  App.setActiveScan = function (key) {
    App.STATE.activeScan = key;
    App.STATE.customScanImg = "";
    App.Router.renderCurrent(false);
  };
  App.handleScannerPhoto = function (ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    App.STATE.customScanImg = URL.createObjectURL(f);
    App.Router.renderCurrent(false);
    App.showToast("Local photo loaded on scanner preview card.");
  };
  App.toggleThinWrapper = function () {
    App.STATE.thinWrapperApiDeleted = !App.STATE.thinWrapperApiDeleted;
    App.Router.renderCurrent(false);
  };

  /* Shop & Cart Handlers */
  App.setShopQuery = function (val) {
    App.STATE.shopQuery = val;
    App.Router.renderCurrent(false);
    const inp = document.getElementById("shop-search-input");
    if (inp) { inp.focus(); inp.setSelectionRange(val.length, val.length); }
  };
  App.setShopCategory = function (cat) {
    App.STATE.shopCategory = cat;
    App.Router.renderCurrent(false);
  };
  App.toggleShopAptSafe = function (checked) {
    App.STATE.shopAptSafeOnly = checked;
    App.Router.renderCurrent(false);
  };
  App.addToCart = function (pid) {
    App.STATE.cart[pid] = (App.STATE.cart[pid] || 0) + 1;
    App.renderCart();
    const p = App.DATA.products.find(item => item.id === pid);
    App.showToast(`Added "${p.name}" to cart.`);
  };
  App.updateCartQty = function (pid, delta) {
    App.STATE.cart[pid] = (App.STATE.cart[pid] || 0) + delta;
    if (App.STATE.cart[pid] <= 0) delete App.STATE.cart[pid];
    App.renderCart();
  };
  App.renderCart = function () {
    const entries = Object.entries(App.STATE.cart);
    const totalCount = entries.reduce((s, [, q]) => s + q, 0);
    const badge = document.getElementById("cart-badge");
    if (badge) badge.textContent = totalCount;

    const list = document.getElementById("cart-items-list");
    if (!list) return;
    if (!entries.length) {
      list.innerHTML = `<div class="surface-card-soft text-xs text-muted" style="text-align:center;padding:28px;">Your circular cart is empty. Visit the Loyalty Shop to redeem credits!</div>`;
      document.getElementById("cart-subtotal").textContent = "0";
      document.getElementById("cart-credit-used").textContent = "0";
      document.getElementById("cart-total").textContent = "0";
      return;
    }

    let sub = 0;
    list.innerHTML = entries.map(([pid, qty]) => {
      const p = App.DATA.products.find(x => x.id === pid);
      sub += p.price * qty;
      return `
        <div class="surface-card-soft flex-between" style="margin-bottom:8px;">
          <div style="min-width:0;">
            <div class="text-xs" style="font-weight:800;">${p.name}</div>
            <div class="text-xs text-pine" style="font-weight:700;">৳${p.price} × ${qty} = ৳${p.price * qty}</div>
          </div>
          <div class="flex-wrap-gap">
            <button type="button" class="icon-btn" style="min-width:34px;min-height:34px;padding:0;" onclick="window.AnkurApp.updateCartQty('${pid}', -1)">−</button>
            <span class="font-mono text-xs" style="font-weight:800;">${qty}</span>
            <button type="button" class="icon-btn" style="min-width:34px;min-height:34px;padding:0;" onclick="window.AnkurApp.updateCartQty('${pid}', 1)">+</button>
          </div>
        </div>
      `;
    }).join("");

    const used = App.STATE.redeemCredits ? Math.min(App.STATE.walletBalance, sub) : 0;
    document.getElementById("cart-subtotal").textContent = sub;
    document.getElementById("cart-credit-used").textContent = used;
    document.getElementById("cart-total").textContent = sub - used;
  };

  /* Rooftop, Economics & Research Handlers */
  App.setRooftopLayer = function (n) {
    App.STATE.rooftopLayer = n;
    App.Router.renderCurrent(false);
  };
  App.setRooftopField = function (field, val) {
    App.STATE[field] = val;
    App.Router.renderCurrent(false);
  };
  App.setEconomicsHubs = function (val) {
    App.STATE.economicsHubs = parseInt(val, 10) || 1;
    App.Router.renderCurrent(false);
  };
  App.setPitchChapter = function (idx) {
    App.STATE.pitchChapter = idx;
    App.Router.renderCurrent(false);
  };
  App.copyCitation = function (idx) {
    const r = App.DATA.apaRefs[idx];
    const txt = r.citation + (r.doi ? " " + r.doi : "");
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    App.showToast("APA 7 citation copied!");
  };

  /* Data, Tech Stack & Smart City Page Handlers */
  App.setActiveComponent = function (id) {
    App.STATE.activeComponentId = id;
    App.Router.renderCurrent(false);
    App.resolveComponentImage(id, url => {
      const im = document.getElementById("datastack-comp-img");
      if (im) im.src = url;
    }, () => {});
  };

  App.toggleAnonymizeExport = function (checked) {
    App.STATE.anonymizeExport = checked;
    App.Router.renderCurrent(false);
  };

  App.downloadSampleCSV = function () {
    const anon = App.STATE.anonymizeExport;
    const headers = ["timestamp","hub_id","batch_id","probe_id","calibration_date","feedstock_recipe","moisture_raw","moisture_pct","pot_temp_c","mq135_ratio","leaf_area_px","resident_ref"];
    const rows = App.DATA.telemetrySampleRows.map(r => [
      r.ts, r.hub, r.batch, r.probe, r.cal, `"${r.recipe}"`, r.mRaw, r.mPct, r.tempC, r.mqRatio, r.leafPx,
      anon ? '"REDACTED_ZERO_PII"' : `"${r.flatPii}"`
    ].join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = anon ? "ankurbangla_anonymized_telemetry_sample.csv" : "ankurbangla_internal_telemetry_sample.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    App.showToast(anon ? "Downloaded anonymized CSV (Zero PII)!" : "Downloaded sample telemetry CSV!");
  };

  /* Tabbed Side Photo Gallery (Dhaka Hubs 1-6 + Hardware Components 1-7) & Lightbox */
  App.setGalleryTab = function (tab) {
    App.STATE.galleryTab = tab;
    const hubsBtn = document.getElementById("gal-tab-hubs");
    const compBtn = document.getElementById("gal-tab-components");
    const helperTxt = document.getElementById("gal-upload-helper");
    const folderSub = document.getElementById("gal-folder-subtitle");
    if (hubsBtn && compBtn) {
      hubsBtn.className = tab === "hubs" ? "btn btn-primary" : "btn btn-ghost";
      compBtn.className = tab === "components" ? "btn btn-primary" : "btn btn-ghost";
      hubsBtn.style.minHeight = "40px"; hubsBtn.style.fontSize = "0.78rem";
      compBtn.style.minHeight = "40px"; compBtn.style.fontSize = "0.78rem";
    }
    if (helperTxt) {
      helperTxt.textContent = tab === "hubs"
        ? "Select local photos (1.jpg–6.jpg) to preview them in this gallery and on the Hero 2D Tree branches."
        : "Select local hardware photos (1.jpg–7.jpg) to preview them in this Component Gallery and on the Data & Tech Stack page.";
    }
    if (folderSub) {
      folderSub.textContent = tab === "hubs" ? "Folder: nurseries/1.jpg … 6.jpg" : "Folder: components/1.jpg … 7.jpg";
    }
    App.renderSideGallery();
  };

  App.renderSideGallery = function () {
    const grid = document.getElementById("side-gallery-grid");
    if (!grid) return;
    if (App.STATE.galleryTab === "components") {
      grid.innerHTML = App.DATA.hardwareComponents.map(c => `
        <button type="button" class="surface-card-soft" style="padding:0;overflow:hidden;cursor:pointer;text-align:left;" onclick="window.AnkurApp.openComponentLightbox(${c.id})">
          <div style="height:105px;background:var(--cream);position:relative;overflow:hidden;">
            <img id="gal-comp-img-${c.id}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;display:block;"/>
            <span class="tag tag-gold font-mono" style="position:absolute;top:6px;left:6px;background:var(--bark);color:#FFFDF7;">#${c.id} • ~৳${c.costBdt}</span>
          </div>
          <div style="padding:8px 10px;">
            <div class="text-xs text-pine" style="font-weight:800;">${c.name}</div>
            <div class="text-xs text-muted" style="font-size:0.68rem;">${c.role}</div>
          </div>
        </button>
      `).join("");

      App.DATA.hardwareComponents.forEach(c => {
        App.resolveComponentImage(c.id, url => {
          const im = document.getElementById(`gal-comp-img-${c.id}`);
          if (im) im.src = url;
        }, () => {});
      });
      return;
    }

    grid.innerHTML = App.DATA.clusters.map(c => `
      <button type="button" class="surface-card-soft" style="padding:0;overflow:hidden;cursor:pointer;text-align:left;" onclick="window.AnkurApp.openLightboxById(${c.id})">
        <div style="height:105px;background:var(--cream);position:relative;overflow:hidden;">
          <img id="gal-img-${c.id}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;display:block;"/>
          <span class="tag tag-pine font-mono" style="position:absolute;top:6px;left:6px;background:var(--pine);color:#FFFDF7;">#${c.id}</span>
        </div>
        <div style="padding:8px 10px;">
          <div class="text-xs text-pine" style="font-weight:800;">${c.zone}</div>
          <div class="text-xs text-muted" style="font-size:0.68rem;">${c.name}</div>
        </div>
      </button>
    `).join("");

    App.DATA.clusters.forEach(c => {
      App.resolveClusterImage(c.id, url => {
        const im = document.getElementById(`gal-img-${c.id}`);
        if (im) im.src = url;
      }, () => {});
    });
  };

  App.openComponentLightbox = function (id) {
    const c = App.DATA.hardwareComponents.find(x => x.id === id);
    if (!c) return;
    document.getElementById("lightbox-zone").textContent = `${c.protocol} • ~৳${c.costBdt}`;
    document.getElementById("lightbox-title").textContent = c.name;
    document.getElementById("lightbox-desc").textContent = `${c.desc} Guardrail: ${c.guardrail}`;
    document.getElementById("lightbox-stock").textContent = c.role;
    document.getElementById("lightbox-path").textContent = `components/${c.id}.jpg`;
    const im = document.getElementById("lightbox-img");
    im.src = App.STATE.resolvedComponentSrc[c.id] || `./components/${c.id}.svg`;
    document.getElementById("photo-lightbox").classList.add("open");
  };

  App.openGalleryDrawer = function (tab) {
    if (tab === "hubs" || tab === "components") App.setGalleryTab(tab);
    document.getElementById("gallery-drawer").classList.add("open");
  };
  App.closeGalleryDrawer = function () {
    document.getElementById("gallery-drawer").classList.remove("open");
  };
  App.openCartDrawer = function () {
    document.getElementById("cart-drawer").classList.add("open");
  };
  App.closeCartDrawer = function () {
    document.getElementById("cart-drawer").classList.remove("open");
  };
  App.openLightboxById = function (id) {
    const c = App.DATA.clusters.find(x => x.id === id);
    if (c) App.openLightbox(c);
  };
  App.openLightbox = function (cluster) {
    document.getElementById("lightbox-zone").textContent = `${cluster.zone} (${cluster.code})`;
    document.getElementById("lightbox-title").textContent = cluster.name;
    document.getElementById("lightbox-desc").textContent = cluster.desc;
    document.getElementById("lightbox-stock").textContent = cluster.stock;
    document.getElementById("lightbox-path").textContent = `nurseries/${cluster.id}.jpg`;
    const im = document.getElementById("lightbox-img");
    im.src = App.STATE.resolvedPhotoSrc[cluster.id] || `./nurseries/${cluster.id}.svg`;
    document.getElementById("photo-lightbox").classList.add("open");
  };
  App.closeLightbox = function () {
    document.getElementById("photo-lightbox").classList.remove("open");
  };

  /* Bootstrapping */
  window.addEventListener("DOMContentLoaded", () => {
    App.buildSidebarNav();
    App.syncSidebarWallet();
    App.renderSideGallery();
    App.Router.init();

    // Local Photo Preview Uploader (nurseries/1..6)
    const photoInput = document.getElementById("global-photo-input");
    if (photoInput) {
      photoInput.addEventListener("change", e => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        const isComp = App.STATE.galleryTab === "components";
        const maxSlots = isComp ? 7 : 6;
        let slot = 1;
        files.forEach(file => {
          const m = file.name.match(/^(\d+)/);
          let id = m ? parseInt(m[1], 10) : slot++;
          if (id < 1 || id > maxSlots) id = ((slot++ - 1) % maxSlots) + 1;
          const mapObj = isComp ? App.STATE.localComponentPhotoMap : App.STATE.localPhotoMap;
          if (mapObj[id]) URL.revokeObjectURL(mapObj[id]);
          mapObj[id] = URL.createObjectURL(file);
        });
        App.renderSideGallery();
        if (!isComp && App.STATE.currentPage === "home") App.Tree.replay();
        if (isComp && App.STATE.currentPage === "datastack") App.Router.renderCurrent(false);
        App.showToast(`Loaded ${files.length} local photo(s) into ${isComp ? "Hardware Component Gallery" : "Hub Gallery & Dhaka Tree"}!`);
        photoInput.value = "";
      });
    }

    // Cart Redemption & Checkout
    const redeemChk = document.getElementById("cart-redeem-toggle");
    if (redeemChk) {
      redeemChk.addEventListener("change", e => {
        App.STATE.redeemCredits = e.target.checked;
        App.renderCart();
      });
    }
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const sub = parseInt(document.getElementById("cart-subtotal").textContent, 10) || 0;
        if (sub <= 0) { App.showToast("Your cart is empty."); return; }
        const used = parseInt(document.getElementById("cart-credit-used").textContent, 10) || 0;
        const pay = (document.querySelector('input[name="pay-method"]:checked') || {}).value || "bKash";
        App.STATE.walletBalance = Math.max(0, App.STATE.walletBalance - used);
        App.STATE.cart = {};
        App.STATE.redeemCredits = false;
        if (redeemChk) redeemChk.checked = false;
        App.syncSidebarWallet();
        App.closeCartDrawer();
        App.Router.renderCurrent(false);
        App.showToast(`Simulated order placed via ${pay}! (৳${used} Wallet Credits redeemed)`);
      });
    }

    // Responsive tree resize & Escape close
    let resizeT = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => {
        if (App.STATE.currentPage === "home") App.Tree.mount(false);
      }, 150);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        App.closeGalleryDrawer();
        App.closeCartDrawer();
        App.closeLightbox();
        App.closeMobileSidebar();
      }
    });
  });
})(window.AnkurApp);
