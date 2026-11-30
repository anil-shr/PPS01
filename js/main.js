/* =========================================================
   PERFECT PRINTERS — INTERACTIONS
   Everything here is guarded ("if element exists") so this one
   file can be shared, unmodified, across every page.
   ========================================================= */

/* ---------- Navbar: scrolled background + active link by page ---------- */
const navbar = document.getElementById("navbar");
if (navbar) {
  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 40);
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Every page sets <body data-page="home|about|services|gallery|work|contact">.
// Nav links carry a matching data-page attribute — no scroll-spy needed
// now that each nav heading is its own page.
const currentPage = document.body.dataset.page;
document.querySelectorAll(".nav-link, .mobile-link, .footer-links a").forEach((link) => {
  if (link.dataset.page === currentPage) link.classList.add("active-link");
});

/* ---------- Mobile menu ---------- */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
if (hamburger && mobileMenu) {
  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : !hamburger.classList.contains("open");
    hamburger.classList.toggle("open", isOpen);
    mobileMenu.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };
  hamburger.addEventListener("click", () => toggleMenu());
  document.querySelectorAll(".mobile-link, .mobile-cta").forEach((el) =>
    el.addEventListener("click", () => toggleMenu(false)),
  );
}

/* ---------- Site-wide action buttons (navbar CTA + mobile CTA) ----------
   Text and destination for these two repeated buttons live in one
   place — the `siteActions` object in js/data.js — and are applied
   here on every page, so one admin-panel edit updates all of them
   instead of needing 12 near-identical page edits kept in sync. */
if (typeof siteActions !== "undefined") {
  document.querySelectorAll(".btn-nav").forEach((el) => {
    if (siteActions.navCtaText) el.textContent = siteActions.navCtaText;
    if (siteActions.navCtaHref) el.setAttribute("href", siteActions.navCtaHref);
  });
  document.querySelectorAll(".mobile-cta").forEach((el) => {
    if (siteActions.mobileCtaText) el.textContent = siteActions.mobileCtaText;
    if (siteActions.mobileCtaHref) el.setAttribute("href", siteActions.mobileCtaHref);
  });
}

/* ---------- Scroll cue (home hero only) ---------- */
const scrollCue = document.getElementById("scrollCue");
if (scrollCue) {
  scrollCue.addEventListener("click", () => {
    const target = document.getElementById("about-preview") || document.querySelector("main section:nth-of-type(2)");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
}

/* ---------- Fade-up reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);
// Content injected by render.js (service cards, gallery items, etc.) also
// carries .fade-up, so we observe again after that content is rendered.
function observeReveals() {
  document.querySelectorAll(".fade-up:not(.in-view), .why-card:not(.in-view)").forEach((el) => revealObserver.observe(el));
}
document.addEventListener("DOMContentLoaded", observeReveals);
window.addEventListener("load", observeReveals);

/* ---------- Shared lightbox (used by Gallery + Our Work) ---------- */
const lightbox = document.getElementById("lightbox");
let lbItems = [];
let lbIndex = 0;

function openLightbox(items, index) {
  if (!lightbox) return;
  lbItems = items;
  lbIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
function updateLightbox() {
  const lbImage = document.getElementById("lbImage");
  const lbTitle = document.getElementById("lbTitle");
  const lbCounter = document.getElementById("lbCounter");
  const lbPrevBtn = document.getElementById("lbPrev");
  const lbNextBtn = document.getElementById("lbNext");
  const item = lbItems[lbIndex];
  const multi = lbItems.length > 1;

  lbImage.classList.remove("lb-img-in");
  void lbImage.offsetWidth;
  lbImage.classList.add("lb-img-in");
  lbImage.src = item.img;
  lbImage.alt = item.title || "";
  lbTitle.textContent = item.title || "";
  lbCounter.textContent = multi ? `${lbIndex + 1} / ${lbItems.length}` : "";
  lbPrevBtn.style.display = multi ? "" : "none";
  lbNextBtn.style.display = multi ? "" : "none";
}
function lbStep(dir) {
  if (lbItems.length < 2) return;
  lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
  updateLightbox();
}

if (lightbox) {
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => lbStep(-1));
  document.getElementById("lbNext").addEventListener("click", () => lbStep(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });

  /* Swipe left/right to navigate, swipe down to close */
  let startX = 0;
  let startY = 0;
  lightbox.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    lightbox.classList.add("dragging");
  }, { passive: true });
  lightbox.addEventListener("touchmove", (e) => {
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) {
      const content = document.querySelector(".lb-content");
      content.style.transform = `translateY(${dy * 0.5}px)`;
      content.style.opacity = String(1 - Math.min(dy / 400, 0.6));
    }
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    lightbox.classList.remove("dragging");
    const content = document.querySelector(".lb-content");
    content.style.transform = "";
    content.style.opacity = "";
    const diffX = e.changedTouches[0].clientX - startX;
    const diffY = e.changedTouches[0].clientY - startY;
    if (Math.abs(diffY) > 90 && Math.abs(diffY) > Math.abs(diffX)) {
      closeLightbox();
      return;
    }
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      lbStep(diffX > 0 ? -1 : 1);
    }
  });
}

/* ---------- Hero parallax + card tilt (desktop only) ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;

if (!prefersReducedMotion && !isTouch) {
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.opacity = "1";
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    });
    document.addEventListener("mouseleave", () => (cursorGlow.style.opacity = "0"));
  }

  const heroVisual = document.getElementById("heroVisual");
  // Cursor-tracked parallax only makes sense with several overlapping
  // cards (the homepage hero). Academy's hero has a single centred,
  // floating photo (see .academy-visual in css/style.css) — skip the
  // mousemove tilt there so it doesn't fight the CSS float animation.
  const collageCards = heroVisual
    ? heroVisual.querySelectorAll(".collage-card")
    : [];
  if (heroVisual && collageCards.length > 1) {
    heroVisual.addEventListener("mousemove", (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      collageCards.forEach((card) => {
        const depth = Number(card.dataset.depth) || 16;
        card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
    heroVisual.addEventListener("mouseleave", () => {
      collageCards.forEach((card) => (card.style.transform = "translate(0,0)"));
    });
  }

  // Subtle tilt on cards — delegated so it also applies to cards that
  // render.js injects after this script has already run.
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".service-card, .p-item, .g-item");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
  });
  document.addEventListener(
    "mouseout",
    (e) => {
      const card = e.target.closest(".service-card, .p-item, .g-item");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    },
    true,
  );
}

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Broken image fallback ----------
   If an <img> 404s (a path in js/data.js that doesn't have a
   matching file yet, a typo, a file that hasn't been uploaded),
   show a soft on-brand placeholder instead of the browser's
   broken-image icon. `error` events don't bubble, so this is
   registered on the capture phase at the document level — one
   listener covers every image on the page, including ones
   render.js injects after this script has already run. */
const FALLBACK_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23eaf0f9'/%3E%3Cpath d='M8 44l14-16 10 11 8-9 16 18' stroke='%234a5a73' stroke-width='2.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3Ccircle cx='22' cy='20' r='5' stroke='%234a5a73' stroke-width='2.5' fill='none'/%3E%3C/svg%3E";

document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (img.dataset.fallbackApplied) return; // avoid looping if the fallback itself ever fails
    img.dataset.fallbackApplied = "true";
    img.classList.add("img-fallback");
    img.src = FALLBACK_IMG;
  },
  true,
);
