(function () {
  "use strict";

  var DATA = window.PORTFOLIO || { projects: [], experience: [], skills: [] };
  var TABS = ["portfolio", "experience", "skills", "about"];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var img = function (name) { return "assets/img/" + name + ".jpg"; };
  var icon = function (id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '"><use href="#i-' + id + '"/></svg>'; };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var byId = function (id) {
    for (var i = 0; i < DATA.projects.length; i++) if (DATA.projects[i].id === id) return DATA.projects[i];
    return null;
  };
  var imageCount = function (p) { return (p.screens ? p.screens.length : 0) + (p.figma ? 1 : 0); };

  function phones(list, alts) {
    return list.map(function (name, i) {
      return '<figure class="card__phone"><img src="' + img(name) + '" alt="' + esc(alts[i] || "") + '" loading="lazy" /></figure>';
    }).join("");
  }

  /* ---------------- Project cards ---------------- */

  var CODE_SNIPPET =
    '<span class="c">// FastBrief — server-driven form</span>\n' +
    '{\n' +
    '  <span class="k">"type"</span>: <span class="s">"form"</span>,\n' +
    '  <span class="k">"fields"</span>: [\n' +
    '    { <span class="k">"type"</span>: <span class="s">"text"</span>,\n' +
    '      <span class="k">"key"</span>: <span class="s">"title"</span> },\n' +
    '    { <span class="k">"type"</span>: <span class="s">"select"</span>,\n' +
    '      <span class="k">"key"</span>: <span class="s">"budget"</span> },\n' +
    '    { <span class="k">"type"</span>: <span class="s">"upload"</span>,\n' +
    '      <span class="k">"max"</span>: <span class="n">5</span> }\n' +
    '  ]\n' +
    '}';

  function projectCard(p, i) {
    // Card shows 3 phones; the middle one is the hero. cardScreens overrides the order.
    var shots = p.cardScreens || (p.screens || []).slice(0, 3);
    var tall = i % 3 === 1;
    var alts = shots.map(function (_, k) { return p.title + " screen " + (k + 1); });
    return (
      '<button class="card" type="button" data-open-project="' + p.id + '" style="--tint:' + p.tint + '">' +
        '<div class="card__media' + (tall ? " card__media--tall" : "") + '">' +
          phones(shots, alts) +
          '<div class="card__badges">' +
            '<span class="pill">' + esc(p.category) + "</span>" +
            (imageCount(p) ? '<span class="card__count">' + icon("images") + imageCount(p) + "</span>" : "") +
          "</div>" +
        "</div>" +
        '<div class="card__body">' +
          '<div class="card__meta">' + esc(p.period || "Internal app") + "</div>" +
          '<div class="card__title">' + esc(p.title) + "</div>" +
          '<div class="card__sub">' + esc(p.subtitle) + "</div>" +
          '<div class="card__role">' + icon("briefcase") + "<span>" + esc(p.role) + (p.period ? " · " + esc(p.company) : "") + "</span></div>" +
        "</div>" +
      "</button>"
    );
  }

  var gridCards = [];
  function buildCards() {
    gridCards = [];
    DATA.projects.forEach(function (p, i) {
      gridCards.push(projectCard(p, i));
    });
  }

  // Row-major masonry: deal cards into N columns so the first row reads left → right.
  var currentCols = 0;
  function layoutGrid(force) {
    var grid = $("#project-grid");
    if (!grid) return;
    var w = grid.clientWidth;
    var cols = w >= 720 ? 3 : w >= 440 ? 2 : 1;
    if (cols === currentCols && !force) return;
    currentCols = cols;
    var buckets = [];
    for (var c = 0; c < cols; c++) buckets.push([]);
    gridCards.forEach(function (html, i) { buckets[i % cols].push(html); });
    grid.innerHTML = buckets.map(function (b) { return '<div class="masonry__col">' + b.join("") + "</div>"; }).join("");
  }

  /* ---------------- Side projects ---------------- */

  function sideMedia(s) {
    var m = s.media || {};
    var inner = "";
    if (m.type === "phones") {
      inner = phones(m.screens, m.screens.map(function (_, k) { return s.title + " screen " + (k + 1); }));
    } else if (m.type === "web") {
      inner = '<div class="sp__window"><div class="sp__bar"><i></i><i></i><i></i><span>' + esc(m.host) + "</span></div>" +
        '<img src="' + img(m.shot) + '" alt="' + esc(s.title) + ' home page" loading="lazy" /></div>';
    } else if (m.type === "code") {
      inner = '<div class="sp__window sp__window--code"><div class="m-code__head"><span>' + esc(m.file) + "</span><span>Dart</span></div>" +
        '<pre class="code">' + m.code + "</pre></div>";
    }
    return '<div class="sp__media sp__media--' + m.type + '" style="--tint:' + s.tint + '">' + inner +
      '<span class="pill sp__pill">' + esc(s.label) + "</span></div>";
  }

  function renderSideProjects() {
    var el = $("#sp-grid");
    var list = DATA.sideProjects || [];
    if (!el) return;
    if (!list.length) { $("#side-projects").hidden = true; return; }
    el.innerHTML = list.map(function (s) {
      var links = (s.links || []).map(function (l) {
        return '<a class="btn btn--line btn--sm" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + icon(l.icon || "external") + esc(l.label) + "</a>";
      }).join("");
      return '<article class="sp" id="side-' + s.id + '">' + sideMedia(s) +
        '<div class="sp__body">' +
          '<div class="sp__head"><img class="sp__icon" src="' + img(s.icon) + '" alt="" width="40" height="40" loading="lazy" />' +
            '<div><h3 class="sp__title">' + esc(s.title) + '</h3><p class="sp__sub">' + esc(s.subtitle) + "</p></div></div>" +
          '<p class="sp__summary">' + esc(s.summary) + "</p>" +
          '<ul class="sp__list">' + s.highlights.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>" +
          '<div class="m-tags sp__tags">' + (s.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
          (links ? '<div class="sp__links">' + links + "</div>" : "") +
        "</div></article>";
    }).join("");
  }

  // App icon when we have one, otherwise a swatch in the app's main colour.
  function appIcon(p, cls) {
    if (p.icon) return '<img class="' + cls + ' is-icon" src="' + img(p.icon) + '" alt="" width="34" height="34" />';
    return '<span class="' + cls + '"></span>';
  }

  /* ---------------- Experience ---------------- */

  function xpThumb(x) {
    if (x.photo) return '<img src="' + img(x.photo) + '" alt="" loading="lazy" />';
    var p = byId(x.projects && x.projects[0]);
    if (p && p.screens) return '<img src="' + img(p.screens[0]) + '" alt="" loading="lazy" style="object-position:top" />';
    return esc(x.initials || "");
  }

  function renderSide() {
    var el = $("#side-experience");
    if (!el) return;
    el.innerHTML = DATA.experience.map(function (x, i) {
      return (
        '<button class="xp-item" type="button" data-goto="experience" data-xp="' + i + '">' +
          '<span class="xp-item__thumb">' + xpThumb(x) + "</span>" +
          '<span class="xp-item__body">' +
            '<span class="xp-item__role" style="display:block">' + esc(x.role) + "</span>" +
            '<span class="xp-item__co" style="display:block">' + esc(x.company) + "</span>" +
            '<span class="xp-item__period" style="display:block">' + esc(x.period) + "</span>" +
          "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderTimeline() {
    var el = $("#timeline");
    if (!el) return;
    el.innerHTML = DATA.experience.map(function (x, i) {
      var media;
      if (x.photo) {
        media = '<div class="tl__photo"><img src="' + img(x.photo) + '" alt="Team at ' + esc(x.company) + '" loading="lazy" /></div>';
      } else {
        var p = byId(x.projects && x.projects[0]);
        var shots = p && p.screens ? p.screens.slice(0, 3) : [];
        media = '<div class="tl__photo tl__photo--screens">' + phones(shots, shots.map(function () { return ""; })) + "</div>";
      }
      var chips = (x.projects || []).map(function (id) {
        var p = byId(id);
        if (!p) return "";
        return '<button class="proj-chip" type="button" data-open-project="' + p.id + '" style="--tint:' + p.tint + '">' +
          appIcon(p, "proj-chip__dot") + esc(p.title) + icon("arrow") + "</button>";
      }).join("");
      return (
        '<li class="tl" id="xp-' + i + '">' +
          media +
          "<div>" +
            '<span class="tl__period">' + esc(x.period) + "</span>" +
            '<h3 class="tl__role">' + esc(x.role) + "</h3>" +
            '<p class="tl__co">' + esc(x.company) + "</p>" +
            (x.note ? '<p class="tl__note">' + esc(x.note) + "</p>" : "") +
            "<ul>" + x.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
            (chips ? '<div class="tl__projects">' + chips + "</div>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  /* ---------------- Skills ---------------- */

  function renderSkills() {
    var el = $("#skill-grid");
    if (!el) return;
    el.innerHTML = DATA.skills.map(function (s) {
      return (
        '<div class="skill">' +
          '<span class="skill__icon">' + icon(s.icon) + "</span>" +
          "<h3>" + esc(s.title) + "</h3>" +
          '<div class="skill__chips">' + s.items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        "</div>"
      );
    }).join("");
  }

  /* ---------------- Tabs & routing ---------------- */

  var activeTab = "portfolio";

  function activate(tab, opts) {
    if (TABS.indexOf(tab) === -1) tab = "portfolio";
    opts = opts || {};
    var changed = tab !== activeTab;
    activeTab = tab;
    TABS.forEach(function (t) {
      var panel = document.getElementById(t);
      var btn = document.getElementById("tab-" + t);
      var on = t === tab;
      if (panel) {
        panel.hidden = !on;
        if (on && changed) {
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      }
      if (btn) {
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.tabIndex = on ? 0 : -1;
      }
    });
    if (tab === "portfolio") layoutGrid(true);
    if (opts.scroll) scrollToTabs(opts.force);
  }

  // Bring the tab bar to the top: always when `force`, otherwise only if we're already below it.
  function scrollToTabs(force) {
    // The tab bar is sticky, so measure from the end of the hero (its natural position) instead.
    var hero = $(".hero");
    if (!hero) return;
    var top = hero.getBoundingClientRect().bottom + window.pageYOffset - 2;
    if (force || window.pageYOffset > top) window.scrollTo({ top: top, behavior: "smooth" });
  }

  function go(tab, force) {
    if (history.replaceState) history.replaceState(null, "", "#" + tab);
    activate(tab, { scroll: true, force: !!force });
  }

  function parseHash() {
    var h = (location.hash || "").replace(/^#/, "");
    var m = h.match(/^work\/([\w-]+)$/);
    if (m && byId(m[1])) return { tab: "portfolio", project: m[1] };
    if (TABS.indexOf(h) !== -1) return { tab: h };
    return { tab: "portfolio" };
  }

  /* ---------------- Project modal ---------------- */

  var modal = $("#project-modal");
  var modalContent = $("#modal-content");
  var openId = null;
  var lastFocus = null;

  function modalHTML(p) {
    var idx = DATA.projects.indexOf(p);
    var labels = p.screenLabels || [];
    var shots = (p.screens || []).map(function (name, i) {
      return '<figure class="m-shot"><div class="card__phone"><img src="' + img(name) + '" alt="' + esc(p.title + " — " + (labels[i] || "screen " + (i + 1))) + '" /></div>' +
        (labels[i] ? "<figcaption>" + esc(labels[i]) + "</figcaption>" : "") + "</figure>";
    }).join("");
    var board = p.figma
      ? '<a class="m-board" href="' + img(p.figma) + '" target="_blank" rel="noopener" title="Open full size"><img src="' + img(p.figma) + '" alt="' + esc(p.title) + ' Figma design board" /><span class="pill">' + icon("external", "ic--xs") + " Figma design</span></a>"
      : "";

    var facts = [
      ["Role", p.role],
      ["Company", p.company],
      ["Client", p.client],
      ["Period", p.period],
      ["Category", p.category]
    ].filter(function (f) { return f[1]; }).map(function (f) {
      return "<div><span>" + f[0] + "</span><b>" + esc(f[1]) + "</b></div>";
    }).join("");

    var stores = "";
    if (p.stores) {
      stores = '<div class="m-stores">' +
        (p.stores.ios ? '<a href="' + esc(p.stores.ios) + '" target="_blank" rel="noopener"><img src="assets/img/badge-appstore.svg" alt="Download on the App Store" /></a>' : "") +
        (p.stores.android ? '<a href="' + esc(p.stores.android) + '" target="_blank" rel="noopener"><img src="assets/img/badge-googleplay.svg" alt="Get it on Google Play" /></a>' : "") +
        "</div>";
    }
    var links = (p.links || []).map(function (l) {
      return '<a class="btn btn--line" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + icon("external") + esc(l.label) + "</a>";
    }).join("");

    var code = p.code
      ? "<h3>Server-Driven UI · FastBrief</h3>" +
        '<div class="m-code"><div class="m-code__head"><span>brief.json</span><span>simplified example</span></div><pre class="code">' + CODE_SNIPPET + "</pre></div>" +
        '<div class="m-flow"><span>Server JSON</span>' + icon("right") + "<span>Schema parser</span>" + icon("right") + "<span>Widget registry</span>" + icon("right") + "<span>Native Flutter UI</span></div>"
      : "";

    return (
      '<div class="m-top" style="--tint:' + p.tint + '">' +
        '<div class="m-top__title">' + appIcon(p, "m-top__dot") + '<div><h2 id="modal-title">' + esc(p.title) + "</h2><p>" + esc(p.subtitle) + (p.period ? " · " + esc(p.period) : "") + "</p></div></div>" +
        '<div class="m-top__actions">' +
          '<button class="icon-btn" type="button" data-modal-step="-1" aria-label="Previous project"' + (idx <= 0 ? " disabled" : "") + ">" + icon("left") + "</button>" +
          '<button class="icon-btn" type="button" data-modal-step="1" aria-label="Next project"' + (idx >= DATA.projects.length - 1 ? " disabled" : "") + ">" + icon("right") + "</button>" +
          '<button class="icon-btn" type="button" data-modal-close aria-label="Close">' + icon("x") + "</button>" +
        "</div>" +
      "</div>" +
      ((shots || board)
        ? '<div class="m-gallery-wrap">' +
            '<div class="m-gallery' + (p.dark ? " is-dark" : "") + '" style="--tint:' + p.tint + '">' + shots + board + "</div>" +
            '<button class="m-gal-btn m-gal-btn--prev" type="button" data-gallery-step="-1" aria-label="Scroll screenshots left">' + icon("left") + "</button>" +
            '<button class="m-gal-btn m-gal-btn--next" type="button" data-gallery-step="1" aria-label="Scroll screenshots right">' + icon("right") + "</button>" +
          "</div>"
        : "") +
      '<div class="m-body">' +
        "<div>" +
          '<p class="m-summary">' + esc(p.summary) + "</p>" +
          "<h3>What I did</h3>" +
          "<ul>" + p.highlights.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>" +
          code +
        "</div>" +
        '<aside class="m-aside">' +
          '<div class="m-facts">' + facts + "</div>" +
          '<div class="m-tags">' + (p.tags || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
          stores + (links ? '<div class="cta" style="margin-top:0">' + links + "</div>" : "") +
        "</aside>" +
      "</div>"
    );
  }

  function openProject(id, fromHash) {
    var p = byId(id);
    if (!p || !modal) return;
    if (!modal.open) lastFocus = document.activeElement;
    openId = id;
    modalContent.innerHTML = modalHTML(p);
    modalContent.scrollTop = 0;
    if (!modal.open) {
      if (typeof modal.showModal === "function") modal.showModal();
      else modal.setAttribute("open", "");
      document.documentElement.style.overflow = "hidden";
    }
    updateGalleryButtons();
    var gal = $(".m-gallery", modal);
    if (gal) gal.addEventListener("scroll", updateGalleryButtons, { passive: true });
    var closeBtn = $("[data-modal-close]", modal);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    if (!fromHash && history.replaceState) history.replaceState(null, "", "#work/" + id);
  }

  // Hide the gallery arrows when there is nothing more to scroll in that direction.
  function updateGalleryButtons() {
    var gal = $(".m-gallery", modal);
    if (!gal) return;
    var max = gal.scrollWidth - gal.clientWidth - 2;
    var prev = $(".m-gal-btn--prev", modal), next = $(".m-gal-btn--next", modal);
    if (prev) prev.hidden = gal.scrollLeft <= 2;
    if (next) next.hidden = gal.scrollLeft >= max;
  }

  function closeProject() {
    if (!modal) return;
    if (modal.open && typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  }

  function stepProject(dir) {
    var idx = DATA.projects.indexOf(byId(openId));
    var next = DATA.projects[idx + dir];
    if (next) openProject(next.id);
  }

  if (modal) {
    modal.addEventListener("close", function () {
      openId = null;
      document.documentElement.style.overflow = "";
      if (history.replaceState) history.replaceState(null, "", "#" + activeTab);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeProject();
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); stepProject(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); stepProject(-1); }
    });
  }

  /* ---------------- Global events ---------------- */

  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    if (!t) return;

    var openBtn = t.closest("[data-open-project]");
    if (openBtn) { e.preventDefault(); openProject(openBtn.getAttribute("data-open-project")); return; }

    var galBtn = t.closest("[data-gallery-step]");
    if (galBtn) {
      var gal = $(".m-gallery", modal);
      if (gal) gal.scrollBy({ left: parseInt(galBtn.getAttribute("data-gallery-step"), 10) * gal.clientWidth * 0.8, behavior: "smooth" });
      return;
    }

    var stepBtn = t.closest("[data-modal-step]");
    if (stepBtn) { stepProject(parseInt(stepBtn.getAttribute("data-modal-step"), 10)); return; }

    if (t.closest("[data-modal-close]")) { closeProject(); return; }

    var tabBtn = t.closest("[data-tab]");
    if (tabBtn) { go(tabBtn.getAttribute("data-tab")); return; }

    var gotoBtn = t.closest("[data-goto]");
    if (gotoBtn) {
      go(gotoBtn.getAttribute("data-goto"), true);
      var xp = gotoBtn.getAttribute("data-xp");
      if (xp !== null) {
        setTimeout(function () {
          var item = document.getElementById("xp-" + xp);
          if (item) window.scrollTo({ top: item.getBoundingClientRect().top + window.pageYOffset - 70, behavior: "smooth" });
        }, 60);
      }
      return;
    }

    var certBtn = t.closest("[data-lightbox]");
    if (certBtn) {
      var lb = $("#lightbox"), stage = $("#lightbox-stage"), src = $(".cert__img", certBtn);
      if (lb && stage && src && typeof lb.showModal === "function") {
        stage.innerHTML = "";
        stage.appendChild(src.cloneNode(true));
        lb.showModal();
      }
      return;
    }
    if (t.closest("[data-lightbox-close]") || t.id === "lightbox") { var l = $("#lightbox"); if (l && l.open) l.close(); return; }

    if (t.closest("[data-dismiss-announce]")) { $("#announce").classList.add("is-hidden"); return; }
  });

  // Arrow-key navigation inside the tab list
  var tablist = $(".tabs");
  if (tablist) {
    tablist.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var i = TABS.indexOf(activeTab) + (e.key === "ArrowRight" ? 1 : -1);
      i = (i + TABS.length) % TABS.length;
      go(TABS[i]);
      var b = document.getElementById("tab-" + TABS[i]);
      if (b) b.focus();
    });
  }

  window.addEventListener("hashchange", function () {
    var r = parseHash();
    activate(r.tab);
    if (r.project) openProject(r.project, true);
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { layoutGrid(false); }, 120);
  });

  /* ---------------- Init ---------------- */

  buildCards();
  renderSide();
  renderSideProjects();
  renderTimeline();
  renderSkills();
  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  var start = parseHash();
  activeTab = null;
  activate(start.tab);
  if (start.project) openProject(start.project, true);
})();
