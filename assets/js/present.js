/* ------------------------------------------------------------------
   Presentation mode — builds the slides from assets/js/data.js,
   so the deck stays in sync with the website.
------------------------------------------------------------------- */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO;
  var W = 1600, H = 900;

  // Slide order: career story from the first job to the current one.
  var PROJECT_ORDER = ["gb-wallet", "santapay", "go-krungsri", "oho-chat", "fastwork", "fastwork-marketplace"];
  var INTERNAL = ["c-site", "logo-liv"];

  var EMAIL = "suphon.dev@gmail.com";
  var LINKEDIN = "https://th.linkedin.com/in/suphon-saejia-8847b8245";
  var GITHUB = "https://github.com/SuphonSaejia";
  var SITE = "https://suphonsaejia.github.io/";

  /* ---------------- Helpers ---------------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var img = function (name) { return "assets/img/" + name + ".jpg"; };
  var icon = function (id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var byId = function (id) {
    return DATA.projects.filter(function (p) { return p.id === id; })[0];
  };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  function appIcon(p, size) {
    var st = ' style="--sz:' + size + 'px' + (p.icon ? "" : ";background:" + p.tint) + '"';
    if (p.icon) return '<img class="app-ic" src="' + img(p.icon) + '" alt=""' + st + " />";
    return '<span class="app-ic app-ic--dot"' + st + ">" + esc(p.title.charAt(0)) + "</span>";
  }
  function phone(name, alt) {
    return '<figure class="ph"><img src="' + img(name) + '" alt="' + esc(alt) + '" decoding="async" /></figure>';
  }
  function tags(list) {
    return '<div class="pj__tags">' + (list || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>";
  }
  function slide(kind, title, inner, opts) {
    opts = opts || {};
    return {
      title: title,
      html:
        '<section class="slide s-' + kind + (opts.dark ? " is-dark" : "") + '"' +
        (opts.style ? ' style="' + opts.style + '"' : "") +
        ' aria-roledescription="slide" aria-label="' + esc(title) + '">' +
        inner +
        (opts.foot === false ? "" : '<footer class="s-foot"><span>Suphon Saejia · Mobile Developer (Flutter)</span><span class="s-num"></span></footer>') +
        "</section>"
    };
  }

  /* ---------------- Slides ---------------- */
  function cover() {
    var apps = DATA.projects.map(function (p) { return appIcon(p, 56); }).join("");
    return slide("cover", "Suphon Saejia — Mobile Developer (Flutter)",
      '<div class="cover__text">' +
        '<p class="eyebrow">Mobile Developer Portfolio</p>' +
        '<h1 class="cover__name">Suphon<br />Saejia</h1>' +
        '<p class="cover__role">Mobile Developer <span>(Flutter)</span></p>' +
        '<p class="cover__lead">Software Engineer with 6+ years building scalable mobile apps and hybrid native integration (iOS/Android) — across consumer, Fintech and enterprise products.</p>' +
        '<div class="cover__apps" aria-label="Apps I have built">' + apps + "</div>" +
        '<div class="contact">' +
          '<a href="mailto:' + EMAIL + '">' + icon("mail") + EMAIL + "</a>" +
          '<a href="' + LINKEDIN + '" target="_blank" rel="noopener">' + icon("linkedin") + "LinkedIn</a>" +
          '<a href="' + SITE + '">' + icon("globe") + "suphonsaejia.github.io</a>" +
        "</div>" +
      "</div>" +
      '<div class="cover__photo"><img src="assets/img/portrait.jpg" alt="Suphon Saejia" /></div>',
      { foot: false });
  }

  function glance() {
    var stats = [["6+", "Years"], ["8", "Apps built"], ["4", "Companies"], ["4 mo", "Full app build"]];
    var cards = [
      ["code", "Flutter &amp; native", "Flutter (Dart) with Swift and Kotlin; Flutter modules embedded in native apps through Method Channels."],
      ["layers", "Architecture", "Clean Architecture, Server-Driven UI and modular packages with Dependency Injection."],
      ["rocket", "Delivery &amp; quality", "CI/CD with GitLab CI and Fastlane, unit testing, and performance work with Crashlytics."]
    ];
    return slide("glance", "About me",
      '<div class="glance">' +
        '<div class="glance__intro">' +
          '<p class="eyebrow">About me</p>' +
          '<h2 class="title">Hello, I’m Suphon 👋</h2>' +
          '<p class="lead">Software Engineer with <b>6+ years</b> building scalable mobile apps and <b>hybrid native integration</b> (iOS/Android). I work with <b>Clean Architecture</b>, mobile performance optimization and automated <b>CI/CD</b>.</p>' +
        "</div>" +
        '<dl class="glance__stats">' + stats.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</dl>" +
      "</div>" +
      '<div class="glance__cards">' + cards.map(function (c) {
        return '<div class="gcard"><span class="chip-ic">' + icon(c[0]) + "</span><h3>" + c[1] + "</h3><p>" + c[2] + "</p></div>";
      }).join("") + "</div>");
  }

  function journey() {
    var xs = DATA.experience.slice().reverse();
    return slide("journey", "Career journey",
      '<p class="eyebrow">Career journey</p>' +
      '<h2 class="title">6+ years · 4 companies</h2>' +
      '<ol class="journey">' + xs.map(function (x, i) {
        var apps = (x.projects || []).map(byId).filter(Boolean).map(function (p) {
          return '<span class="jchip">' + appIcon(p, 28) + esc(p.title) + "</span>";
        }).join("");
        return '<li class="jstep' + (i === xs.length - 1 ? " is-now" : "") + '">' +
          '<span class="jstep__period">' + esc(x.period) + "</span>" +
          '<span class="jstep__dot"></span>' +
          '<div class="jcard">' +
            '<img class="jcard__photo" src="' + img(x.photo) + '" alt="" />' +
            '<div class="jcard__body"><strong>' + esc(x.role) + "</strong><span>" + esc(x.company) + "</span>" +
            '<div class="jcard__apps">' + apps + "</div></div>" +
          "</div></li>";
      }).join("") + "</ol>");
  }

  function projectSlide(p) {
    var shots = p.cardScreens || (p.screens || []).slice(0, 3);
    var role = esc(p.role) + (p.period ? " · " + esc(p.period) : "") + (p.client ? " · Client: " + esc(p.client) : "");
    var dense = (p.highlights || []).length > 4;
    return slide("project", p.title,
      '<div class="pj__text">' +
        '<div class="pj__top">' + appIcon(p, 64) +
          '<div><p class="eyebrow">' + esc(p.company) + '</p><p class="pj__role">' + role + "</p></div></div>" +
        '<h2 class="title">' + esc(p.title) + "</h2>" +
        '<p class="lead">' + esc(p.subtitle) + "</p>" +
        '<ul class="pj__list' + (dense ? " is-dense" : "") + '">' +
          (p.highlights || []).map(function (h) { return "<li>" + h + "</li>"; }).join("") +
        "</ul>" +
        tags(p.tags) +
      "</div>" +
      '<div class="pj__media' + (p.dark ? " pj__media--dark" : "") + '">' +
        '<span class="pj__cat">' + esc(p.category) + "</span>" +
        '<div class="pj__phones">' + shots.map(function (s, k) { return phone(s, p.title + " screen " + (k + 1)); }).join("") + "</div>" +
      "</div>",
      { style: "--tint:" + p.tint });
  }

  function internal() {
    return slide("internal", "Internal applications",
      '<p class="eyebrow">Internal applications</p>' +
      '<h2 class="title">Enterprise &amp; creative tools</h2>' +
      '<div class="internal">' + INTERNAL.map(byId).filter(Boolean).map(function (p) {
        return '<article class="icard">' +
          '<div class="icard__media" style="--tint:' + p.tint + '">' +
            (p.screens || []).slice(0, 3).map(function (s, k) { return phone(s, p.title + " screen " + (k + 1)); }).join("") +
          "</div>" +
          '<div class="icard__body">' +
            '<div class="icard__head">' + appIcon(p, 52) + "<div><h3>" + esc(p.title) + "</h3><p>" + esc(p.subtitle) + "</p></div></div>" +
            "<p>" + esc(p.summary) + "</p>" +
            tags(p.tags) +
          "</div></article>";
      }).join("") + "</div>");
  }

  function sideWork() {
    var list = DATA.sideProjects || [];
    if (!list.length) return null;
    return slide("side", "Side projects and open source",
      '<p class="eyebrow">Side projects &amp; open source</p>' +
      '<h2 class="title">Built on my own time</h2>' +
      '<div class="sides">' + list.map(function (s) {
        var m = s.media || {};
        var media = "";
        if (m.type === "phones") {
          media = m.screens.map(function (n, k) { return phone(n, s.title + " screen " + (k + 1)); }).join("");
        } else if (m.type === "web") {
          media = '<div class="swin"><div class="swin__bar"><i></i><i></i><i></i><span>' + esc(m.host) + "</span></div>" +
            '<img src="' + img(m.shot) + '" alt="' + esc(s.title) + ' home page" decoding="async" /></div>';
        } else if (m.type === "code") {
          media = '<div class="swin swin--code"><div class="swin__head"><span>' + esc(m.file) + "</span><span>Dart</span></div>" +
            '<pre class="code">' + m.code + "</pre></div>";
        }
        var link = (s.links || [])[0];
        return '<article class="scard" style="--tint:' + s.tint + ";--dot:" + (s.accent || s.tint) + '">' +
          '<div class="scard__media scard__media--' + m.type + '">' + media + '<span class="scard__pill">' + esc(s.label) + "</span></div>" +
          '<div class="scard__body">' +
            '<div class="scard__head">' + appIcon(s, 48) + "<div><h3>" + esc(s.title) + "</h3><p>" + esc(s.subtitle) + "</p></div></div>" +
            '<ul class="pj__list">' + s.highlights.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>" +
            (link ? '<a class="scard__link" href="' + esc(link.url) + '" target="_blank" rel="noopener">' + icon("external") + esc(link.url.replace(/^https?:\/\//, "")) + "</a>" : "") +
          "</div></article>";
      }).join("") + "</div>");
  }

  function skills() {
    return slide("skills", "Technical skills",
      '<p class="eyebrow">Skills</p>' +
      '<h2 class="title">Technical skills</h2>' +
      '<div class="skills">' + DATA.skills.map(function (s) {
        return '<div class="skill"><span class="chip-ic">' + icon(s.icon) + "</span><h3>" + esc(s.title) + "</h3>" +
          "<ul>" + s.items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
      }).join("") + "</div>");
  }

  function education() {
    return slide("edu", "Education and certifications",
      '<p class="eyebrow">Education &amp; certifications</p>' +
      '<h2 class="title">Always learning</h2>' +
      '<div class="edu">' +
        '<div class="edu__card"><img src="assets/img/graduation.jpg" alt="Graduation at KMITL" />' +
          '<div class="edu__body">' +
            "<strong>King Mongkut’s Institute of Technology Ladkrabang</strong>" +
            "<span>Bachelor’s Degree in Computer Engineering</span>" +
            '<span class="muted">Faculty of Industrial Education and Technology</span>' +
            '<span class="gpa"><b>3.41</b> GPA · Second Class Honors</span>' +
          "</div></div>" +
        '<div class="certs">' +
          '<div class="cert">' +
            '<div class="cert__img cert__img--ncsa">' +
              '<img src="assets/img/cert-ncsa.jpg" alt="NCSA Cybersecurity Professional Course certificate" />' +
              '<span class="ncsa-name">สุพล แซเจี่ย</span>' +
              '<span class="ncsa-date">3 ธันวาคม พ.ศ. 2568</span>' +
              '<img class="ncsa-qr" src="assets/img/cert-ncsa-qr.svg" alt="" />' +
              '<span class="ncsa-id">1075369971SS</span>' +
            "</div>" +
            '<p><span class="cert__year">2025</span><strong>Cybersecurity Professional Course (Advanced Level)</strong><span>National Cyber Security Agency (NCSA)</span></p>' +
          "</div>" +
          '<div class="cert">' +
            '<div class="cert__img cert__img--alison"><img src="assets/img/cert-alison.jpg" alt="Alison certificate — Introduction to Mobile App Development With Flutter" /></div>' +
            '<p><span class="cert__year">2023</span><strong>Introduction to Mobile App Development With Flutter</strong><span>Alison · CPD Certified</span></p>' +
          "</div>" +
        "</div>" +
      "</div>");
  }

  function thanks() {
    return slide("thanks", "Thank you",
      "<div>" +
        '<p class="eyebrow">Thank you</p>' +
        '<h2 class="thanks__title">Let’s work together</h2>' +
        '<p class="lead">Open to talk about mobile engineering roles.</p>' +
        '<div class="thanks__list">' +
          '<a href="mailto:' + EMAIL + '">' + icon("mail") + EMAIL + "<small>Email</small></a>" +
          '<a href="' + LINKEDIN + '" target="_blank" rel="noopener">' + icon("linkedin") + "in/suphon-saejia<small>LinkedIn</small></a>" +
          '<a href="' + GITHUB + '" target="_blank" rel="noopener">' + icon("github") + "github.com/SuphonSaejia<small>GitHub</small></a>" +
          '<a href="' + SITE + '">' + icon("globe") + "suphonsaejia.github.io<small>Website</small></a>" +
        "</div>" +
      "</div>" +
      '<div class="thanks__photo"><img src="assets/img/portrait.jpg" alt="Suphon Saejia" /></div>',
      { dark: true, foot: false });
  }

  function buildSlides() {
    var list = [cover(), glance(), journey()];
    PROJECT_ORDER.map(byId).filter(Boolean).forEach(function (p) { list.push(projectSlide(p)); });
    list.push(internal(), sideWork(), skills(), education(), thanks());
    return list.filter(Boolean);
  }

  /* ---------------- Deck controller ---------------- */
  var deck = $("#deck");
  var stage = $("#stage");
  var counter = $("#count");
  var progress = $("#progress");
  var prevBtn = $("#prev");
  var nextBtn = $("#next");
  var fsBtn = $("#fullscreen");
  var overview = $("#overview");
  var grid = $("#overview-grid");

  var list = buildSlides();
  stage.innerHTML = list.map(function (s) { return s.html; }).join("");
  var slides = $$(".slide", stage);
  var total = slides.length;
  slides.forEach(function (s, i) {
    var n = $(".s-num", s);
    if (n) n.textContent = pad(i + 1) + " / " + pad(total);
  });

  var idx = -1;

  function fit() {
    var s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.setProperty("--s", s);
    if (overview.classList.contains("is-open")) fitThumbs();
  }

  function go(n) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === idx) return;
    idx = n;
    slides.forEach(function (s, i) {
      var on = i === n;
      s.classList.toggle("is-active", on);
      s.classList.toggle("is-past", i < n);
      s.setAttribute("aria-hidden", on ? "false" : "true");
      s.inert = !on;
    });
    counter.textContent = (n + 1) + " / " + total;
    progress.style.transform = "scaleX(" + (n + 1) / total + ")";
    prevBtn.disabled = n === 0;
    nextBtn.disabled = n === total - 1;
    if (history.replaceState) history.replaceState(null, "", "#" + (n + 1));
  }
  function next() { go(idx + 1); }
  function prev() { go(idx - 1); }

  function fromHash() {
    var n = parseInt(location.hash.slice(1), 10);
    return isNaN(n) ? 0 : n - 1;
  }

  /* Fullscreen */
  var root = document.documentElement;
  var canFS = !!(root.requestFullscreen || root.webkitRequestFullscreen);
  function isFS() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFS() {
    if (!canFS) return;
    if (isFS()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  }
  function syncFS() {
    var on = isFS();
    fsBtn.innerHTML = icon(on ? "shrink" : "expand");
    fsBtn.setAttribute("aria-label", on ? "Exit full screen (F)" : "Full screen (F)");
    fsBtn.title = fsBtn.getAttribute("aria-label");
  }
  if (!canFS) fsBtn.hidden = true;
  document.addEventListener("fullscreenchange", syncFS);
  document.addEventListener("webkitfullscreenchange", syncFS);

  /* Overview grid */
  var thumbsBuilt = false;
  function buildThumbs() {
    grid.innerHTML = slides.map(function (s, i) {
      return '<button class="thumb" type="button" data-go="' + i + '" aria-label="Slide ' + (i + 1) + ": " + esc(list[i].title) + '">' +
        '<span class="thumb__frame"><span class="thumb__inner" inert></span></span>' +
        "<span>" + (i + 1) + " · " + esc(list[i].title) + "</span></button>";
    }).join("");
    $$(".thumb__inner", grid).forEach(function (box, i) {
      var c = slides[i].cloneNode(true);
      c.classList.add("is-active");
      c.classList.remove("is-past");
      c.removeAttribute("aria-hidden");
      c.inert = false;
      box.appendChild(c);
    });
    thumbsBuilt = true;
  }
  function fitThumbs() {
    var f = $(".thumb__frame", grid);
    if (f) grid.style.setProperty("--ts", f.getBoundingClientRect().width / W);
  }
  function openOverview() {
    if (!thumbsBuilt) buildThumbs();
    overview.classList.add("is-open");
    overview.setAttribute("aria-hidden", "false");
    $$(".thumb", grid).forEach(function (t, i) { t.classList.toggle("is-current", i === idx); });
    fitThumbs();
    var cur = $(".thumb.is-current", grid);
    if (cur) { cur.scrollIntoView({ block: "center" }); cur.focus(); }
    document.body.classList.remove("is-idle");
  }
  function closeOverview() {
    overview.classList.remove("is-open");
    overview.setAttribute("aria-hidden", "true");
  }
  function overviewOpen() { return overview.classList.contains("is-open"); }

  grid.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go]");
    if (!t) return;
    go(+t.getAttribute("data-go"));
    closeOverview();
  });

  /* Toolbar */
  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);
  fsBtn.addEventListener("click", toggleFS);
  $("#grid").addEventListener("click", openOverview);
  $("#overview-close").addEventListener("click", closeOverview);

  /* Keyboard */
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (overviewOpen()) {
      if (k === "Escape" || k === "g" || k === "G" || k === "o" || k === "O") { e.preventDefault(); closeOverview(); }
      return;
    }
    if ((k === " " || k === "Enter") && e.target.closest && e.target.closest("a, button")) return;
    if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || k === " " || k === "Enter" || k === "l" || k === "j") { e.preventDefault(); next(); }
    else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp" || k === "h" || k === "k") { e.preventDefault(); prev(); }
    else if (k === "Home") { e.preventDefault(); go(0); }
    else if (k === "End") { e.preventDefault(); go(total - 1); }
    else if (k === "f" || k === "F") { e.preventDefault(); toggleFS(); }
    else if (k === "g" || k === "G" || k === "o" || k === "O") { e.preventDefault(); openOverview(); }
  });

  /* Click and swipe on the slide */
  var touchX = null, touchY = null, swiped = false;
  deck.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { touchX = null; return; }
    touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; swiped = false;
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - touchX, dy = t.clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swiped = true;
      if (dx < 0) next(); else prev();
    }
    touchX = null;
  });
  deck.addEventListener("click", function (e) {
    if (swiped) { swiped = false; return; }
    if (e.target.closest("a, button")) return;
    if (window.getSelection && String(window.getSelection())) return;
    if (e.clientX < window.innerWidth * 0.3) prev(); else next();
  });

  /* Hide the toolbar and cursor when idle */
  var idleTimer;
  var bar = $(".bar");
  function wake() {
    document.body.classList.remove("is-idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (!overviewOpen() && !bar.matches(":hover") && !bar.contains(document.activeElement)) document.body.classList.add("is-idle");
    }, 2600);
  }
  ["mousemove", "touchstart", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, wake, { passive: true });
  });

  window.addEventListener("resize", fit);
  window.addEventListener("hashchange", function () { go(fromHash()); });

  fit();
  syncFS();
  go(fromHash());
  wake();
})();
