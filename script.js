/*
 * SCRIPT WEBSITE
 * Mengambil pengaturan dari config.js, memasang link, dan menjalankan animasi.
 */
(() => {
  "use strict";
  const cfg = typeof CONFIG !== "undefined" ? CONFIG : (window.CONFIG || {});
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Terapkan identitas, ukuran, warna, dan gambar dari config.js.
  function applyConfig() {
    root.style.setProperty("--cover-height", `${Number(cfg.coverHeight)||340}px`);
    root.style.setProperty("--avatar-size", `${Number(cfg.avatarSize)||112}px`);
    root.style.setProperty("--avatar-overlap", `${Number(cfg.avatarOverlap)||58}px`);
    if (cfg.colors) {
      if (cfg.colors.accent) root.style.setProperty("--accent", cfg.colors.accent);
      if (cfg.colors.background) root.style.setProperty("--bg", cfg.colors.background);
      if (cfg.colors.text) root.style.setProperty("--text", cfg.colors.text);
    }
    $("#group-name").textContent = cfg.groupName || "SOFT SIDE INFO";
    $("#group-subtitle").textContent = cfg.subtitle || "";
    $("#group-description").textContent = cfg.description || "";
    $("#footer-name").textContent = cfg.groupName || "SOFT SIDE INFO";
    document.title = cfg.groupName || "SOFT SIDE INFO";
    $("#year").textContent = new Date().getFullYear();
    if (cfg.cover) $("#cover-image").style.backgroundImage = `url("${cfg.cover}")`;
    if (cfg.profile) $("#profile-image").src = cfg.profile;
    const icon = document.querySelector('link[rel="icon"]');
    if (icon && cfg.favicon) icon.href = cfg.favicon;
  }

  // Link kosong dinonaktifkan. Nomor owner otomatis dibuat menjadi URL wa.me.
  function applyLinks() {
    const links = cfg.links || {};
    const messages = {
      group1:"Link WhatsApp Group 01 belum diatur.", group2:"Link WhatsApp Group 02 belum diatur.",
      community:"Link WhatsApp Community belum diatur.", channel:"Link WhatsApp Channel belum diatur.",
      tiktok:"Link TikTok belum diatur.", owner:"Nomor WhatsApp owner belum diatur."
    };
    document.querySelectorAll("[data-link]").forEach(card => {
      const key = card.dataset.link;
      let url = (links[key] || "").trim();
      if (key === "owner" && /^\d{8,15}$/.test(url)) url = `https://wa.me/${url}`;
      if (url && /^https?:\/\//i.test(url)) {
        card.href = url; card.target = "_blank"; card.rel = "noopener noreferrer";
        card.classList.remove("is-unavailable");
      } else {
        card.href = "#"; card.classList.add("is-unavailable"); card.setAttribute("aria-disabled","true");
        card.addEventListener("click", e => { e.preventDefault(); $("#link-note").textContent = messages[key]; });
      }
    });
  }

  // Reveal on scroll memakai IntersectionObserver agar lebih ringan.
  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (cfg.animations?.revealEnabled === false || reduced || !("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible")); return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
      });
    }, {threshold:.12, rootMargin:"0px 0px -25px 0px"});
    items.forEach((el,i) => { el.style.transitionDelay = `${Math.min(i%6,4)*75}ms`; observer.observe(el); });
  }

  // Parallax cover: gerakannya lebih lambat daripada scroll halaman.
  function setupParallax() {
    if (cfg.animations?.parallaxEnabled === false || reduced) return;
    const cover = $("#cover-image");
    const speed = Math.max(0,Math.min(Number(cfg.animations?.parallaxSpeed)||.28,.8));
    let ticking = false;
    const update = () => {
      const rect = $("#cover-wrap").getBoundingClientRect();
      const y = Math.max(-100,Math.min(100,-rect.top*speed));
      cover.style.transform = `translate3d(0,${y}px,0) scale(1.08)`;
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } };
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll,{passive:true});
    update();
  }

  // Matikan floating avatar bila pengaturan atau preferensi aksesibilitas meminta.
  function setupAvatar() {
    if (cfg.animations?.avatarFloatEnabled === false || reduced) $("#avatar-shell").style.animation = "none";
  }

  applyConfig(); applyLinks(); setupReveal(); setupParallax(); setupAvatar();
})();
