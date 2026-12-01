/* =========================================================
   Yijie GU — academic homepage
   Vanilla JS: theme, scroll progress, nav spy, reveal, misc.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var printing = false;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme ---------- */
  var toggle = document.getElementById("themeToggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      toggle.setAttribute("title", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
    }
    if (persist) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* ignore */ }
    }
  }

  applyTheme(root.getAttribute("data-theme") || (media.matches ? "dark" : "light"), false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  // Follow the OS preference only while the user has not chosen explicitly.
  var onSchemeChange = function (event) {
    var stored = null;
    try { stored = localStorage.getItem("theme"); } catch (e) { /* ignore */ }
    if (!stored) applyTheme(event.matches ? "dark" : "light", false);
  };
  if (media.addEventListener) media.addEventListener("change", onSchemeChange);
  else if (media.addListener) media.addListener(onSchemeChange);

  /* ---------- scroll progress ---------- */
  var bar = document.getElementById("scrollBar");
  var ticking = false;

  function updateProgress() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  /* ---------- nav active state ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = Object.create(null);
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
      });
      var bestId = null;
      var bestRatio = 0;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > bestRatio) { bestRatio = visible[id]; bestId = id; }
      });
      if (bestId) setActive(bestId);
    }, { rootMargin: "-30% 0px -45% 0px", threshold: [0.05, 0.2, 0.4, 0.6, 0.85] });

    sections.forEach(function (item) { spy.observe(item.el); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- click-to-reveal contact (email / phone stored base64) ---------- */
  document.querySelectorAll("[data-payload]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) return; // let the real link work
      if (btn.classList.contains("is-revealed")) return;
      event.preventDefault();

      var value = "";
      try { value = atob(btn.getAttribute("data-payload") || ""); } catch (e) { return; }
      var scheme = btn.getAttribute("data-kind") === "tel" ? "tel:" : "mailto:";

      var link = document.createElement("a");
      link.href = scheme + value;
      link.textContent = value;
      link.className = "contact-value";

      var label = btn.querySelector(".reveal-label");
      if (label && label.replaceWith) label.replaceWith(link);
      else { btn.textContent = ""; btn.appendChild(link); }

      btn.classList.add("is-revealed");
      btn.setAttribute("aria-label", value);
      if (!printing) link.focus();
    });
  });

  /* ---------- avatar fallback ---------- */
  var avatar = document.getElementById("avatar");
  if (avatar) {
    var fail = function () { avatar.classList.add("is-missing"); };
    avatar.addEventListener("error", fail);
    if (avatar.complete && avatar.naturalWidth === 0) fail();
  }

  /* ---------- back to top ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    var syncToTop = function () {
      toTop.classList.toggle("is-visible", window.scrollY > 700);
    };
    window.addEventListener("scroll", syncToTop, { passive: true });
    syncToTop();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- print / save as PDF: reveal contacts + build resume header ---------- */
  function buildPrintHead() {
    var head = document.getElementById("printHead");
    if (!head) return;
    var email = "";
    var phone = "";
    document.querySelectorAll("[data-payload]").forEach(function (btn) {
      var value = "";
      try { value = atob(btn.getAttribute("data-payload") || ""); } catch (e) { return; }
      if (btn.getAttribute("data-kind") === "tel") phone = phone || value;
      else email = email || value;
    });
    var parts = [];
    if (email) parts.push(email);
    if (phone) parts.push(phone);
    parts.push("https://yimeng705.github.io");
    head.innerHTML =
      '<h1>古一杰 <span>Yijie GU</span></h1>' +
      '<p>中山大学 · 人工智能 · 2023 级本科（大四在读）· 广东珠海</p>' +
      '<p>求职意向：机器人运动控制 / 强化学习算法 / 规控算法实习生</p>' +
      '<p class="print-contact">' + parts.join("　|　") + "</p>";
  }

  buildPrintHead(); // 常驻构建：隐藏元素，屏幕不可见，打印时才显示

  window.addEventListener("beforeprint", function () {
    buildPrintHead();
  });

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- external links: safe target ---------- */
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var rel = (a.getAttribute("rel") || "").split(/\s+/);
    ["noopener", "noreferrer"].forEach(function (value) {
      if (rel.indexOf(value) === -1) rel.push(value);
    });
    a.setAttribute("rel", rel.join(" ").trim());
  });
})();
