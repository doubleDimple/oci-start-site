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
    var syncSection = function () {
      langLink.hash = document.getElementById(location.hash.slice(1)) ? location.hash : "";
    };
    syncSection();
    window.addEventListener("hashchange", syncSection);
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

  var sidebar = document.querySelector(".reader-sidebar");
  function revealCurrent(list) {
    var item = list.querySelector("[aria-current]");
    if (!item || !list.clientHeight) return;
    var top = item.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (top < 0 || top + item.offsetHeight > list.clientHeight) {
      list.scrollTop += top - list.clientHeight / 2;
    }
  }

  /* The index remains a full list of article links without JavaScript. */
  var stageFilters = document.getElementById("stageFilters");
  if (stageFilters) {
    var search = document.getElementById("guideSearch");
    var count = document.getElementById("guidesCount");
    var empty = document.querySelector(".guides-empty");
    var articles = Array.from(document.querySelectorAll(".guide-card"));
    var selectedStage = "all";
    var filterGuides = function () {
      var query = search.value.trim().toLowerCase();
      var visible = 0;
      articles.forEach(function (article) {
        var matches = selectedStage === "all" || article.dataset.stage === selectedStage;
        var searchable = article.textContent + " " + (article.dataset.terms || "");
        article.hidden = !matches || !searchable.toLowerCase().includes(query);
        if (!article.hidden) visible++;
      });
      count.textContent = count.dataset.tpl.replace("{n}", String(visible)).replace("{total}", String(articles.length));
      empty.hidden = visible > 0;
    };
    var applyFilter = function () {
      if (window.scrollY > document.getElementById("guidesGrid").offsetTop) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      filterGuides();
    };
    stageFilters.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-stage]");
      if (!button) return;
      selectedStage = button.dataset.stage;
      stageFilters.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      applyFilter();
    });
    search.addEventListener("input", applyFilter);
    stageFilters.closest(".guides-toolbar").hidden = false;
    filterGuides();
  }

  /* Close an open mobile menu without intercepting native anchor navigation. */
  var menus = document.querySelector(".mobile-reader-nav");
  if (menus) {
    menus.querySelectorAll("details").forEach(function (menu) {
      menu.addEventListener("toggle", function () {
        if (menu.open) revealCurrent(menu.querySelector(".mobile-menu"));
      });
    });
    document.addEventListener("click", function (event) {
      var open = menus.querySelector("details[open]");
      if (open && (!open.contains(event.target) || event.target.closest("a"))) open.open = false;
    });
    menus.addEventListener("keydown", function (event) {
      var open = menus.querySelector("details[open]");
      if (event.key === "Escape" && open) {
        open.open = false;
        open.querySelector("summary").focus();
      }
    });
  }

  /* Keep the console highlights in the enlarged view. The original links
     still work for modified clicks and when the browser lacks dialog support. */
  var viewer = document.querySelector(".guide-viewer");
  if (viewer && typeof viewer.showModal === "function") {
    var frame = viewer.querySelector(".zoom-image");
    var viewport = viewer.querySelector(".shot-dialog-body");
    document.querySelectorAll(".guide-shot > a").forEach(function (link) {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        var img = link.querySelector("img");
        viewer.querySelector("a").href = link.href;
        viewer.querySelector(".shot-dialog-caption").textContent = img.alt;
        frame.replaceChildren(...link.cloneNode(true).children);
        frame.querySelector("img").loading = "eager";
        viewer.showModal();
        viewport.scrollTo(0, 0);
        var mark = frame.querySelector("rect");
        if (mark) {
          var box = mark.getBoundingClientRect();
          var origin = viewport.getBoundingClientRect();
          viewport.scrollTo(box.left - origin.left + (box.width - origin.width) / 2,
            box.top - origin.top + (box.height - origin.height) / 2);
        }
      });
    });
    viewer.addEventListener("click", function (event) {
      if (event.target === viewer) viewer.close();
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

  /* The SSH example transfers 32 MiB. Mbps and MB/s use decimal units. */
  var transfer = document.querySelector(".transfer-time");
  if (transfer) {
    var elapsed = transfer.querySelector("input");
    var speed = transfer.querySelector("output");
    var showSpeed = function () {
      var seconds = elapsed.valueAsNumber;
      var rate = 32 * 1024 * 1024 / 1000000 / seconds;
      var valid = seconds > 0 && Number.isFinite(rate * 8);
      elapsed.setAttribute("aria-invalid", String(!valid));
      speed.value = valid ? (rate * 8).toFixed(2) + " Mbps · " + rate.toFixed(2) + " MB/s"
        : speed.dataset.invalid;
    };
    elapsed.addEventListener("input", showSpeed);
    showSpeed();
    transfer.hidden = false;
  }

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

  /* Both TOCs track the same heading. Scroll only the sidebar to reveal it. */
  var toc = document.querySelector(".reader-toc");
  if (toc) {
    var links = Array.from(toc.querySelectorAll('a[href^="#"]'));
    var mobileLinks = menus.querySelectorAll(".mobile-toc a");
    var sections = links.map(function (link) { return document.getElementById(link.hash.slice(1)); });
    var header = document.getElementById("nav");
    var layout = document.querySelector(".reader-layout");
    var current = -1;
    var pending = false;
    var updateToc = function () {
      pending = false;
      // Shorten the sticky columns as the footer comes into view.
      if (sidebar.clientHeight) {
        var available = Math.floor(layout.getBoundingClientRect().bottom) - header.offsetHeight - 24;
        var limit = available < window.innerHeight - header.offsetHeight - 48 ? Math.max(160, available) + "px" : "";
        if (sidebar.style.maxHeight !== limit) {
          sidebar.style.maxHeight = limit;
          toc.style.maxHeight = limit;
        }
      }
      var offset = header.offsetHeight + menus.offsetHeight + 44;
      var index = sections.length - 1;
      if (window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 2) {
        while (index > 0 && sections[index].getBoundingClientRect().top > offset) index--;
      }
      if (current === index) return;
      if (current !== -1) {
        links[current].removeAttribute("aria-current");
        mobileLinks[current].removeAttribute("aria-current");
      }
      current = index;
      var active = links[index];
      active.setAttribute("aria-current", "location");
      mobileLinks[index].setAttribute("aria-current", "location");
      revealCurrent(toc);
    };
    var scheduleToc = function () {
      if (!pending) window.requestAnimationFrame(updateToc);
      pending = true;
    };
    document.addEventListener("scroll", scheduleToc, { passive: true });
    window.addEventListener("resize", scheduleToc);
    window.addEventListener("load", scheduleToc);
    if ("ResizeObserver" in window) {
      var sizes = new ResizeObserver(function (entries) {
        entries.forEach(function (entry) { revealCurrent(entry.target); });
      });
      sizes.observe(sidebar);
      sizes.observe(toc);
    }
    revealCurrent(sidebar);
    updateToc();
  }

  window.addEventListener("storage", function (e) {
    if (e.key === "color-scheme" && schemeMeta) {
      schemeMeta.content = e.newValue || "light dark";
      syncTheme();
    }
  });
})();
