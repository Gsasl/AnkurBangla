window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.Router = (function () {
  function getPageFromHash() {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "").trim();
    const valid = window.AnkurApp.DATA.pages.some(p => p.id === raw);
    return valid ? raw : "home";
  }

  function renderCurrent(animateTree = false) {
    const pageId = window.AnkurApp.STATE.currentPage;
    const meta = window.AnkurApp.DATA.pages.find(p => p.id === pageId) || window.AnkurApp.DATA.pages[0];
    const viewport = document.getElementById("page-viewport");
    const crumb = document.getElementById("topbar-crumb-text");
    if (crumb) crumb.textContent = meta.title;

    if (viewport && window.AnkurApp.Pages[pageId]) {
      viewport.innerHTML = window.AnkurApp.Pages[pageId]();
      viewport.style.animation = "none";
      void viewport.offsetWidth;
      viewport.style.animation = "";
    }

    document.querySelectorAll(".sidebar-nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.page === pageId);
    });

    if (pageId === "home") {
      requestAnimationFrame(() => window.AnkurApp.Tree.mount(animateTree));
    }
  }

  function go(pageId) {
    const valid = window.AnkurApp.DATA.pages.some(p => p.id === pageId);
    const target = valid ? pageId : "home";
    window.AnkurApp.STATE.currentPage = target;
    if (window.location.hash !== `#/${target}`) {
      window.location.hash = `#/${target}`;
    }
    window.AnkurApp.closeMobileSidebar();
    renderCurrent(target === "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    window.AnkurApp.STATE.currentPage = getPageFromHash();
    window.addEventListener("hashchange", () => {
      const next = getPageFromHash();
      if (next !== window.AnkurApp.STATE.currentPage) {
        window.AnkurApp.STATE.currentPage = next;
        renderCurrent(next === "home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    renderCurrent(true);
  }

  return { init, go, renderCurrent };
})();
