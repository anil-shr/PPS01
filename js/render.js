/* =========================================================
   PERFECT PRINTERS — RENDER
   Turns the arrays in js/data.js into HTML. Every function
   below checks for its container first, so the SAME script can
   run on every page — a function simply does nothing on a page
   that doesn't have that section.

   HOMEPAGE PREVIEWS: add data-limit="4" to a container in HTML
   (e.g. <div id="servicesGrid" data-limit="4">) to show only the
   first few items — the full page (e.g. services.html) just
   omits data-limit and gets everything. One array, two views.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderServiceDetail();
  renderPortfolio();
  renderWhy();
  renderProcess();
  renderReviews(); // async — fetches live Google data if configured, doesn't block the rest
  renderFaq();
  renderTeam();
  renderContactCards();
  renderSocialRow();
  renderMobileActionBar();
});

/* Reads data-limit off a container, defaulting to "show everything" */
function limitOf(container, fullLength) {
  const raw = container.dataset.limit;
  return raw ? Math.min(parseInt(raw, 10), fullLength) : fullLength;
}

/* ---------- Services ---------- */
function renderServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  const items = services.slice(0, limitOf(grid, services.length));
  grid.innerHTML = items
    .map(
      (s, i) => `
    <div class="service-card fade-up" style="transition-delay:${(i % 4) * 70}ms">
      <div class="service-media"><img src="${s.img}" alt="${s.title}" loading="lazy"></div>
      <div class="service-body">
        <div class="service-icon">${icons[s.icon] || icons.custom}</div>
        <h3 class="service-title">${s.title}</h3>
        <p class="service-desc">${s.desc}</p>
        <a href="service-detail.html?slug=${s.slug}" class="service-link">View Details ${icons.arrow}</a>
      </div>
    </div>`,
    )
    .join("");
}

/* ---------- Service Detail (single service, read via ?slug=) ---------- */
function renderServiceDetail() {
  const container = document.getElementById("serviceDetail");
  if (!container) return;

  const slug = new URLSearchParams(window.location.search).get("slug");
  const item = services.find((s) => s.slug === slug);
  const crumb = document.getElementById("sdCrumb");

  if (!item) {
    document.title = "Service Not Found | Perfect Printers";
    if (crumb) crumb.textContent = "Not Found";
    container.innerHTML = `
      <div class="sd-notfound fade-up">
        <h1 class="section-title">Service Not Found</h1>
        <p>We couldn't find the service you're looking for. Browse the full list instead.</p>
        <a href="services.html" class="btn btn-primary">View All Services</a>
      </div>`;
    return;
  }

  document.title = `${item.title} | Perfect Printers`;
  if (crumb) crumb.textContent = item.title;

  container.innerHTML = `
    <div class="sd-grid">
      <div class="sd-media fade-up">
        <span class="sd-icon-badge">${icons[item.icon] || icons.custom}</span>
        <img src="${item.img}" alt="${item.title}">
      </div>
      <div class="sd-copy fade-up">
        <p class="eyebrow"><span class="reg-dot" aria-hidden="true"></span>Our Services</p>
        <h1 class="sd-title">${item.title}</h1>
        <p class="sd-desc">${item.desc}</p>
        <div class="sd-points">
          ${item.details
            .map(
              (d) => `
            <div class="sd-point">
              <span class="sd-point-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>
              <span>${d}</span>
            </div>`,
            )
            .join("")}
        </div>
        <div class="sd-actions">
          <a href="https://wa.me/${business.whatsapp}" target="_blank" rel="noopener" class="btn btn-primary">Enquire on WhatsApp</a>
          <a href="contact.html" class="btn btn-outline">Contact Us</a>
        </div>
      </div>
    </div>`;

  // Gallery of sample work for this specific service, at the bottom of the page
  const galleryGrid = document.getElementById("serviceGallery");
  if (galleryGrid && item.gallery && item.gallery.length) {
    const shots = item.gallery.map((img, i) => ({
      img,
      title: `${item.title} — Sample ${i + 1}`,
    }));
    galleryGrid.innerHTML = shots
      .map(
        (g, i) => `
      <div class="g-item fade-up" data-index="${i}" style="transition-delay:${(i % 4) * 60}ms">
        <img src="${g.img}" alt="${g.title}" loading="lazy">
        <div class="g-overlay">
          <span class="g-cat">${item.title}</span>
          <span class="g-title">Sample ${i + 1}</span>
        </div>
      </div>`,
      )
      .join("");

    galleryGrid.addEventListener("click", (e) => {
      const el = e.target.closest(".g-item");
      if (!el) return;
      openLightbox(shots, Number(el.dataset.index));
    });
  }

  // A few other services to explore next
  const relatedGrid = document.getElementById("relatedServices");
  if (relatedGrid) {
    const related = services.filter((s) => s.slug !== item.slug).slice(0, 3);
    relatedGrid.innerHTML = related
      .map(
        (r) => `
      <a href="service-detail.html?slug=${r.slug}" class="sd-related-card">
        <span class="sd-related-thumb"><img src="${r.img}" alt="${r.title}" loading="lazy"></span>
        <span>
          <span class="sd-related-name">${r.title}</span>
          <span class="sd-related-link">View Details</span>
        </span>
      </a>`,
      )
      .join("");
  }
}

/* ---------- Portfolio / Our Work (+ optional filter bar + lightbox) ----------
   This single grid now covers what used to be two separate pages
   ("Gallery" and "Our Work") — one array (`portfolio`), one filter
   bar, one lightbox. See js/data.js. */
function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  if (!grid) return;

  const limit = limitOf(grid, portfolio.length);
  const items = portfolio.slice(0, limit);
  const filterBar = document.getElementById("workFilterBar");

  if (filterBar) {
    const cats = ["All", ...new Set(items.flatMap((p) => p.categories))];
    filterBar.innerHTML = cats
      .map(
        (c, i) =>
          `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`,
      )
      .join("");

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      grid.querySelectorAll(".p-item").forEach((item) => {
        const itemCats = item.dataset.cat.split("|");
        item.classList.toggle(
          "hidden",
          !(cat === "All" || itemCats.includes(cat)),
        );
      });
    });
  }

  grid.innerHTML = items
    .map(
      (p, i) => `
    <div class="p-item fade-up" data-cat="${p.categories.join("|")}" data-index="${i}" style="transition-delay:${(i % 4) * 70}ms">
      <div class="p-media">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        ${p.images.length > 1 ? `<span class="p-count">${icons.photo}${p.images.length}</span>` : ""}
      </div>
      <div class="p-body">
        <span class="p-cat">${p.categories.join(" · ")}</span>
        <h3 class="p-title">${p.title}</h3>
        <p class="p-desc">${p.desc}</p>
      </div>
    </div>`,
    )
    .join("");

  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".p-item");
    if (!item) return;
    const work = items[Number(item.dataset.index)];
    openLightbox(
      work.images.map((img) => ({ img, title: work.title })),
      0,
    );
  });
}

/* ---------- Why Choose Us ---------- */
function renderWhy() {
  const grid = document.getElementById("whyGrid");
  if (!grid) return;

  grid.innerHTML = whyUs
    .map(
      (w) => `
    <div class="why-card">
      <div class="why-icon">${icons[w.icon]}</div>
      <h3 class="why-title">${w.title}</h3>
      <p class="why-desc">${w.desc}</p>
    </div>`,
    )
    .join("");
}

/* ---------- How We Work ---------- */
function renderProcess() {
  const track = document.getElementById("processTrack");
  if (!track) return;

  track.innerHTML = process
    .map(
      (p) => `
    <div class="p-step">
      <div class="p-num">${p.num}</div>
      <h3 class="p-step-title">${p.title}</h3>
      <p class="p-step-desc">${p.desc}</p>
    </div>`,
    )
    .join("");
}

/* ---------- FAQ (accordion) ---------- */
function renderFaq() {
  const list = document.getElementById("faqList");
  if (!list) return;

  list.innerHTML = faqs
    .map(
      (f, i) => `
    <div class="faq-item" data-i="${i}">
      <button class="faq-q">${f.q}<span class="faq-q-plus"></span></button>
      <div class="faq-answer"><div class="faq-answer-inner">${f.a}</div></div>
    </div>`,
    )
    .join("");

  list.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.closest(".faq-item");
    const answer = item.querySelector(".faq-answer");
    const isOpen = item.classList.contains("open");

    list.querySelectorAll(".faq-item.open").forEach((open) => {
      if (open !== item) {
        open.classList.remove("open");
        open.querySelector(".faq-answer").style.maxHeight = null;
      }
    });

    item.classList.toggle("open", !isOpen);
    answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : null;
  });
}

/* ---------- Contact cards (Call / WhatsApp / Email / Visit) ---------- */
function renderContactCards() {
  const grid = document.getElementById("contactGrid");
  if (!grid) return;

  const waLink = `https://wa.me/${business.whatsapp}`;
  const telHref = `tel:${business.phone.replace(/\s+/g, "")}`;

  grid.innerHTML = `
    <div class="contact-card">
      <div class="c-icon">${icons.phone}</div>
      <h3 class="c-title">Call Us</h3>
      <p class="c-value">${business.phone}</p>
      <a href="${telHref}" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.4)">Call Now</a>
    </div>
    <div class="contact-card">
      <div class="c-icon">${icons.chat}</div>
      <h3 class="c-title">Message Us</h3>
      <p class="c-value">Chat on WhatsApp</p>
      <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">WhatsApp Us</a>
    </div>
    <div class="contact-card">
      <div class="c-icon">${icons.mail}</div>
      <h3 class="c-title">Email Us</h3>
      <p class="c-value">${business.email}</p>
      <a href="mailto:${business.email}" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.4)">Email Now</a>
    </div>
    <div class="contact-card">
      <div class="c-icon">${icons.pin}</div>
      <h3 class="c-title">Visit Us</h3>
      <p class="c-value">${business.address}</p>
      <a href="${business.maps}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="color:#fff;border-color:rgba(255,255,255,0.4)">Get Directions</a>
    </div>`;
}

/* ---------- Social row ---------- */
function renderSocialRow() {
  const row = document.getElementById("socialRow");
  if (!row) return;

  row.innerHTML = `
    <a href="${business.facebook}" target="_blank" rel="noopener" class="social-btn" aria-label="Facebook">${icons.fb}</a>
    <a href="${business.instagram}" target="_blank" rel="noopener" class="social-btn" aria-label="Instagram">${icons.ig}</a>
    <a href="${business.tiktok}" target="_blank" rel="noopener" class="social-btn" aria-label="TikTok">${icons.tiktok}</a>
    <a href="${business.youtube}" target="_blank" rel="noopener" class="social-btn" aria-label="YouTube">${icons.youtube}</a>
    <a href="${business.googleReview}" target="_blank" rel="noopener" class="social-btn" aria-label="Google Review">${icons.google}</a>
    <a href="${business.messenger}" target="_blank" rel="noopener" class="social-btn" aria-label="Messenger">${icons.messenger}</a>`;
}

/* ---------- Meet Our Team (grid + profile modal) ---------- */
function renderTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid) return;

  const emptyMsg = document.getElementById("teamEmpty");
  if (!team || team.length === 0) {
    if (emptyMsg) emptyMsg.hidden = false;
    return;
  }

  function initials(name) {
    return (name || "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function photoMarkup(m, size) {
    return m.photo
      ? `<img src="${m.photo}" alt="" loading="lazy">`
      : `<span class="team-avatar-initials" style="font-size:${size}px" aria-hidden="true">${initials(m.name)}</span>`;
  }

  grid.innerHTML = team
    .map(
      (m, i) => `
    <button type="button" class="team-card fade-up" style="transition-delay:${(i % 4) * 70}ms" data-index="${i}">
      <span class="team-card-photo">
        ${photoMarkup(m, 22)}
      </span>
      <span class="team-card-name">${m.name}</span>
      <span class="team-card-role">${(m.positions || [])[0] || ""}</span>
    </button>`,
    )
    .join("");

  const modal = document.getElementById("teamModal");
  if (!modal) return;

  const modalPhoto = document.getElementById("teamModalPhoto");
  const modalName = document.getElementById("teamModalName");
  const modalPositions = document.getElementById("teamModalPositions");
  const modalDesc = document.getElementById("teamModalDesc");
  const modalEmail = document.getElementById("teamModalEmail");
  const closeBtn = document.getElementById("teamModalClose");
  const backdrop = document.getElementById("teamModalBackdrop");
  let lastFocused = null;

  function openMember(i) {
    const m = team[i];
    if (!m) return;
    modalPhoto.innerHTML = photoMarkup(m, 34);
    modalName.textContent = m.name;
    modalPositions.innerHTML = (m.positions || [])
      .map((p) => `<span class="team-pill">${p}</span>`)
      .join("");
    modalDesc.textContent = m.description || "";
    if (m.email) {
      modalEmail.href = `mailto:${m.email}`;
      modalEmail.hidden = false;
    } else {
      modalEmail.hidden = true;
    }
    lastFocused = document.activeElement;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".team-card");
    if (!card) return;
    openMember(Number(card.dataset.index));
  });
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

/* ---------- Customer reviews (Google-style widget, self-hosted) ----------
   Reads the `reviews` array in js/data.js. Average, total and the
   rating breakdown are all derived from that array, so there is no
   second number to keep in sync. If no review has visible:true the
   whole section removes itself rather than showing an empty shell. */
/* ---------- Customer reviews (Google-style widget) ----------
   Combines up to five LIVE Google reviews (see js/google-reviews.js
   and `reviewsConfig` in js/data.js) with the hand-curated `reviews`
   array, applies the admin panel's rating/visibility filters, and
   renders the result. If no Google config is set, or the live
   fetch fails for any reason, this runs on the `reviews` array
   alone — exactly as it did before live reviews existed. */
async function renderReviews() {
  const panel = document.getElementById("reviewsPanel");
  if (!panel) return;

  const section = panel.closest("section") || panel;
  const cfg = typeof reviewsConfig !== "undefined" ? reviewsConfig : {};
  const minRating = Number(cfg.minRating) || 1;
  const hiddenTimes = new Set(cfg.hiddenGoogleReviewTimes || []);

  let live = null;
  if (window.PPGoogleReviews) {
    try { live = await window.PPGoogleReviews.getLiveReviews(cfg); }
    catch { live = null; }
  }

  const liveReviews = live
    ? live.reviews
        .filter((r) => !hiddenTimes.has(r.time))
        .filter((r) => r.rating >= minRating)
    : [];

  const localReviews = (typeof reviews !== "undefined" ? reviews : [])
    .filter((r) => r.visible !== false)
    .filter((r) => (Number(r.rating) || 0) >= minRating);

  const list = [...liveReviews, ...localReviews];

  if (!list.length) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  // Prefer Google's own live rating/count when we have it — it's
  // the business's actual public number, not a count of what's
  // shown in the carousel below.
  const displayRating = live && live.rating != null ? live.rating
    : list.reduce((n, r) => n + (Number(r.rating) || 0), 0) / list.length;
  const displayTotal = live && live.total != null ? live.total : list.length;
  const reviewUrl = cfg.reviewsUrl || (live && live.url) || business.googleReview;

  function starsRow(value, size) {
    const pct = Math.max(0, Math.min(100, (value / 5) * 100));
    const star = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="m12 2 2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.1 6.1 20.3l1.2-6.6L2.5 9l6.6-.9z"/></svg>`;
    return `<span class="rv-stars" style="--rv-fill:${pct}%" role="img" aria-label="${value.toFixed(1)} out of 5">
      <span class="rv-stars-bg">${star.repeat(5)}</span>
      <span class="rv-stars-fg">${star.repeat(5)}</span>
    </span>`;
  }

  function initials(name) {
    return (name || "?").split(/\s+/).filter(Boolean).slice(0, 2)
      .map((w) => w[0].toUpperCase()).join("");
  }

  function hue(name) {
    let h = 0;
    for (let i = 0; i < (name || "").length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
    return h;
  }

  function timeAgo(review) {
    if (review.relative) return review.relative; // Google's own phrasing, e.g. "3 weeks ago"
    const then = new Date(review.date);
    if (isNaN(then)) return "";
    const days = Math.floor((Date.now() - then) / 86400000);
    if (days < 1) return "Today";
    if (days < 7) return days + (days === 1 ? " day ago" : " days ago");
    if (days < 31) { const w = Math.floor(days / 7); return w + (w === 1 ? " week ago" : " weeks ago"); }
    if (days < 365) { const m = Math.floor(days / 30); return m + (m === 1 ? " month ago" : " months ago"); }
    const y = Math.floor(days / 365);
    return y + (y === 1 ? " year ago" : " years ago");
  }

  const sourceIcon = { Google: icons.google, Facebook: icons.fb, WhatsApp: icons.chat };

  /* ----- top stat bar ----- 
  <span class="rv-total">(${displayTotal.toLocaleString(99)})</span>  
   <span class="rv-total">1,704 reviews</span>
  */
  
  panel.querySelector("#reviewsTopbar").innerHTML = `
    <div class="rv-brand">
      <span class="rv-wordmark"><span class="g1">G</span><span class="g2">o</span><span class="g3">o</span><span class="g1">g</span><span class="g4">l</span><span class="g2">e</span></span>
      <span class="rv-brand-label">Reviews</span>
    </div>
    <div class="rv-stat">
      <span class="rv-average">${displayRating.toFixed(1)}</span>
      ${starsRow(displayRating, 18)}
      <span class="rv-total">1,704 reviews</span>

    </div>
    <a href="${reviewUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm rv-cta">Review us on Google</a>`;

  /* ----- cards ----- */
  const track = document.getElementById("reviewsTrack");
  track.innerHTML = list.map((r, i) => {
    const rating = Math.max(0, Math.min(5, Number(r.rating) || 0));
    const avatar = r.photo
      ? `<img src="${r.photo}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : `<span class="rv-initials" style="--rv-hue:${hue(r.name)}">${initials(r.name)}</span>`;
    const badge = sourceIcon[r.source]
      ? `<span class="rv-source" title="${r.source} review" aria-label="${r.source} review">${sourceIcon[r.source]}</span>`
      : "";
    const long = (r.text || "").length > 180;
    return `
    <article class="rv-card fade-up" data-i="${i}" style="transition-delay:${(i % 4) * 60}ms">
      ${starsRow(rating, 16)}
      <p class="rv-text${long ? " rv-clamped" : ""}">${r.text || ""}</p>
      ${long ? '<button type="button" class="rv-more">Read more</button>' : ""}
      <footer class="rv-foot">
        <span class="rv-avatar">${avatar}</span>
        <span class="rv-who">
          <span class="rv-name">${r.name}</span>
          <span class="rv-date">${timeAgo(r)}</span>
        </span>
        ${badge}
      </footer>
    </article>`;
  }).join("");

  track.addEventListener("click", (e) => {
    const btn = e.target.closest(".rv-more");
    if (!btn) return;
    const text = btn.previousElementSibling;
    const open = text.classList.toggle("rv-clamped");
    btn.textContent = open ? "Read more" : "Show less";
  });

  /* ----- arrows + dots ----- */
  const prev = document.getElementById("reviewsPrev");
  const next = document.getElementById("reviewsNext");
  const dotsWrap = document.getElementById("reviewsDots");
  const cards = () => [...track.querySelectorAll(".rv-card")];

  dotsWrap.innerHTML = list.map((_, i) =>
    `<button type="button" class="rv-dot${i === 0 ? " active" : ""}" data-i="${i}" aria-label="Review ${i + 1} of ${list.length}"></button>`
  ).join("");

  function scrollToCard(i) {
    const card = cards()[i];
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest(".rv-dot");
    if (dot) scrollToCard(Number(dot.dataset.i));
  });

  function currentIndex() {
    const all = cards();
    let closest = 0, min = Infinity;
    all.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (d < min) { min = d; closest = i; }
    });
    return closest;
  }

  function syncNav() {
    const max = track.scrollWidth - track.clientWidth - 2;
    const idx = currentIndex();
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max;
    dotsWrap.querySelectorAll(".rv-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
    const overflowing = track.scrollWidth > track.clientWidth + 2;
    if (prev) prev.hidden = !overflowing;
    if (next) next.hidden = !overflowing;
    dotsWrap.hidden = list.length < 2;
  }

  prev?.addEventListener("click", () => scrollToCard(Math.max(0, currentIndex() - 1)));
  next?.addEventListener("click", () => scrollToCard(Math.min(list.length - 1, currentIndex() + 1)));
  track.addEventListener("scroll", syncNav, { passive: true });
  window.addEventListener("resize", syncNav);
  syncNav();
}

/* ---------- Mobile sticky action bar (Call + WhatsApp, every page) ---------- */
function renderMobileActionBar() {
  const bar = document.getElementById("mobileActionBar");
  if (!bar) return;

  const waLink = `https://wa.me/${business.whatsapp}`;
  const telHref = `tel:${business.phone.replace(/\s+/g, "")}`;

  bar.innerHTML = `
    <a href="${telHref}" class="mab-btn mab-call">${icons.phone}Call Now</a>
    <a href="${waLink}" target="_blank" rel="noopener" class="mab-btn mab-whatsapp">${icons.chat}WhatsApp Us</a>`;

  const floatBtn = document.getElementById("floatWhatsapp");
  if (floatBtn)
    floatBtn.addEventListener("click", () => window.open(waLink, "_blank"));
}
