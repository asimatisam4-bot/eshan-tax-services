(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     Theme
     ---------------------------------------------------------------------- */
  const root = document.documentElement;
  const THEME_KEY = "eshan-tax-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document
      .querySelectorAll(".theme-toggle .knob")
      .forEach((k) => (k.innerHTML = icon(theme === "dark" ? "moon" : "sun")));
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest(".theme-toggle")) toggleTheme();
  });

  /* ----------------------------------------------------------------------
     Mobile nav
     ---------------------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".menu-btn");
    const links = document.querySelector(".nav-links");
    if (btn) {
      links.classList.toggle("open");
      btn.innerHTML = links.classList.contains("open") ? icon("close") : icon("menu");
    } else if (!e.target.closest(".nav-links") && links) {
      links.classList.remove("open");
      const menuBtn = document.querySelector(".menu-btn");
      if (menuBtn) menuBtn.innerHTML = icon("menu");
    }
  });

  /* ----------------------------------------------------------------------
     Render: services grids (a short preview on the dashboard, the full
     ledger on the /services page — both built from the same data)
     ---------------------------------------------------------------------- */
  function cardHTML(s) {
    return `
      <a class="service-card" href="#/service/${s.slug}" data-reveal>
        <div class="row-top">
          <div class="service-icon">${icon(s.icon)}</div>
          <span class="service-code mono">${s.code}</span>
        </div>
        <h3>${s.title}</h3>
        <p class="desc">${s.short}</p>
        <div class="service-foot">
          <span class="service-price mono">${s.price}</span>
          <span class="service-link">View details ${icon("arrowRight")}</span>
        </div>
      </a>`;
  }

  function renderGrids() {
    const preview = document.getElementById("servicesGridPreview");
    if (preview) preview.innerHTML = SERVICES.slice(0, 3).map(cardHTML).join("");

    const full = document.getElementById("servicesGridFull");
    if (full) full.innerHTML = SERVICES.map(cardHTML).join("");
  }

  /* ----------------------------------------------------------------------
     Render: service detail
     ---------------------------------------------------------------------- */
  function waMessage(service) {
    return `Assalam-o-Alaikum, I'd like to ask about "${service.title}" (${service.code}). Could you share the exact price and next steps?`;
  }

  function renderDetail(slug) {
    const s = getServiceBySlug(slug);
    const container = document.getElementById("detailView");
    if (!s) {
      container.innerHTML = `<div class="wrap" style="padding:120px 0;text-align:center;">
        <h2>Service not found</h2>
        <p style="color:var(--text-dim);margin-top:10px;">That reference code doesn't match anything on the ledger.</p>
        <a href="#/" class="btn btn-primary" style="margin-top:26px;display:inline-flex;">${icon("home")} Back to dashboard</a>
      </div>`;
      return;
    }

    const related = SERVICES.filter((r) => r.slug !== s.slug).slice(0, 4);

    container.innerHTML = `
      <div class="wrap">
        <nav class="breadcrumb">
          <a href="#/">${icon("home")} Dashboard</a>
          <span>/</span>
          <a href="#/services">Services</a>
          <span>/</span>
          <span>${s.title}</span>
        </nav>
      </div>

      <div class="detail-hero">
        <div class="wrap">
          <span class="code-badge">${icon("stamp")} Ref. ${s.code} — Service Ledger</span>
          <h1>${s.title}</h1>
          <p class="lede">${s.short}</p>
        </div>
      </div>

      <div class="wrap">
        <div class="detail-grid">
          <div>
            <div class="detail-block">
              <h2>Who this is for</h2>
              <p class="audience-note">${s.audience}</p>
            </div>

            <div class="detail-block">
              <h2>What's included <span class="tag">${s.included.length} items</span></h2>
              <ul class="check-list">
                ${s.included.map((i) => `<li>${icon("check")}${i}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-block">
              <h2>Documents to keep ready <span class="tag">bring these</span></h2>
              <ul class="check-list doc-list">
                ${s.documents.map((d) => `<li>${icon("file")}${d}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-block" style="margin-bottom:0;">
              <h2>How it works</h2>
              <ul class="check-list">
                <li>${icon("check")}Send your details on WhatsApp for a free, no-obligation quote.</li>
                <li>${icon("check")}Share the documents above — photos are fine, no office visit required.</li>
                <li>${icon("check")}We prepare and file on IRIS, and send you the acknowledgment receipt.</li>
              </ul>
            </div>
          </div>

          <aside class="detail-sidebar">
            <div class="price-card">
              <span class="label">Investment</span>
              <div class="amount mono">${s.price}</div>
              <p class="caveat">Every case is different — get an exact number on WhatsApp before you commit to anything.</p>
              <dl>
                <div class="row"><dt>Turnaround</dt><dd>${s.turnaround}</dd></div>
                <div class="row"><dt>Filed on</dt><dd>FBR IRIS</dd></div>
                <div class="row"><dt>Based in</dt><dd>Pakistan</dd></div>
              </dl>
              <a class="btn btn-primary btn-block" target="_blank" rel="noopener" href="${waLink(waMessage(s))}">
                ${icon("whatsapp")} Book on WhatsApp
              </a>
            </div>
            <p class="side-note">Prefer to talk first? <a target="_blank" rel="noopener" href="${waLink("Assalam-o-Alaikum, I have a question before booking a service.")}">Ask a free question →</a></p>

            <div class="related-box">
              <h5>Related services</h5>
              ${related
                .map(
                  (r) => `<a href="#/service/${r.slug}"><span>${r.title}</span><span class="rc mono">${r.code}</span></a>`
                )
                .join("")}
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  /* ----------------------------------------------------------------------
     Router — every nav item is a real route with its own view
     ---------------------------------------------------------------------- */
  const ROUTES = {
    "/": "dashboardView",
    "/services": "servicesView",
    "/about": "aboutView",
    "/how-it-works": "processView",
    "/contact": "contactView",
  };

  const TITLES = {
    "/": "Eshan Tax Services — FBR & IRIS Filing Across Pakistan",
    "/services": "Service Ledger — Eshan Tax Services",
    "/about": "About Waseem Abbas — Eshan Tax Services",
    "/how-it-works": "How it Works — Eshan Tax Services",
    "/contact": "Contact — Eshan Tax Services",
  };

  function allViewIds() {
    return new Set([...Object.values(ROUTES), "detailView"]);
  }

  function route() {
    const hash = (window.location.hash || "#/").replace(/^#/, "");
    const serviceMatch = hash.match(/^\/service\/([a-z0-9-]+)/);

    allViewIds().forEach((id) => {
      document.getElementById(id)?.classList.remove("active");
    });

    document.querySelectorAll("[data-route]").forEach((a) => a.classList.remove("active-link"));

    if (serviceMatch) {
      renderDetail(serviceMatch[1]);
      document.getElementById("detailView").classList.add("active");
      const s = getServiceBySlug(serviceMatch[1]);
      document.title = s ? `${s.title} — Eshan Tax Services` : "Service — Eshan Tax Services";
    } else {
      const path = ROUTES[hash] ? hash : "/";
      document.getElementById(ROUTES[path]).classList.add("active");
      document.title = TITLES[path];
      document.querySelector(`[data-route="${path}"]`)?.classList.add("active-link");
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    document.querySelector(".nav-links")?.classList.remove("open");
    const menuBtn = document.querySelector(".menu-btn");
    if (menuBtn) menuBtn.innerHTML = icon("menu");
    observeReveal();
  }

  window.addEventListener("hashchange", route);

  /* ----------------------------------------------------------------------
     Hero portrait — reveals after a beat: subtle zoom + name/title caption
     ---------------------------------------------------------------------- */
  function initPortraitReveal() {
    const card = document.getElementById("heroPortrait");
    if (!card || card.classList.contains("static")) return;
    setTimeout(() => card.classList.add("zoomed"), 4000);
  }

  /* ----------------------------------------------------------------------
     Scroll reveal
     ---------------------------------------------------------------------- */
  let observer;
  function observeReveal() {
    const els = document.querySelectorAll("[data-reveal]:not(.in-view)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
              setTimeout(() => entry.target.classList.add("in-view"), i * 60);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    els.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------------------
     Misc
     ---------------------------------------------------------------------- */
  function paintIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.getAttribute("data-icon"));
    });
  }

  function setYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  function setWaLinks() {
    document.querySelectorAll("[data-wa]").forEach((el) => {
      const msg = el.getAttribute("data-wa") || "Assalam-o-Alaikum, I'd like to know more about your tax filing services.";
      el.setAttribute("href", waLink(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* ----------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    paintIcons();
    renderGrids();
    setYear();
    setWaLinks();
    route();
    observeReveal();
    initPortraitReveal();
  });
})();
