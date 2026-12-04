window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.Tree = (function () {
  let animId = null;
  let startTime = null;
  let completed = false;
  let geo = null;

  function evalQuad(p0, cp, p1, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * p0.x + 2 * mt * t * cp.x + t * t * p1.x,
      y: mt * mt * p0.y + 2 * mt * t * cp.y + t * t * p1.y
    };
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  }

  function buildGeometry(w, h) {
    const cx = w * 0.5;
    const baseY = h - 70;
    const isMobile = w < 620;
    const trunkTopY = h * (isMobile ? 0.60 : 0.58);

    // Wide, sprawling Dhaka banyan/krishnachura spread so 6 nodes never overlap
    const outerX = isMobile ? w * 0.40 : Math.min(w * 0.43, 420);
    const midX = outerX * 0.57;
    const innerX = isMobile ? w * 0.14 : Math.min(w * 0.17, 150);

    const endpoints = [
      { id: 1, x: cx - outerX, y: h * (isMobile ? 0.44 : 0.46) },
      { id: 2, x: cx - midX,   y: h * (isMobile ? 0.23 : 0.23) },
      { id: 3, x: cx - innerX, y: h * (isMobile ? 0.12 : 0.12) },
      { id: 4, x: cx + innerX, y: h * (isMobile ? 0.12 : 0.12) },
      { id: 5, x: cx + midX,   y: h * (isMobile ? 0.23 : 0.23) },
      { id: 6, x: cx + outerX, y: h * (isMobile ? 0.44 : 0.46) }
    ];

    const leftLimb = { x: cx - outerX * 0.52, y: h * 0.46 };
    const centerLimb = { x: cx, y: h * 0.35 };
    const rightLimb = { x: cx + outerX * 0.52, y: h * 0.46 };

    const branches = [
      { p0: { x: cx, y: baseY }, cp: { x: cx - 5, y: (baseY + trunkTopY) * 0.5 }, p1: { x: cx, y: trunkTopY }, w0: isMobile ? 22 : 32, w1: isMobile ? 13 : 19, t0: 0.0, t1: 0.32, color: "#54422E" },
      { p0: { x: cx - 4, y: trunkTopY + 8 }, cp: { x: cx - outerX * 0.26, y: trunkTopY - 8 }, p1: leftLimb,   w0: isMobile ? 12 : 17, w1: isMobile ? 7 : 10, t0: 0.28, t1: 0.62, color: "#54422E" },
      { p0: { x: cx, y: trunkTopY + 4 },     cp: { x: cx + 4, y: (trunkTopY + centerLimb.y) * 0.5 }, p1: centerLimb, w0: isMobile ? 11 : 15, w1: isMobile ? 7 : 9,  t0: 0.30, t1: 0.62, color: "#54422E" },
      { p0: { x: cx + 4, y: trunkTopY + 8 }, cp: { x: cx + outerX * 0.26, y: trunkTopY - 8 }, p1: rightLimb,  w0: isMobile ? 12 : 17, w1: isMobile ? 7 : 10, t0: 0.28, t1: 0.62, color: "#54422E" },
      { p0: leftLimb,   cp: { x: (leftLimb.x + endpoints[0].x) * 0.5, y: leftLimb.y - 18 },    p1: endpoints[0], w0: isMobile ? 7 : 10, w1: 3.5, t0: 0.58, t1: 0.96, color: "#87603E" },
      { p0: leftLimb,   cp: { x: leftLimb.x - 10, y: (leftLimb.y + endpoints[1].y) * 0.5 },    p1: endpoints[1], w0: isMobile ? 7 : 10, w1: 3.5, t0: 0.60, t1: 0.98, color: "#87603E" },
      { p0: centerLimb, cp: { x: (centerLimb.x + endpoints[2].x) * 0.5, y: centerLimb.y - 18 },p1: endpoints[2], w0: isMobile ? 7 : 9,  w1: 3.5, t0: 0.62, t1: 1.0,  color: "#87603E" },
      { p0: centerLimb, cp: { x: (centerLimb.x + endpoints[3].x) * 0.5, y: centerLimb.y - 18 },p1: endpoints[3], w0: isMobile ? 7 : 9,  w1: 3.5, t0: 0.62, t1: 1.0,  color: "#87603E" },
      { p0: rightLimb,  cp: { x: rightLimb.x + 10, y: (rightLimb.y + endpoints[4].y) * 0.5 },  p1: endpoints[4], w0: isMobile ? 7 : 10, w1: 3.5, t0: 0.60, t1: 0.98, color: "#87603E" },
      { p0: rightLimb,  cp: { x: (rightLimb.x + endpoints[5].x) * 0.5, y: rightLimb.y - 18 },  p1: endpoints[5], w0: isMobile ? 7 : 10, w1: 3.5, t0: 0.58, t1: 0.96, color: "#87603E" }
    ];

    const leaves = [];
    branches.slice(1).forEach((b, bIdx) => {
      [0.32, 0.62, 0.84].forEach((u, lIdx) => {
        const pt = evalQuad(b.p0, b.cp, b.p1, u);
        leaves.push({
          x: pt.x,
          y: pt.y,
          angle: ((bIdx + lIdx) % 2 === 0 ? -1 : 1) * (0.55 + lIdx * 0.22),
          size: isMobile ? 6 : 8.5,
          appearAt: b.t0 + (b.t1 - b.t0) * u,
          color: (bIdx + lIdx) % 2 === 0 ? "#86B06E" : "#2F4F38"
        });
      });
    });

    return { cx, baseY, branches, endpoints, leaves, isMobile };
  }

  function renderFrame(ctx, w, h, progress) {
    if (!geo) return;
    ctx.clearRect(0, 0, w, h);

    const sp = easeOutCubic(Math.min(1, progress / 0.2));
    ctx.save();
    ctx.globalAlpha = sp;
    ctx.fillStyle = "rgba(84, 66, 46, 0.14)";
    ctx.beginPath();
    ctx.ellipse(geo.cx, geo.baseY + 8, 92 * sp, 13 * sp, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    geo.branches.forEach((b) => {
      const prog = easeOutCubic((progress - b.t0) / (b.t1 - b.t0));
      if (prog <= 0) return;
      const steps = 22;
      const maxStep = Math.ceil(steps * prog);
      for (let i = 0; i < maxStep; i++) {
        const u0 = (i / steps) * prog;
        const u1 = Math.min(((i + 1) / steps) * prog, prog);
        const pt0 = evalQuad(b.p0, b.cp, b.p1, u0);
        const pt1 = evalQuad(b.p0, b.cp, b.p1, u1);
        ctx.beginPath();
        ctx.moveTo(pt0.x, pt0.y);
        ctx.lineTo(pt1.x, pt1.y);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.w0 + (b.w1 - b.w0) * ((u0 + u1) * 0.5);
        ctx.lineCap = "round";
        ctx.stroke();
      }
    });

    geo.leaves.forEach((leaf) => {
      if (progress < leaf.appearAt) return;
      const lp = easeOutCubic((progress - leaf.appearAt) / 0.14);
      const s = leaf.size * lp;
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.angle);
      ctx.fillStyle = leaf.color;
      ctx.globalAlpha = 0.9 * lp;
      ctx.beginPath();
      ctx.ellipse(s * 0.85, 0, s, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function buildNodes(layerEl) {
    layerEl.innerHTML = "";
    if (!geo) return;
    window.AnkurApp.DATA.clusters.forEach((cluster, idx) => {
      const ep = geo.endpoints[idx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tree-photo-node";
      btn.style.left = `${ep.x}px`;
      btn.style.top = `${ep.y}px`;
      btn.style.transitionDelay = `${idx * 95}ms`;
      btn.setAttribute("aria-label", `Inspect ${cluster.name}`);
      btn.innerHTML = `
        <div class="tree-node-ring">
          <img id="tree-node-img-${cluster.id}" alt="${cluster.name}" />
        </div>
        <span class="tree-node-pill">${cluster.id}. ${cluster.zone}</span>
      `;
      btn.addEventListener("click", () => window.AnkurApp.openLightbox(cluster));
      layerEl.appendChild(btn);

      window.AnkurApp.resolveClusterImage(
        cluster.id,
        (url) => {
          const im = document.getElementById(`tree-node-img-${cluster.id}`);
          if (im) im.src = url;
        },
        () => {}
      );
    });
  }

  function setStatus(text, done) {
    const badge = document.getElementById("tree-status-badge");
    if (!badge) return;
    badge.textContent = text;
    badge.className = done ? "tag tag-pine" : "tag tag-clay";
  }

  function revealNodes(layerEl) {
    layerEl.querySelectorAll(".tree-photo-node").forEach((n) => n.classList.add("revealed"));
    setStatus("Canopy bloomed • Click any branch photo", true);
  }

  function hideNodes(layerEl) {
    layerEl.querySelectorAll(".tree-photo-node").forEach((n) => {
      n.style.transitionDelay = "0ms";
      n.classList.remove("revealed");
    });
    requestAnimationFrame(() => {
      layerEl.querySelectorAll(".tree-photo-node").forEach((n, idx) => {
        n.style.transitionDelay = `${idx * 95}ms`;
      });
    });
    setStatus("Growing Dhaka canopy...", false);
  }

  function mount(animate = true) {
    const stage = document.getElementById("tree-stage");
    const canvas = document.getElementById("tree-canvas");
    const layer = document.getElementById("tree-nodes-layer");
    if (!stage || !canvas || !layer) return;

    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    geo = buildGeometry(rect.width, rect.height);
    buildNodes(layer);

    if (animId) cancelAnimationFrame(animId);

    if (!animate && completed) {
      renderFrame(ctx, rect.width, rect.height, 1);
      revealNodes(layer);
      return;
    }

    completed = false;
    startTime = null;
    hideNodes(layer);

    function tick(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min(1, (ts - startTime) / window.AnkurApp.DATA.growthDurationMs);
      renderFrame(ctx, rect.width, rect.height, progress);
      if (progress < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        completed = true;
        animId = null;
        // STRICT SEQUENCING: Fade in photos ONLY after tree animation finishes 100%
        revealNodes(layer);
      }
    }
    animId = requestAnimationFrame(tick);
  }

  function replay() {
    mount(true);
  }

  return { mount, replay };
})();
