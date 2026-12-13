/* OCI-Start Static Guides Progressive Enhancement: theme, drawer, filters, copy, TOC scrollspy */
(function () {
  "use strict";

  /* ---------- Theme toggle ---------- */
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var themeBtn = document.getElementById("themeBtn");
  var lightThemeMeta = document.getElementById("themeColorLight");
  var darkThemeMeta = document.getElementById("themeColorDark");

  function renderedScheme() {
    var c = schemeMeta ? schemeMeta.content : "light dark";
    if (c === "light" || c === "dark") return c;
    return systemDark.matches ? "dark" : "light";
  }

  function syncTheme() {
    var isDark = renderedScheme() === "dark";
    var c = schemeMeta ? schemeMeta.content : "light dark";
    var pinned = c === "light" || c === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    if (lightThemeMeta) lightThemeMeta.content = pinned ? (c === "dark" ? "#191b19" : "#f8f8f5") : "#f8f8f5";
    if (darkThemeMeta) darkThemeMeta.content = pinned ? (c === "dark" ? "#191b19" : "#f8f8f5") : "#191b19";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var target = renderedScheme() === "dark" ? "light" : "dark";
      var system = systemDark.matches ? "dark" : "light";
      var next = target === system ? null : target;
      try {
        if (next) localStorage.setItem("color-scheme", next);
        else localStorage.removeItem("color-scheme");
      } catch (_) {}
      if (schemeMeta) schemeMeta.content = next || "light dark";
      syncTheme();
    });
  }
  if (systemDark.addEventListener) systemDark.addEventListener("change", syncTheme);
  syncTheme();

  /* ---------- Persist chosen language when switching static EN/ZH page ---------- */
  var langLink = document.getElementById("langSwitchLink");
  if (langLink) {
    langLink.addEventListener("click", function () {
      var targetLang = langLink.dataset.targetLang;
      if (targetLang === "zh" || targetLang === "en") {
        try { localStorage.setItem("oci_site_lang", targetLang); } catch (_) {}
      }
    });
  }

  /* ---------- Mobile navigation drawer ---------- */
  var navDrawer = document.getElementById("navDrawer");
  var drawerOpenBtn = document.getElementById("drawerOpenBtn");
  var drawerCloseBtn = document.getElementById("drawerCloseBtn");
  if (navDrawer && drawerOpenBtn && drawerCloseBtn && typeof navDrawer.showModal === "function") {
    drawerOpenBtn.addEventListener("click", function () {
      navDrawer.showModal();
      drawerOpenBtn.setAttribute("aria-expanded", "true");
    });
    drawerCloseBtn.addEventListener("click", function () { navDrawer.close(); });
    navDrawer.addEventListener("close", function () { drawerOpenBtn.setAttribute("aria-expanded", "false"); });
    navDrawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) navDrawer.close();
    });
  }

  /* Keep the selected guide visible without moving the article. */
  var sidebar = document.querySelector(".reader-sidebar");
  var activeGuide = sidebar && sidebar.querySelector('[aria-current="page"]');
  if (activeGuide && activeGuide.offsetTop + activeGuide.offsetHeight > sidebar.clientHeight) {
    sidebar.scrollTop = activeGuide.offsetTop - sidebar.clientHeight / 2;
  }

  /* ---------- Stage filter on Guides index ---------- */
  var stageFilters = document.getElementById("stageFilters");
  var guidesGrid = document.getElementById("guidesGrid");
  var guidesCount = document.getElementById("guidesCount");
  if (stageFilters && guidesGrid) {
    var countTpl = (guidesCount && guidesCount.dataset.tpl) || "{n} / {total}";
    stageFilters.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-stage]");
      if (!btn) return;
      var stage = btn.dataset.stage || "all";
      stageFilters.querySelectorAll("button[data-stage]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      var cards = Array.from(guidesGrid.querySelectorAll(".guide-card"));
      var visible = 0;
      cards.forEach(function (card) {
        var show = stage === "all" || card.dataset.stage === stage;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (guidesCount) {
        guidesCount.textContent = countTpl.replace("{n}", String(visible)).replace("{total}", String(cards.length));
      }
    });
  }

  /* Home region volume planner */
  document.querySelectorAll(".volume-planner").forEach(function (planner) {
    var fields = planner.querySelector(".volume-fields");
    var inputs = fields.querySelectorAll("input");
    var rows = planner.querySelectorAll("tbody tr");

    function calculate() {
      var valid = true;
      inputs.forEach(function (input) {
        // Keep the sum of up to four boot volumes and one existing total exact.
        var ok = input.validity.valid && /^\d+$/.test(input.value) && Number.isSafeInteger(input.valueAsNumber * 5);
        input.setAttribute("aria-invalid", String(!ok));
        if (!ok) valid = false;
      });
      fields.querySelector('[role="alert"]').hidden = valid;
      rows.forEach(function (row) {
        var total = Number(row.dataset.count) * inputs[0].valueAsNumber + inputs[1].valueAsNumber;
        var over = valid && total > 200;
        row.classList.toggle("is-over", over);
        row.cells[1].textContent = valid ? total + " GB" : "—";
        row.cells[2].textContent = !valid ? "—" : !over ? (200 - total) + " GB"
          : planner.lang === "en" ? (total - 200) + " GB over" : "超出 " + (total - 200) + " GB";
      });
    }

    fields.addEventListener("input", calculate);
    calculate();
    planner.querySelector("caption span").hidden = true;
    fields.hidden = false;
  });

  /* ---------- Code copy buttons ---------- */
  document.addEventListener("click", function (event) {
    var copyBtn = event.target.closest("button[data-copy-target]");
    if (!copyBtn) return;
    var target = document.getElementById(copyBtn.dataset.copyTarget);
    if (!target) return;
    var text = target.innerText.trim();
    var idleText = copyBtn.dataset.labelCopy || "Copy";
    var okText = copyBtn.dataset.labelOk || "Copied";
    var failText = copyBtn.dataset.labelFail || "Failed";
    var done = function (ok) {
      copyBtn.textContent = ok ? okText : failText;
      setTimeout(function () { copyBtn.textContent = idleText; }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
      document.body.append(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (_) {}
      ta.remove();
      done(ok);
    }
  });

  /* ---------- Article TOC scrollspy ---------- */
  var tocNav = document.getElementById("articleToc");
  if (tocNav) {
    var links = Array.from(tocNav.querySelectorAll('a[href^="#"]'));
    if (links.length) {
      if (typeof CSS !== "undefined" && CSS.supports("scroll-target-group", "auto")) {
        var syncAria = function () {
          var current = tocNav.querySelector("a:target-current") || links[0];
          links.forEach(function (link) {
            if (link === current) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        };
        syncAria();
        document.addEventListener("scrollend", syncAria, { passive: true });
      } else if ("IntersectionObserver" in window) {
        var sections = links.map(function (l) { return document.getElementById(l.getAttribute("href").slice(1)); }).filter(Boolean);
        var mark = function (id) {
          links.forEach(function (l) {
            var active = l.getAttribute("href") === "#" + id;
            l.classList.toggle("target-current", active);
            if (active) l.setAttribute("aria-current", "true");
            else l.removeAttribute("aria-current");
          });
        };
        if (sections[0]) mark(sections[0].id);
        var spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) mark(entry.target.id);
          });
        }, { rootMargin: "-25% 0px -65% 0px" });
        sections.forEach(function (sec) { spy.observe(sec); });
      }
    }
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "color-scheme" && schemeMeta) {
      schemeMeta.content = e.newValue || "light dark";
      syncTheme();
    }
  });
})();
