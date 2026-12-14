/* www.drashiq.com v3.0 — Lightweight Progressive Enhancement JS (Zero content dependency) */
(function () {
  "use strict";

  // 1. Accessible Mobile Menu Drawer
  var menuBtn = document.getElementById("mobile-menu-btn");
  var drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    function setMenu(open) {
      drawer.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    menuBtn.addEventListener("click", function () {
      setMenu(!drawer.classList.contains("open"));
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  // 2. Click-to-Load Lite YouTube Facade (Core Web Vitals)
  document.querySelectorAll(".yt-lite[data-yt-id]").forEach(function (box) {
    function loadPlayer() {
      if (box.getAttribute("data-loaded") === "1") return;
      var id = box.getAttribute("data-yt-id");
      var title = box.getAttribute("data-yt-title") || "YouTube Video";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      iframe.title = title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      box.innerHTML = "";
      box.appendChild(iframe);
      box.setAttribute("data-loaded", "1");
    }
    box.addEventListener("click", loadPlayer);
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        loadPlayer();
      }
    });
  });

  // 3. Certificate Click-to-Zoom Lightbox
  var lb = document.getElementById("cert-lightbox");
  var lbImg = document.getElementById("cert-lb-img");
  var lbTitle = document.getElementById("cert-lb-title");
  var lbClose = document.getElementById("cert-lb-close");
  if (lb && lbImg && lbTitle) {
    function closeLb() { lb.classList.remove("open"); }
    document.querySelectorAll("[data-cert-src]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lbImg.src = btn.getAttribute("data-cert-src");
        lbImg.alt = btn.getAttribute("data-cert-title") || "Verified Certificate";
        lbTitle.textContent = btn.getAttribute("data-cert-title") || "Verified Certificate";
        lb.classList.add("open");
        if (lbClose) lbClose.focus();
      });
    });
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  }

  // 4. Privacy-Safe Neutral WhatsApp Consultation Builder
  var waForm = document.getElementById("wa-booking-form");
  if (waForm) {
    waForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("wa-name") || {}).value || "";
      var mode = (document.getElementById("wa-mode") || {}).value || "Chamber Visit (Times Multicare, Kakrail)";
      var day = (document.getElementById("wa-day") || {}).value || "";
      var msg = "Hello, I would like to request a confidential specialist consultation with Dr. Md. Ashiqur Rahman.";
      if (name.trim()) msg += " Name: " + name.trim() + ".";
      if (mode) msg += " Preferred mode: " + mode + ".";
      if (day.trim()) msg += " Preferred day: " + day.trim() + ".";
      window.open("https://wa.me/8801886644830?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    });
  }
})();
