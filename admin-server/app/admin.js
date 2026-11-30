/* =========================================================
   PERFECT PRINTERS — LOCAL EDITOR
   ---------------------------------------------------------
   Every "Save" here is an HTTP call that rewrites a real file
   in the project folder. Nothing is kept in localStorage and
   there is no database: what you see is read from js/data.js
   and the HTML pages each time the panel loads.
   ========================================================= */

"use strict";

/* ---------------- tiny helpers ---------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clone = (v) => JSON.parse(JSON.stringify(v));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function h(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function bytes(n) {
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return Math.round(n / 1024) + " KB";
  return (n / 1048576).toFixed(1) + " MB";
}

function slugify(s) {
  return String(s).toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
  pages: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13H5z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 18.1l-5.9 3.2 1.2-6.6L2.5 10l6.6-.9z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3.2 3.2 0 0 1 0 5M18 20a6 6 0 0 0-2-4.5"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5.5-5.5L4 21"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
  steps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 18h4v-4M10 14h4v-4M16 10h4V6"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.7-.8 1.2v.4M12 17h.01"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.9 2.3z"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.4-3 8.3-7 9-4-.7-7-4.6-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 8v5M12 16h.01"/><circle cx="12" cy="12" r="9"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 7V5h4v2M6 7l1 13h10l1-13"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11l4 4v12H5z"/><path d="M8 4v5h7M8 20v-6h8v6"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M8 8l4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  branch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="6" cy="5" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 7.4v9.2M18 11.4c0 3-3 4-6 4.6"/></svg>',
  cursor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5.5 15 2-6.2L20 9.5z"/><path d="m14.5 14.5 5 5"/></svg>',
};

/* ---------------- network ---------------- */
async function api(path, options = {}) {
  const res = await fetch("/api" + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  let payload;
  try { payload = await res.json(); }
  catch { throw new Error("The admin server returned something unreadable."); }
  if (!res.ok || payload.ok === false) {
    const err = new Error(payload.error || "Request failed (" + res.status + ")");
    err.payload = payload;
    throw err;
  }
  return payload;
}

/* ---------------- toasts ---------------- */
function toast(title, sub, kind = "ok") {
  const box = document.createElement("div");
  box.className = "toast " + kind;
  box.innerHTML =
    '<span class="toast-icon">' + (kind === "ok" ? ICON.check : ICON.alert) + "</span>" +
    '<span><span class="toast-title">' + h(title) + "</span>" +
    (sub ? '<span class="toast-sub">' + h(sub) + "</span>" : "") + "</span>";
  $("#toasts").appendChild(box);
  setTimeout(() => {
    box.classList.add("out");
    setTimeout(() => box.remove(), 220);
  }, kind === "err" ? 6500 : 3800);
}

/* Reports the exact files the server said it wrote. */
function reportSave(result) {
  toast(result.message || "Saved", (result.files || []).join(", "));
}

/* ---------------- modal ---------------- */
let modalOnClose = null;
function openModal(title, bodyHTML, footHTML, onMount) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = bodyHTML;
  $("#modalFoot").innerHTML = footHTML || "";
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  if (onMount) onMount($("#modalBody"), $("#modalFoot"));
}
function closeModal() {
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  if (modalOnClose) { const fn = modalOnClose; modalOnClose = null; fn(); }
}
$("#modal").addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#modal").hidden) closeModal();
});

function confirmAction({ title, message, danger, confirmLabel }) {
  return new Promise((resolve) => {
    let settled = false;
    modalOnClose = () => { if (!settled) resolve(false); };
    openModal(
      title,
      '<p style="font-size:13.5px;color:var(--ink-2);max-width:56ch">' + message + "</p>",
      '<button class="btn" data-close>Cancel</button>' +
      '<button class="btn ' + (danger ? "btn-solid-danger" : "btn-primary") + '" id="confirmYes">' +
      h(confirmLabel || "Confirm") + "</button>",
      (body, foot) => {
        $("#confirmYes", foot).addEventListener("click", () => {
          settled = true;
          closeModal();
          resolve(true);
        });
      }
    );
  });
}

/* =========================================================
   SCHEMAS — derived from the real shapes in js/data.js
   ========================================================= */
const SCHEMAS = {
  services: {
    label: "Services", singular: "service", icon: ICON.grid,
    group: "Content",
    note: "These power services.html, the homepage preview and every <code>service-detail.html?slug=…</code> page.",
    title: (s) => s.title, sub: (s) => s.category, thumb: (s) => s.img,
    flag: (s) => (s.featured ? { text: "Featured" } : null),
    fields: [
      { k: "title", t: "text", label: "Service name", required: true },
      { k: "slug", t: "slug", label: "URL slug", from: "title",
        help: "Used by service-detail.html?slug=… — changing it breaks any existing link to this service." },
      { k: "category", t: "text", label: "Category" },
      { k: "desc", t: "textarea", label: "Short description", help: "Shown on the service card and at the top of the detail page." },
      { k: "icon", t: "icon", label: "Icon" },
      { k: "img", t: "image", label: "Card image" },
      { k: "alt", t: "text", label: "Image alt text", help: "Describes the image for screen readers and search engines." },
      { k: "featured", t: "bool", label: "Featured", on: "Marked as featured", off: "Not featured" },
      { k: "tags", t: "list", label: "Tags" },
      { k: "details", t: "list", label: "Feature points", help: "The ticked list on the service detail page." },
      { k: "gallery", t: "images", label: "Sample work gallery" },
    ],
    blank: () => ({
      title: "New service", slug: "new-service", category: "", desc: "",
      icon: "custom", img: "", featured: false, tags: [], details: [], gallery: [], alt: "",
    }),
  },

  portfolio: {
    label: "Our Work", singular: "project", icon: ICON.image,
    group: "Content",
    note: "One array behind both the homepage preview and the filterable grid on work.html. The first image is the tile; the rest open in the lightbox.",
    title: (p) => p.title, sub: (p) => (p.categories || []).join(" · "), thumb: (p) => (p.images || [])[0],
    fields: [
      { k: "title", t: "text", label: "Project name", required: true },
      { k: "categories", t: "list", label: "Categories", help: "Each distinct value becomes a filter button on work.html." },
      { k: "desc", t: "textarea", label: "Description" },
      { k: "images", t: "images", label: "Images", help: "The first image is the grid tile. Drag to reorder." },
    ],
    blank: () => ({ title: "New project", categories: ["Print"], desc: "", images: [] }),
  },

  reviews: {
    label: "Reviews", singular: "review", icon: ICON.star,
    group: "Content",
    note: "The star average, total and rating breakdown on the homepage are all calculated from this list. A review with visibility off stays in the file but not on the site.",
    title: (r) => r.name, sub: (r) => (r.rating || 0) + "★ · " + (r.source || "—") + " · " + (r.date || ""),
    thumb: (r) => r.photo,
    flag: (r) => (r.visible === false ? { text: "Hidden", off: true } : null),
    fields: [
      { k: "name", t: "text", label: "Reviewer name", required: true },
      { k: "rating", t: "rating", label: "Rating" },
      { k: "text", t: "textarea", label: "Review", help: "Paste it in the customer's own words. Don't write reviews on their behalf." },
      { k: "date", t: "date", label: "Date received", help: "Shown on the card as \"2 months ago\"." },
      { k: "source", t: "select", label: "Where it came from", options: ["Google", "Facebook", "WhatsApp", "Walk-in"] },
      { k: "photo", t: "image", label: "Reviewer photo", help: "Optional. Without one, the card shows their initials." },
      { k: "visible", t: "bool", label: "Visibility", on: "Showing on the site", off: "Hidden from the site" },
    ],
    blank: () => ({
      name: "", rating: 5, text: "", date: new Date().toISOString().slice(0, 10),
      source: "Google", photo: "", visible: true,
    }),
  },

  team: {
    label: "Team", singular: "team member", icon: ICON.users,
    group: "Content",
    note: "Shown on team.html. Without a photo the card falls back to an initials avatar, so there's never a broken image.",
    title: (m) => m.name, sub: (m) => (m.positions || []).join(", "), thumb: (m) => m.photo,
    fields: [
      { k: "name", t: "text", label: "Full name", required: true },
      { k: "positions", t: "list", label: "Roles", help: "The first role shows on the card; all of them show in the profile." },
      { k: "description", t: "textarea", label: "Short bio" },
      { k: "email", t: "text", label: "Email", help: "Leave empty to hide the Email button on their profile." },
      { k: "photo", t: "image", label: "Photo" },
    ],
    blank: () => ({ name: "", photo: "", positions: [], description: "", email: "" }),
  },

  whyUs: {
    label: "Why choose us", singular: "reason", icon: ICON.spark,
    group: "Site sections",
    note: "The six-card grid on the homepage and about.html.",
    title: (w) => w.title, sub: (w) => w.desc,
    fields: [
      { k: "title", t: "text", label: "Heading", required: true },
      { k: "desc", t: "textarea", label: "Description" },
      { k: "icon", t: "icon", label: "Icon" },
    ],
    blank: () => ({ title: "New reason", desc: "", icon: "quality" }),
  },

  process: {
    label: "How we work", singular: "step", icon: ICON.steps,
    group: "Site sections",
    note: "The numbered steps on the homepage. Reorder them here and renumber the labels to match.",
    title: (p) => p.num + " · " + p.title, sub: (p) => p.desc,
    fields: [
      { k: "num", t: "text", label: "Step number", help: "Shown as-is, e.g. 01." },
      { k: "title", t: "text", label: "Step name", required: true },
      { k: "desc", t: "textarea", label: "Description" },
    ],
    blank: (list) => ({
      num: String(list.length + 1).padStart(2, "0"), title: "New step", desc: "",
    }),
  },

  faqs: {
    label: "FAQ", singular: "question", icon: ICON.help,
    group: "Site sections",
    note: "The accordion at the bottom of contact.html.",
    title: (f) => f.q, sub: (f) => f.a,
    fields: [
      { k: "q", t: "text", label: "Question", required: true },
      { k: "a", t: "textarea", label: "Answer" },
    ],
    blank: () => ({ q: "New question", a: "" }),
  },
};

const BUSINESS_FIELDS = [
  { k: "brand", label: "Brand name" },
  { k: "name", label: "Tagline / legal name" },
  { k: "phone", label: "Phone", help: "Also becomes the tel: link in the navbar and mobile bar." },
  { k: "email", label: "Email" },
  { k: "address", label: "Address" },
  { k: "whatsapp", label: "WhatsApp number", help: "Digits only with country code, e.g. 9779815111576." },
  { k: "facebook", label: "Facebook URL" },
  { k: "instagram", label: "Instagram URL" },
  { k: "tiktok", label: "TikTok URL" },
  { k: "youtube", label: "YouTube URL" },
  { k: "messenger", label: "Messenger URL" },
  { k: "maps", label: "Google Maps link" },
  { k: "googleReview", label: "Google review link", help: "The \"Write a review\" button on the reviews widget points here." },
];

/* The navbar button and the mobile bottom-bar button repeat on
   every page. Editing them here (rather than per-page) changes
   all copies at once — see siteActions in js/data.js. */
const SITE_ACTIONS_FIELDS = [
  { k: "navCtaText", label: "Navbar button — text", help: "The button in the top navigation bar, shown on desktop." },
  { k: "navCtaHref", label: "Navbar button — link", type: "link",
    help: "Where it goes. A phone number: tel:+9779815111576 · An email: mailto:you@example.com · A page: contact.html · A full link: https://…" },
  { k: "mobileCtaText", label: "Mobile bar button — text", help: "The button pinned to the bottom of the screen on phones." },
  { k: "mobileCtaHref", label: "Mobile bar button — link", type: "link", help: "Same options as the navbar link above." },
];

/* =========================================================
   STATE
   ========================================================= */
const state = {
  data: null,
  view: "overview",
  draft: {},      // working copies, per collection
  original: {},   // last-known-on-disk copies
  sel: {},        // selected index per collection
  objDraft: {},   // working copies of object-shaped config (reviewsConfig)
  objOriginal: {},
  editing: false, // mobile: list vs form
  pageDraft: {},
  pageOriginal: {},
  mediaQuery: "",
  mediaFolder: "",
};

function dirtyCollection(name) {
  return state.draft[name] && !same(state.draft[name], state.original[name]);
}
function dirtyPage(file) {
  return state.pageDraft[file] && !same(state.pageDraft[file], state.pageOriginal[file]);
}
function dirtyObject(name) {
  return state.objDraft[name] && !same(state.objDraft[name], state.objOriginal[name]);
}
function anyDirty() {
  return Object.keys(SCHEMAS).some(dirtyCollection) ||
    dirtyCollection("business") ||
    Object.keys(state.pageDraft).some(dirtyPage) ||
    Object.keys(state.objDraft).some(dirtyObject);
}

window.addEventListener("beforeunload", (e) => {
  if (anyDirty()) { e.preventDefault(); e.returnValue = ""; }
});

/* =========================================================
   NAVIGATION
   ========================================================= */
const NAV = [
  { group: null, items: [{ id: "overview", label: "Overview", icon: ICON.home }] },
  {
    group: "Content",
    items: [
      { id: "pages", label: "Page text", icon: ICON.pages },
      { id: "services", label: "Services", icon: ICON.grid },
      { id: "portfolio", label: "Our Work", icon: ICON.image },
      { id: "reviews", label: "Reviews", icon: ICON.star },
      { id: "team", label: "Team", icon: ICON.users },
    ],
  },
  {
    group: "Site sections",
    items: [
      { id: "whyUs", label: "Why choose us", icon: ICON.spark },
      { id: "process", label: "How we work", icon: ICON.steps },
      { id: "faqs", label: "FAQ", icon: ICON.help },
      { id: "business", label: "Contact details", icon: ICON.phone },
      { id: "actions", label: "Site actions", icon: ICON.cursor },
    ],
  },
  {
    group: "Assets & tools",
    items: [
      { id: "media", label: "Media", icon: ICON.image },
      { id: "source", label: "Source files", icon: ICON.code },
      { id: "safety", label: "Git & backup", icon: ICON.branch },
    ],
  },
];

function renderNav() {
  $("#nav").innerHTML = NAV.map((section) => {
    const items = section.items.map((item) => {
      const count = SCHEMAS[item.id] && state.draft[item.id] ? state.draft[item.id].length
        : item.id === "media" ? state.data.media.length
        : item.id === "pages" ? state.data.pages.length : null;
      const isDirty = SCHEMAS[item.id] ? dirtyCollection(item.id)
        : item.id === "business" ? dirtyCollection("business")
        : item.id === "actions" ? dirtyObject("siteActions")
        : item.id === "pages" ? Object.keys(state.pageDraft).some(dirtyPage) : false;
      return '<button class="nav-item' + (state.view === item.id ? " active" : "") +
        '" data-view="' + item.id + '">' + item.icon +
        "<span>" + h(item.label) + "</span>" +
        (isDirty ? '<span class="dot" title="Unsaved changes"></span>'
          : count !== null ? '<span class="nav-count">' + count + "</span>" : "") +
        "</button>";
    }).join("");
    return '<div class="nav-group">' +
      (section.group ? '<p class="nav-group-label">' + h(section.group) + "</p>" : "") +
      items + "</div>";
  }).join("");

  $$("#nav .nav-item").forEach((btn) => {
    btn.addEventListener("click", () => go(btn.dataset.view));
  });
}

function go(view) {
  state.view = view;
  state.editing = false;
  closeDrawer();
  renderNav();
  render();
  $("#content").scrollTo?.({ top: 0 });
  window.scrollTo({ top: 0 });
}

/* drawer (mobile) */
function openDrawer() {
  $("#shell").classList.add("drawer-open");
  $("#drawerScrim").hidden = false;
}
function closeDrawer() {
  $("#shell").classList.remove("drawer-open");
  $("#drawerScrim").hidden = true;
}
$("#menuBtn").addEventListener("click", openDrawer);
$("#drawerClose").addEventListener("click", closeDrawer);
$("#drawerScrim").addEventListener("click", closeDrawer);

/* =========================================================
   FIELD RENDERERS
   Each returns HTML and registers its own behaviour on mount.
   ========================================================= */
function fieldHTML(def, value, id) {
  const label = '<label class="field-label" for="' + id + '">' + h(def.label || def.k) +
    '<span class="field-key">' + h(def.k) + "</span>" +
    (def.t === "link" || def.type === "link" ? '<span class="field-badge">Action</span>' : "") +
    "</label>";
  const help = def.help ? '<p class="field-help">' + def.help + "</p>" : "";
  let control = "";

  switch (def.t) {
    case "textarea":
      control = '<textarea class="textarea" id="' + id + '">' + h(value || "") + "</textarea>";
      break;
    case "bool":
      control = '<label class="switch"><input type="checkbox" id="' + id + '"' +
        (value !== false ? " checked" : "") + '><span class="switch-track"></span>' +
        '<span class="switch-text">' + h(value !== false ? (def.on || "On") : (def.off || "Off")) + "</span></label>";
      break;
    case "select":
      control = '<select class="select" id="' + id + '">' +
        def.options.map((o) => '<option' + (o === value ? " selected" : "") + ">" + h(o) + "</option>").join("") +
        "</select>";
      break;
    case "date":
      control = '<input class="input" type="date" id="' + id + '" value="' + h(value || "") + '">';
      break;
    case "rating":
      control = ratingHTML(value, id);
      break;
    case "icon":
      control = iconPickerHTML(value, id);
      break;
    case "image":
      control = imageFieldHTML(value, id);
      break;
    case "images":
      control = imagesFieldHTML(value || [], id);
      break;
    case "list":
      control = listFieldHTML(value || [], id);
      break;
    case "slug":
    case "text":
    default:
      control = '<input class="input" type="text" id="' + id + '" value="' + h(value || "") + '">';
  }
  return '<div class="field" data-field="' + h(def.k) + '">' + label + control + help + "</div>";
}

function ratingHTML(value, id) {
  const v = Number(value) || 0;
  const star = '<svg viewBox="0 0 24 24"><path d="m12 2 2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.1l-5.9 3.2 1.2-6.6L2.5 9l6.6-.9z"/></svg>';
  return '<div class="rating-input" id="' + id + '" data-value="' + v + '">' +
    [1, 2, 3, 4, 5].map((n) =>
      '<button type="button" class="rating-star' + (n <= v ? " on" : "") +
      '" data-star="' + n + '" aria-label="' + n + ' star' + (n === 1 ? "" : "s") + '">' + star + "</button>"
    ).join("") +
    '<span class="rating-value">' + v + " of 5</span></div>";
}

function iconPickerHTML(value, id) {
  return '<div class="icon-picker" id="' + id + '">' +
    state.data.iconNames.map((name) =>
      '<button type="button" class="icon-opt' + (name === value ? " active" : "") +
      '" data-icon="' + h(name) + '" title="' + h(name) + '">' +
      '<span class="icon-slot" data-name="' + h(name) + '"></span><span>' + h(name) + "</span></button>"
    ).join("") + "</div>";
}

function imageFieldHTML(value, id) {
  return '<div class="img-field" id="' + id + '" data-path="' + h(value || "") + '">' +
    '<div class="img-preview">' +
    (value ? '<img src="/site/' + encodeURI(value) + '" alt="">'
      : '<p class="img-empty">No image yet.<br>Drop a file here, or choose one from your media.</p>') +
    "</div>" +
    '<div class="img-bar">' +
    '<span class="img-path">' + (value ? h(value) : "—") + "</span>" +
    '<button type="button" class="btn btn-sm" data-act="pick">Choose</button>' +
    '<button type="button" class="btn btn-sm" data-act="upload">Upload</button>' +
    (value ? '<button type="button" class="btn btn-sm btn-danger" data-act="clear">Remove</button>' : "") +
    "</div></div>";
}

function imagesFieldHTML(list, id) {
  const cells = list.map((p, i) =>
    '<div class="strip-cell' + (i === 0 ? " first" : "") + '" draggable="true" data-i="' + i + '">' +
    '<img src="/site/' + encodeURI(p) + '" alt="" loading="lazy">' +
    '<button type="button" class="strip-x" data-remove="' + i + '" aria-label="Remove image ' + (i + 1) + '">&times;</button>' +
    '<span class="strip-n">' + (i + 1) + "</span></div>"
  ).join("");
  return '<div class="images-field" id="' + id + '">' +
    (list.length ? '<div class="img-strip">' + cells + "</div>" : "") +
    '<div class="dropzone" data-drop>Drop images here, or ' +
    '<button type="button" class="btn btn-sm" data-act="pick">choose from media</button> ' +
    '<button type="button" class="btn btn-sm" data-act="upload">upload</button></div></div>';
}

function listFieldHTML(list, id) {
  const rows = list.map((v, i) =>
    '<div class="strlist-row"><input class="input" type="text" value="' + h(v) + '" data-i="' + i + '">' +
    '<button type="button" class="icon-btn" data-remove="' + i + '" aria-label="Remove">' + ICON.trash + "</button></div>"
  ).join("");
  return '<div class="strlist" id="' + id + '">' + rows +
    '<div><button type="button" class="btn btn-sm" data-add>' + ICON.plus + "Add</button></div></div>";
}

/* Mount behaviour for a rendered form. `get`/`set` read and write
   the draft object so every keystroke is reflected immediately. */
function mountFields(root, defs, obj, onChange) {
  // inline SVG previews for the icon picker
  $$(".icon-slot", root).forEach((slot) => {
    slot.innerHTML = state.data.iconSvg[slot.dataset.name] || "";
  });

  defs.forEach((def) => {
    const wrap = $('[data-field="' + def.k + '"]', root);
    if (!wrap) return;
    const id = wrap.querySelector("[id]")?.id;
    const node = id ? $("#" + CSS.escape(id), wrap) : null;

    const commit = (value) => { obj[def.k] = value; onChange(def.k); };

    if (def.t === "bool") {
      node.addEventListener("change", () => {
        commit(node.checked);
        node.parentElement.querySelector(".switch-text").textContent =
          node.checked ? (def.on || "On") : (def.off || "Off");
      });
      return;
    }
    if (def.t === "rating") {
      $$(".rating-star", node).forEach((btn) => {
        btn.addEventListener("click", () => {
          const n = Number(btn.dataset.star);
          commit(n);
          $$(".rating-star", node).forEach((s) => s.classList.toggle("on", Number(s.dataset.star) <= n));
          $(".rating-value", node).textContent = n + " of 5";
        });
      });
      return;
    }
    if (def.t === "icon") {
      $$(".icon-opt", node).forEach((btn) => {
        btn.addEventListener("click", () => {
          commit(btn.dataset.icon);
          $$(".icon-opt", node).forEach((o) => o.classList.toggle("active", o === btn));
        });
      });
      return;
    }
    if (def.t === "image") {
      const refresh = (path) => {
        wrap.innerHTML = '<label class="field-label">' + h(def.label || def.k) +
          '<span class="field-key">' + h(def.k) + "</span></label>" +
          imageFieldHTML(path, id) + (def.help ? '<p class="field-help">' + def.help + "</p>" : "");
        mountFields(wrap.parentElement === root ? root : wrap, [def], obj, onChange);
      };
      const setPath = (p) => { commit(p); refresh(p); };
      $('[data-act="pick"]', node)?.addEventListener("click", () =>
        pickFromMedia((p) => setPath(p)));
      $('[data-act="upload"]', node)?.addEventListener("click", () =>
        uploadFiles().then((paths) => { if (paths[0]) setPath(paths[0]); }));
      $('[data-act="clear"]', node)?.addEventListener("click", () => setPath(""));
      enableDrop(node, (paths) => { if (paths[0]) setPath(paths[0]); });
      return;
    }
    if (def.t === "images") {
      const refresh = () => {
        wrap.innerHTML = '<label class="field-label">' + h(def.label || def.k) +
          '<span class="field-key">' + h(def.k) + "</span></label>" +
          imagesFieldHTML(obj[def.k] || [], id) + (def.help ? '<p class="field-help">' + def.help + "</p>" : "");
        mountFields(root, [def], obj, onChange);
      };
      const add = (paths) => {
        obj[def.k] = [...(obj[def.k] || []), ...paths];
        onChange(def.k); refresh();
      };
      $('[data-act="pick"]', node)?.addEventListener("click", () =>
        pickFromMedia((p) => add([p]), { multiple: true }));
      $('[data-act="upload"]', node)?.addEventListener("click", () =>
        uploadFiles({ multiple: true }).then((paths) => paths.length && add(paths)));
      $$("[data-remove]", node).forEach((btn) => {
        btn.addEventListener("click", () => {
          obj[def.k].splice(Number(btn.dataset.remove), 1);
          onChange(def.k); refresh();
        });
      });
      enableDrop($("[data-drop]", node), (paths) => paths.length && add(paths));
      enableReorder(node, ".strip-cell", (from, to) => {
        const arr = obj[def.k];
        arr.splice(to, 0, arr.splice(from, 1)[0]);
        onChange(def.k); refresh();
      });
      return;
    }
    if (def.t === "list") {
      const refresh = () => {
        wrap.innerHTML = '<label class="field-label">' + h(def.label || def.k) +
          '<span class="field-key">' + h(def.k) + "</span></label>" +
          listFieldHTML(obj[def.k] || [], id) + (def.help ? '<p class="field-help">' + def.help + "</p>" : "");
        mountFields(root, [def], obj, onChange);
      };
      $$("input", node).forEach((input) => {
        input.addEventListener("input", () => {
          obj[def.k][Number(input.dataset.i)] = input.value;
          onChange(def.k);
        });
      });
      $$("[data-remove]", node).forEach((btn) => {
        btn.addEventListener("click", () => {
          obj[def.k].splice(Number(btn.dataset.remove), 1);
          onChange(def.k); refresh();
        });
      });
      $("[data-add]", node)?.addEventListener("click", () => {
        obj[def.k] = [...(obj[def.k] || []), ""];
        onChange(def.k); refresh();
        $$("input", $("#" + CSS.escape(id))).pop()?.focus();
      });
      return;
    }

    // plain text / textarea / select / date / slug
    node.addEventListener("input", () => {
      commit(def.t === "slug" ? slugify(node.value) : node.value);
      if (def.t === "slug" && node.value !== obj[def.k]) node.value = obj[def.k];
    });
    node.addEventListener("change", () => commit(node.value));
  });
}

/* ---------------- drag helpers ---------------- */
function enableReorder(root, selector, onMove) {
  let fromIndex = null;
  $$(selector, root).forEach((el) => {
    el.addEventListener("dragstart", (e) => {
      fromIndex = Number(el.dataset.i);
      el.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(fromIndex));
    });
    el.addEventListener("dragend", () => {
      el.classList.remove("dragging");
      $$(selector, root).forEach((x) => x.classList.remove("drop-target"));
    });
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.classList.add("drop-target");
    });
    el.addEventListener("dragleave", () => el.classList.remove("drop-target"));
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const to = Number(el.dataset.i);
      if (fromIndex !== null && fromIndex !== to) onMove(fromIndex, to);
      fromIndex = null;
    });
  });
}

function enableDrop(zone, onFiles) {
  if (!zone) return;
  const stop = (e) => { e.preventDefault(); e.stopPropagation(); };
  ["dragenter", "dragover"].forEach((ev) =>
    zone.addEventListener(ev, (e) => { stop(e); zone.classList.add("over"); }));
  ["dragleave", "drop"].forEach((ev) =>
    zone.addEventListener(ev, (e) => { stop(e); zone.classList.remove("over"); }));
  zone.addEventListener("drop", async (e) => {
    const files = [...(e.dataTransfer?.files || [])].filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const paths = await sendUploads(files);
    onFiles(paths);
  });
}

/* ---------------- uploads ---------------- */
function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read " + file.name));
    reader.readAsDataURL(file);
  });
}

async function sendUploads(files, folder) {
  try {
    const payload = [];
    for (const f of files) payload.push({ name: f.name, data: await readAsBase64(f) });
    const res = await api("/media/upload", {
      method: "POST",
      body: { folder: folder || state.data.uploadFolder, files: payload },
    });
    reportSave(res);
    await refreshMedia();
    return res.files;
  } catch (err) {
    toast("Upload failed", err.message, "err");
    return [];
  }
}

function uploadFiles({ multiple } = {}) {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = !!multiple;
    input.addEventListener("change", async () => {
      const files = [...input.files];
      resolve(files.length ? await sendUploads(files) : []);
    });
    input.click();
  });
}

async function refreshMedia() {
  const res = await api("/media");
  state.data.media = res.items;
  state.data.mediaFolders = res.folders;
  if (state.view === "media") render();
}

/* ---------------- media picker modal ---------------- */
function pickFromMedia(onPick, { multiple } = {}) {
  const grid = (query) => {
    const items = state.data.media.filter((m) =>
      !query || m.path.toLowerCase().includes(query.toLowerCase()));
    if (!items.length) {
      return '<div class="empty"><h3>Nothing matches</h3><p>No image in the project matches that search. Try a different word, or upload a new file.</p></div>';
    }
    return '<div class="media-grid">' + items.map((m) =>
      '<button class="media-cell" data-path="' + h(m.path) + '">' +
      '<span class="media-thumb"><img src="/site/' + encodeURI(m.path) + '" alt="" loading="lazy"></span>' +
      '<span class="media-meta"><span class="media-name">' + h(m.name) + "</span>" +
      '<span class="media-sub">' + (m.width ? m.width + "×" + m.height : bytes(m.bytes)) + "</span></span></button>"
    ).join("") + "</div>";
  };

  openModal(
    "Choose an image",
    '<div class="media-toolbar"><input class="search" id="pickSearch" placeholder="Search images by name or folder…" style="max-width:320px">' +
    '<button class="btn" id="pickUpload">' + ICON.upload + "Upload new</button></div>" +
    '<div id="pickGrid">' + grid("") + "</div>",
    multiple ? '<button class="btn" data-close>Done</button>' : "",
    (body) => {
      const bind = () => {
        $$(".media-cell", body).forEach((cell) => {
          cell.addEventListener("click", () => {
            onPick(cell.dataset.path);
            if (multiple) cell.classList.add("selected");
            else closeModal();
          });
        });
      };
      bind();
      $("#pickSearch", body).addEventListener("input", (e) => {
        $("#pickGrid", body).innerHTML = grid(e.target.value);
        bind();
      });
      $("#pickUpload", body).addEventListener("click", async () => {
        const paths = await uploadFiles({ multiple: true });
        if (!paths.length) return;
        paths.forEach(onPick);
        if (multiple) { $("#pickGrid", body).innerHTML = grid($("#pickSearch", body).value); bind(); }
        else closeModal();
      });
    }
  );
}

/* =========================================================
   VIEWS
   ========================================================= */
function setTopbar(title, sub, actionsHTML) {
  $("#viewTitle").textContent = title;
  $("#viewSub").textContent = sub || "";
  $("#topbarActions").innerHTML =
    '<a class="btn" href="/site/index.html" target="_blank" rel="noopener">' +
    ICON.external + '<span class="btn-label">Open website</span></a>' + (actionsHTML || "");
}

function saveStateHTML(isDirty) {
  return isDirty
    ? '<span class="save-state dirty"><span class="dot"></span>Unsaved changes</span>'
    : '<span class="save-state clean"><span class="dot"></span>Saved to disk</span>';
}

function render() {
  const view = state.view;
  if (view === "overview") return viewOverview();
  if (view === "pages") return viewPages();
  if (view === "business") return viewBusiness();
  if (view === "actions") return viewSiteActions();
  if (view === "media") return viewMedia();
  if (view === "source") return viewSource();
  if (view === "safety") return viewSafety();
  if (SCHEMAS[view]) return viewCollection(view);
}

/* ---------------- overview ---------------- */
function viewOverview() {
  setTopbar("Overview", "Editing " + state.data.root);
  const counts = [
    { id: "services", label: "Services", n: state.draft.services.length },
    { id: "portfolio", label: "Work projects", n: state.draft.portfolio.length },
    { id: "reviews", label: "Reviews", n: state.draft.reviews.length },
    { id: "team", label: "Team members", n: state.draft.team.length },
    { id: "faqs", label: "FAQ entries", n: state.draft.faqs.length },
    { id: "media", label: "Images", n: state.data.media.length },
  ];
  const fieldCount = state.data.pages.reduce((n, p) => n + p.fields.length, 0);
  const unused = state.data.media.filter((m) => m.refCount === 0).length;
  const visibleReviews = state.draft.reviews.filter((r) => r.visible !== false).length;

  $("#content").innerHTML =
    '<div class="stat-grid">' + counts.map((c) =>
      '<button class="stat" data-view="' + c.id + '"><span class="stat-num">' + c.n +
      '</span><span class="stat-label">' + c.label + "</span></button>").join("") + "</div>" +

    '<div class="two-col">' +
    '<section class="panel"><div class="panel-head"><h2>How this works</h2></div>' +
    '<div class="panel-body"><p class="section-note">' +
    "Every save here rewrites a real file in your project — usually <code>js/data.js</code> or one of the HTML pages. " +
    "There is no database and nothing is stored in the browser. When you're happy, commit the changes with git as usual." +
    "</p>" +
    '<div class="file-rows">' +
    '<div class="file-row"><span class="file-tag">data</span>js/data.js</div>' +
    '<div class="file-row"><span class="file-tag">text</span>' + state.data.pages.length + " HTML pages · " + fieldCount + " editable fields</div>" +
    '<div class="file-row"><span class="file-tag">media</span>' + state.data.uploadFolder + "/ · uploads land here</div>" +
    "</div></div></section>" +

    '<section class="panel"><div class="panel-head"><h2>Worth a look</h2></div>' +
    '<div class="panel-body"><div class="file-rows">' +
    '<div class="file-row"><span class="file-tag' + (visibleReviews ? "" : " new") + '">reviews</span>' +
    (visibleReviews
      ? visibleReviews + " showing on the homepage"
      : "None visible yet — the section stays hidden") + "</div>" +
    '<div class="file-row"><span class="file-tag">images</span>' + unused + " not referenced anywhere</div>" +
    '<div class="file-row"><span class="file-tag">team</span>' +
    (state.draft.team.some((m) => /demo|placeholder/i.test(m.name))
      ? "Still has placeholder profiles" : "All profiles look real") + "</div>" +
    "</div></div></section></div>";

  $$(".stat", $("#content")).forEach((b) => b.addEventListener("click", () => go(b.dataset.view)));
}

/* ---------- live Google reviews config (reviewsConfig) ---------- */
function reviewsConfigHTML() {
  const cfg = state.objDraft.reviewsConfig;
  const isDirty = dirtyObject("reviewsConfig");
  const live = !!(cfg.placeId && cfg.apiKey);
  return '<section class="panel" id="reviewsConfigPanel" style="margin-bottom:20px">' +
    '<div class="panel-head"><h2>Live Google Reviews</h2>' +
    '<p>' + (live ? "Configured — the homepage will try to fetch live data." : "Not configured — showing saved reviews only.") + "</p>" +
    '<span class="spacer"></span>' +
    (isDirty ? '<span class="save-state dirty"><span class="dot"></span>Unsaved</span>' : "") +
    '<button class="btn btn-sm btn-primary" id="saveReviewsConfig"' + (isDirty ? "" : " disabled") + ">Save</button></div>" +
    '<div class="panel-body">' +
    '<p class="section-note" style="margin-bottom:16px">Google\'s API caps live reviews at 5, chosen by Google — not by this ' +
    "site. The star rating and review count are genuinely live; the rest of the carousel below is filled from the " +
    "reviews list. Leave Place ID or API key empty to skip live fetching entirely.</p>" +
    '<div class="field-row">' +
    '<div class="field"><label class="field-label" for="cfgPlaceId">Place ID</label>' +
    '<input class="input" id="cfgPlaceId" value="' + h(cfg.placeId || "") + '" placeholder="e.g. ChIJ...">' +
    '<p class="field-help">Find it with Google\'s <a href="https://developers.google.com/maps/documentation/places/web-service/place-id" target="_blank" rel="noopener">Place ID Finder</a> — search your business address.</p></div>' +
    '<div class="field"><label class="field-label" for="cfgApiKey">Maps JavaScript API key</label>' +
    '<input class="input" id="cfgApiKey" type="password" value="' + h(cfg.apiKey || "") + '" placeholder="AIza…">' +
    '<p class="field-help">From Google Cloud Console, with the Places API enabled and billing on. <strong>Restrict it to your real domain</strong> (HTTP referrer) before publishing.</p></div>' +
    "</div>" +
    '<div class="field-row">' +
    '<div class="field"><label class="field-label" for="cfgMinRating">Minimum rating shown</label>' +
    '<select class="select" id="cfgMinRating">' +
    [1, 2, 3, 4, 5].map((n) => '<option value="' + n + '"' + (Number(cfg.minRating) === n ? " selected" : "") + ">" + n + " star" + (n === 1 ? "" : "s") + " and up</option>").join("") +
    "</select><p class=\"field-help\">Applies to live Google reviews and your own saved reviews alike.</p></div>" +
    '<div class="field"><label class="field-label" for="cfgReviewsUrl">"Review us on Google" link</label>' +
    '<input class="input" id="cfgReviewsUrl" value="' + h(cfg.reviewsUrl || "") + '" placeholder="Leave empty to use the phone/contact Google review link">' +
    "</div></div>" +
    (cfg.hiddenGoogleReviewTimes && cfg.hiddenGoogleReviewTimes.length
      ? '<p class="field-help">' + cfg.hiddenGoogleReviewTimes.length + " live Google review" +
        (cfg.hiddenGoogleReviewTimes.length === 1 ? " is" : "s are") + ' hidden from the carousel. ' +
        '<button type="button" class="btn btn-sm btn-ghost" id="clearHiddenGoogle" style="padding:0;height:auto;text-decoration:underline">Show them again</button></p>'
      : "") +
    "</div></section>";
}

function mountReviewsConfig() {
  const panel = $("#reviewsConfigPanel");
  if (!panel) return;
  const cfg = state.objDraft.reviewsConfig;

  const bind = (id, key, transform) => {
    const el = $("#" + id, panel);
    el.addEventListener("input", () => {
      cfg[key] = transform ? transform(el.value) : el.value;
      refresh();
    });
  };
  bind("cfgPlaceId", "placeId");
  bind("cfgApiKey", "apiKey");
  bind("cfgReviewsUrl", "reviewsUrl");
  $("#cfgMinRating", panel).addEventListener("change", (e) => {
    cfg.minRating = Number(e.target.value);
    refresh();
  });

  $("#clearHiddenGoogle", panel)?.addEventListener("click", () => {
    cfg.hiddenGoogleReviewTimes = [];
    refresh();
  });

  $("#saveReviewsConfig", panel).addEventListener("click", async () => {
    const btn = $("#saveReviewsConfig", panel);
    btn.disabled = true;
    try {
      const res = await api("/object/reviewsConfig", { method: "PUT", body: { value: cfg } });
      state.objOriginal.reviewsConfig = clone(cfg);
      reportSave(res);
      refresh();
    } catch (err) {
      toast("Not saved", err.message, "err");
      btn.disabled = false;
    }
  });

  function refresh() {
    const html = reviewsConfigHTML();
    const fresh = document.createElement("div");
    fresh.innerHTML = html;
    panel.replaceWith(fresh.firstElementChild);
    mountReviewsConfig();
    renderNav();
  }
}

/* ---------------- collection editor ---------------- */
function viewCollection(name) {
  const schema = SCHEMAS[name];
  const list = state.draft[name];
  const isDirty = dirtyCollection(name);

  const bulkButtons = name === "reviews"
    ? '<button class="btn" id="exportReviews" title="Export the current list as a .csv file">' +
      ICON.save + '<span class="btn-label">Export</span></button>' +
      '<button class="btn" id="importReviews" title="Bulk-add reviews from a .csv or .xlsx file">' +
      ICON.upload + '<span class="btn-label">Import</span></button>'
    : "";

  setTopbar(schema.label, list.length + " " + schema.singular + (list.length === 1 ? "" : "s") + " in js/data.js",
    saveStateHTML(isDirty) +
    bulkButtons +
    '<button class="btn" id="addItem">' + ICON.plus + '<span class="btn-label">Add</span></button>' +
    '<button class="btn btn-primary" id="saveColl"' + (isDirty ? "" : " disabled") + ">" +
    ICON.save + '<span class="btn-label">Save</span></button>');

  if (name === "reviews") {
    $("#exportReviews").addEventListener("click", exportReviewsCSV);
    $("#importReviews").addEventListener("click", openBulkImportModal);
  }

  const configPanel = name === "reviews" ? reviewsConfigHTML() : "";

  if (!list.length) {
    $("#content").innerHTML = '<p class="section-note">' + schema.note + "</p>" + configPanel +
      '<div class="panel"><div class="empty"><h3>No ' + h(schema.singular) + "s yet</h3>" +
      "<p>Add the first one and it will be written into <code>js/data.js</code> when you save.</p>" +
      '<button class="btn btn-primary" id="addFirst">' + ICON.plus + "Add a " + h(schema.singular) + "</button></div></div>";
    $("#addFirst").addEventListener("click", addItem);
    $("#addItem").addEventListener("click", addItem);
    $("#saveColl").addEventListener("click", saveCollection);
    if (name === "reviews") mountReviewsConfig();
    return;
  }

  if (state.sel[name] === undefined || state.sel[name] >= list.length) state.sel[name] = 0;

  $("#content").innerHTML =
    '<p class="section-note">' + schema.note + "</p>" + configPanel +
    '<div class="split' + (state.editing ? " editing" : "") + '" id="split">' +
    '<div class="list-panel">' +
    '<div class="list-tools"><input class="search" id="collSearch" placeholder="Search ' + h(schema.label.toLowerCase()) + '…"></div>' +
    '<div class="item-list" id="itemList"></div></div>' +
    '<div class="editor-panel panel" id="editorPanel"></div></div>';

  $("#addItem").addEventListener("click", addItem);
  $("#saveColl").addEventListener("click", saveCollection);
  $("#collSearch").addEventListener("input", drawList);

  drawList();
  drawEditor();
  if (name === "reviews") mountReviewsConfig();

  function addItem() {
    const item = schema.blank(state.draft[name]);
    state.draft[name].unshift(item);
    state.sel[name] = 0;
    state.editing = true;
    viewCollection(name);
    renderNav();
  }

  function drawList() {
    const query = ($("#collSearch")?.value || "").toLowerCase();
    const rows = list.map((item, i) => {
      const title = String(schema.title(item) || "Untitled");
      const sub = String(schema.sub ? schema.sub(item) || "" : "");
      if (query && !(title + " " + sub).toLowerCase().includes(query)) return "";
      const thumb = schema.thumb ? schema.thumb(item) : null;
      const flag = schema.flag ? schema.flag(item) : null;
      return '<button class="item' + (i === state.sel[name] ? " active" : "") +
        '" draggable="true" data-i="' + i + '">' +
        '<span class="item-grip" aria-hidden="true">⠿</span>' +
        '<span class="item-thumb">' + (thumb
          ? '<img src="/site/' + encodeURI(thumb) + '" alt="" loading="lazy">'
          : String(title).slice(0, 2).toUpperCase()) + "</span>" +
        '<span class="item-text"><span class="item-name">' + h(title) + "</span>" +
        (sub ? '<span class="item-sub">' + h(sub) + "</span>" : "") + "</span>" +
        (flag ? '<span class="item-flag' + (flag.off ? " off" : "") + '">' + h(flag.text) + "</span>" : "") +
        "</button>";
    }).join("");

    $("#itemList").innerHTML = rows ||
      '<div class="empty"><p>Nothing matches that search.</p></div>';

    $$("#itemList .item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.target.closest(".item-grip")) return;
        state.sel[name] = Number(btn.dataset.i);
        state.editing = true;
        $("#split").classList.add("editing");
        drawList();
        drawEditor();
      });
    });

    enableReorder($("#itemList"), ".item", (from, to) => {
      const arr = state.draft[name];
      arr.splice(to, 0, arr.splice(from, 1)[0]);
      state.sel[name] = to;
      viewCollection(name);
      renderNav();
      toast("Order changed", "Save to write the new order into js/data.js");
    });
  }

  function drawEditor() {
    const item = list[state.sel[name]];
    if (!item) return;
    const panel = $("#editorPanel");
    panel.innerHTML =
      '<div class="panel-head">' +
      '<button class="btn btn-sm btn-ghost back-to-list" id="backToList">' + ICON.back + "All " + h(schema.label.toLowerCase()) + "</button>" +
      "<h2>Edit " + h(schema.singular) + "</h2>" +
      '<span class="spacer"></span>' +
      '<button class="btn btn-sm btn-danger" id="deleteItem">' + ICON.trash + "Delete</button></div>" +
      '<div class="panel-body">' +
      schema.fields.map((def, i) => fieldHTML(def, item[def.k], "f_" + name + "_" + i)).join("") +
      "</div>";

    mountFields(panel, schema.fields, item, () => {
      drawList();
      refreshSaveState();
    });

    $("#backToList").addEventListener("click", () => {
      state.editing = false;
      $("#split").classList.remove("editing");
    });

    $("#deleteItem").addEventListener("click", async () => {
      const label = String(schema.title(item) || "this " + schema.singular);
      const ok = await confirmAction({
        title: "Delete " + schema.singular + "?",
        message: "<strong>" + h(label) + "</strong> will be removed from <code>js/data.js</code> when you save. " +
          "Any image files it used stay in the project — delete those separately from Media if you no longer need them.",
        danger: true, confirmLabel: "Delete",
      });
      if (!ok) return;
      state.draft[name].splice(state.sel[name], 1);
      state.sel[name] = Math.max(0, state.sel[name] - 1);
      state.editing = false;
      viewCollection(name);
      renderNav();
    });
  }

  function refreshSaveState() {
    const d = dirtyCollection(name);
    const pill = $(".save-state", $("#topbarActions"));
    if (pill) pill.outerHTML = saveStateHTML(d);
    const btn = $("#saveColl");
    if (btn) btn.disabled = !d;
    renderNav();
  }

  async function saveCollection() {
    const btn = $("#saveColl");
    btn.disabled = true;
    try {
      const res = await api("/collection/" + name, { method: "PUT", body: { value: state.draft[name] } });
      state.original[name] = clone(state.draft[name]);
      reportSave(res);
      viewCollection(name);
      renderNav();
    } catch (err) {
      toast("Not saved", err.message, "err");
      btn.disabled = false;
    }
  }
}

/* ---------------- pages ---------------- */
function viewPages() {
  const dirtyFiles = Object.keys(state.pageDraft).filter(dirtyPage);
  setTopbar("Page text", "Headings and copy written directly into the HTML files",
    saveStateHTML(dirtyFiles.length > 0));

  $("#content").innerHTML =
    '<p class="section-note">Any element carrying a <code>data-edit</code> attribute shows up here. ' +
    "Saving rewrites only that element's text — the rest of the page is left byte for byte as it was.</p>" +
    state.data.pages.map((page, pi) => {
      const isDirty = dirtyPage(page.file);
      return '<section class="panel page-card" data-file="' + h(page.file) + '">' +
        '<button class="page-head" data-toggle="' + pi + '">' +
        '<span class="page-file">' + h(page.file) + "</span>" +
        '<span class="page-count">' + page.fields.length + " field" + (page.fields.length === 1 ? "" : "s") + "</span>" +
        (isDirty ? '<span class="save-state dirty"><span class="dot"></span>Unsaved</span>' : "") +
        '<span class="page-chev">' + ICON.chevron + "</span></button>" +
        '<div class="page-body" hidden id="pb_' + pi + '"></div></section>';
    }).join("");

  $$(".page-head").forEach((head) => {
    head.addEventListener("click", () => {
      const pi = Number(head.dataset.toggle);
      const card = head.closest(".page-card");
      const body = $("#pb_" + pi);
      const opening = body.hidden;
      body.hidden = !opening;
      card.classList.toggle("open", opening);
      if (opening && !body.dataset.mounted) mountPage(pi, body);
    });
  });
}

function mountPage(pi, body) {
  const page = state.data.pages[pi];
  const draft = state.pageDraft[page.file];
  const defs = page.fields.map((f) => ({
    k: f.key,
    label: f.label,
    t: f.type === "html" ? "textarea" : f.type === "textarea" ? "textarea" : f.type === "link" ? "link" : "text",
    help: f.type === "html"
      ? "This field keeps its HTML — tags like &lt;br&gt; and &lt;span&gt; are written through as-is."
      : f.type === "link"
        ? "Where this button goes. A page: services.html · A phone number: tel:+9779815111576 · An email: mailto:you@example.com · A full link: https://…"
        : "",
  }));

  body.dataset.mounted = "1";
  body.innerHTML = defs.map((def, i) => fieldHTML(def, draft[def.k], "pg_" + pi + "_" + i)).join("") +
    '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">' +
    '<button class="btn btn-primary" data-save-page' + (dirtyPage(page.file) ? "" : " disabled") + ">" +
    ICON.save + "Save " + h(page.file) + "</button></div>";

  const saveBtn = $("[data-save-page]", body);
  mountFields(body, defs, draft, () => {
    saveBtn.disabled = !dirtyPage(page.file);
    renderNav();
  });

  saveBtn.addEventListener("click", async () => {
    saveBtn.disabled = true;
    try {
      const res = await api("/page/" + encodeURIComponent(page.file) + "/fields", {
        method: "PUT", body: { fields: draft },
      });
      state.pageOriginal[page.file] = clone(draft);
      reportSave(res);
      renderNav();
    } catch (err) {
      toast("Not saved", err.message, "err");
      saveBtn.disabled = false;
    }
  });
}

/* ---------------- business ---------------- */
function viewBusiness() {
  const draft = state.draft.business;
  const isDirty = dirtyCollection("business");
  setTopbar("Contact details", "The `business` object in js/data.js",
    saveStateHTML(isDirty) +
    '<button class="btn btn-primary" id="saveBiz"' + (isDirty ? "" : " disabled") + ">" +
    ICON.save + '<span class="btn-label">Save</span></button>');

  const defs = BUSINESS_FIELDS.map((f) => ({ ...f, t: f.k === "address" ? "textarea" : "text" }));
  $("#content").innerHTML =
    '<p class="section-note">These values feed the contact cards, the social row, the mobile call bar, ' +
    "every WhatsApp link and the phone number in the navbar — change them once here.</p>" +
    '<section class="panel" style="max-width:720px"><div class="panel-body" id="bizForm">' +
    defs.map((def, i) => fieldHTML(def, draft[def.k], "biz_" + i)).join("") + "</div></section>";

  mountFields($("#bizForm"), defs, draft, () => {
    const d = dirtyCollection("business");
    $("#saveBiz").disabled = !d;
    const pill = $(".save-state", $("#topbarActions"));
    if (pill) pill.outerHTML = saveStateHTML(d);
    renderNav();
  });

  $("#saveBiz").addEventListener("click", async () => {
    $("#saveBiz").disabled = true;
    try {
      const res = await api("/business", { method: "PUT", body: { value: draft } });
      state.original.business = clone(draft);
      reportSave(res);
      viewBusiness();
      renderNav();
    } catch (err) {
      toast("Not saved", err.message, "err");
      $("#saveBiz").disabled = false;
    }
  });
}

/* ---------------- site actions ---------------- */
function viewSiteActions() {
  const draft = state.objDraft.siteActions;
  const isDirty = dirtyObject("siteActions");
  setTopbar("Site actions", "The `siteActions` object in js/data.js",
    saveStateHTML(isDirty) +
    '<button class="btn btn-primary" id="saveActions"' + (isDirty ? "" : " disabled") + ">" +
    ICON.save + '<span class="btn-label">Save</span></button>');

  const defs = SITE_ACTIONS_FIELDS.map((f) => ({ ...f, t: f.type === "link" ? "link" : "text" }));
  $("#content").innerHTML =
    '<p class="section-note">These two buttons repeat on every page — the navbar button and the one pinned ' +
    "to the bottom of the screen on phones. Change the text or where they go once here, and every page picks " +
    "it up automatically. Buttons that appear on only one page (like a homepage hero button) are edited on " +
    'that page instead, under <a href="#" data-goto="pages">Page text</a>.</p>' +
    '<section class="panel" style="max-width:640px"><div class="panel-body" id="actionsForm">' +
    defs.map((def, i) => fieldHTML(def, draft[def.k], "act_" + i)).join("") + "</div></section>";

  $("[data-goto]", $("#content"))?.addEventListener("click", (e) => { e.preventDefault(); go("pages"); });

  mountFields($("#actionsForm"), defs, draft, () => {
    const d = dirtyObject("siteActions");
    $("#saveActions").disabled = !d;
    const pill = $(".save-state", $("#topbarActions"));
    if (pill) pill.outerHTML = saveStateHTML(d);
    renderNav();
  });

  $("#saveActions").addEventListener("click", async () => {
    $("#saveActions").disabled = true;
    try {
      const res = await api("/object/siteActions", { method: "PUT", body: { value: draft } });
      state.objOriginal.siteActions = clone(draft);
      reportSave(res);
      viewSiteActions();
      renderNav();
    } catch (err) {
      toast("Not saved", err.message, "err");
      $("#saveActions").disabled = false;
    }
  });
}

/* ---------------- media ---------------- */
function viewMedia() {
  const items = state.data.media.filter((m) => {
    const q = state.mediaQuery.toLowerCase();
    const matchesQuery = !q || m.path.toLowerCase().includes(q);
    const matchesFolder = !state.mediaFolder || m.folder === state.mediaFolder;
    return matchesQuery && matchesFolder;
  });
  const unused = state.data.media.filter((m) => m.refCount === 0).length;

  setTopbar("Media", state.data.media.length + " images in the project · " + unused + " unreferenced",
    '<button class="btn btn-primary" id="mediaUpload">' + ICON.upload + '<span class="btn-label">Upload</span></button>');

  $("#content").innerHTML =
    '<div class="media-toolbar">' +
    '<input class="search" id="mediaSearch" placeholder="Search by filename or folder…" style="max-width:300px" value="' + h(state.mediaQuery) + '">' +
    '<select class="select" id="mediaFolder" style="max-width:220px"><option value="">All folders</option>' +
    state.data.mediaFolders.map((f) =>
      '<option' + (f === state.mediaFolder ? " selected" : "") + ">" + h(f) + "</option>").join("") +
    "</select></div>" +
    '<div class="dropzone" id="mediaDrop" style="margin-bottom:16px">Drop image files here to copy them into <code>' +
    h(state.data.uploadFolder) + "/</code></div>" +
    (items.length
      ? '<div class="media-grid">' + items.map((m) =>
        '<button class="media-cell" data-path="' + h(m.path) + '">' +
        '<span class="media-thumb"><img src="/site/' + encodeURI(m.path) + '" alt="" loading="lazy"></span>' +
        '<span class="media-meta"><span class="media-name">' + h(m.name) + "</span>" +
        '<span class="media-sub">' + (m.width ? m.width + "×" + m.height : bytes(m.bytes)) +
        '<span class="ref-pill' + (m.refCount ? "" : " unused") + '">' +
        (m.refCount ? m.refCount + " use" + (m.refCount === 1 ? "" : "s") : "unused") +
        "</span></span></span></button>").join("") + "</div>"
      : '<div class="panel"><div class="empty"><h3>No images here</h3>' +
        "<p>Nothing in this folder matches. Clear the search, or drop files above to add some.</p></div></div>");

  $("#mediaSearch").addEventListener("input", (e) => {
    state.mediaQuery = e.target.value;
    viewMedia();
    $("#mediaSearch").focus();
    $("#mediaSearch").setSelectionRange(99, 99);
  });
  $("#mediaFolder").addEventListener("change", (e) => {
    state.mediaFolder = e.target.value;
    viewMedia();
  });
  $("#mediaUpload").addEventListener("click", () => uploadFiles({ multiple: true }));
  enableDrop($("#mediaDrop"), () => {});
  $$(".media-cell").forEach((cell) =>
    cell.addEventListener("click", () => showImage(cell.dataset.path)));
}

function showImage(path) {
  const m = state.data.media.find((x) => x.path === path);
  if (!m) return;
  const refs = m.refs.length
    ? '<div class="file-rows">' + m.refs.map((r) =>
        '<div class="file-row"><span class="file-tag">' + r.count + "×</span>" + h(r.file) + "</div>").join("") + "</div>"
    : '<p class="field-help">Not referenced by any HTML, CSS or JS file in the project.</p>';

  openModal(m.name,
    '<div style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(220px,1fr);gap:18px" class="img-detail">' +
    '<div class="img-preview" style="border:1px solid var(--rule);border-radius:var(--r-m);max-height:52vh">' +
    '<img src="/site/' + encodeURI(m.path) + '" alt=""></div>' +
    "<div>" +
    '<div class="field"><div class="field-label">Path</div><code>' + h(m.path) + "</code></div>" +
    '<div class="field"><div class="field-label">Details</div>' +
    '<p class="field-help">' + (m.width ? m.width + " × " + m.height + " px · " : "") + bytes(m.bytes) + "</p></div>" +
    '<div class="field"><div class="field-label">Used in</div>' + refs + "</div>" +
    '<div class="field"><div class="field-label">Rename</div>' +
    '<div class="strlist-row"><input class="input" id="renameInput" value="' + h(m.name) + '">' +
    '<button class="btn btn-sm" id="renameGo">Rename</button></div>' +
    '<p class="field-help">References across the project are repointed automatically.</p></div>' +
    "</div></div>",
    '<button class="btn btn-danger" id="deleteImg">' + ICON.trash + "Delete file</button>" +
    '<button class="btn" data-close>Close</button>',
    (body, foot) => {
      $("#renameGo", body).addEventListener("click", async () => {
        const name = $("#renameInput", body).value.trim();
        if (!name || name === m.name) return;
        try {
          const res = await api("/media/rename", { method: "POST", body: { path: m.path, name } });
          reportSave(res);
          closeModal();
          await refreshMedia();
          await reloadState();
        } catch (err) { toast("Rename failed", err.message, "err"); }
      });

      $("#deleteImg", foot).addEventListener("click", async () => {
        const warning = m.refCount
          ? '<div class="warn-box"><strong>This image is still in use.</strong>' +
            "Deleting it will leave " + m.refCount + " broken reference" + (m.refCount === 1 ? "" : "s") +
            " in " + m.refs.length + " file" + (m.refs.length === 1 ? "" : "s") + ".</div>"
          : "";
        const ok = await confirmAction({
          title: "Delete " + m.name + "?",
          message: warning + "The file is removed from disk. Git will show it as a deletion you can undo with " +
            "<code>git checkout -- \"" + h(m.path) + "\"</code> if it was already committed.",
          danger: true, confirmLabel: "Delete file",
        });
        if (!ok) return;
        try {
          const res = await api("/media/delete", { method: "POST", body: { path: m.path, force: true } });
          reportSave(res);
          closeModal();
          await refreshMedia();
          viewMedia();
        } catch (err) { toast("Delete failed", err.message, "err"); }
      });
    });
}

/* ---------------- source ---------------- */
async function viewSource() {
  setTopbar("Source files", "Direct text editing — use the visual sections above where you can");
  $("#content").innerHTML = '<div class="boot"><span class="spinner"></span><p>Listing files…</p></div>';

  let files = [];
  try { files = (await api("/files")).files; }
  catch (err) { toast("Could not list files", err.message, "err"); }

  $("#content").innerHTML =
    '<div class="warn-box" style="max-width:72ch"><strong>This writes straight to the file.</strong>' +
    "Anything you save here replaces the file's contents exactly. JavaScript files are syntax-checked before saving, " +
    "but nothing else is validated — take a backup first if you're unsure.</div>" +
    '<div class="media-toolbar"><select class="select" id="fileSelect" style="max-width:340px">' +
    '<option value="">Choose a file…</option>' +
    files.map((f) => "<option>" + h(f) + "</option>").join("") + "</select>" +
    '<button class="btn btn-primary" id="saveFile" disabled>' + ICON.save + "Save file</button></div>" +
    '<section class="panel"><div class="panel-body" id="fileEditor">' +
    '<div class="empty"><h3>No file open</h3><p>Pick a file above to read and edit its contents.</p></div>' +
    "</div></section>";

  let current = null;
  let loaded = "";

  $("#fileSelect").addEventListener("change", async (e) => {
    const path = e.target.value;
    if (!path) return;
    $("#fileEditor").innerHTML = '<div class="boot"><span class="spinner"></span><p>Opening ' + h(path) + "…</p></div>";
    try {
      const res = await api("/file?path=" + encodeURIComponent(path));
      current = path;
      loaded = res.text;
      $("#fileEditor").innerHTML = '<textarea class="textarea code" id="fileText" spellcheck="false"></textarea>';
      $("#fileText").value = res.text;
      $("#fileText").addEventListener("input", () => {
        $("#saveFile").disabled = $("#fileText").value === loaded;
      });
      $("#saveFile").disabled = true;
    } catch (err) {
      toast("Could not open file", err.message, "err");
    }
  });

  $("#saveFile").addEventListener("click", async () => {
    if (!current) return;
    $("#saveFile").disabled = true;
    try {
      const res = await api("/file", { method: "PUT", body: { path: current, text: $("#fileText").value } });
      loaded = $("#fileText").value;
      reportSave(res);
      if (current === "js/data.js") await reloadState();
    } catch (err) {
      toast("Not saved", err.message, "err");
      $("#saveFile").disabled = false;
    }
  });
}

/* ---------------- git & backup ---------------- */
async function viewSafety() {
  setTopbar("Git & backup", "This panel never commits anything — that stays your call");
  $("#content").innerHTML = '<div class="boot"><span class="spinner"></span><p>Checking git…</p></div>';

  let git = { available: false, changes: [] };
  try { git = await api("/git"); } catch { /* git absent is fine */ }

  const changed = git.available
    ? (git.changes.length
      ? '<div class="file-rows">' + git.changes.map((c) =>
          '<div class="file-row"><span class="file-tag' + (c.status.includes("?") ? " new" : "") + '">' +
          (c.status.includes("?") ? "new" : c.status) + "</span>" + h(c.file) + "</div>").join("") + "</div>"
      : '<div class="empty"><h3>Nothing changed</h3><p>Your working tree matches the last commit.</p></div>')
    : '<div class="empty"><h3>Not a git repository</h3>' +
      "<p>Run <code>git init</code> in the project folder to track changes here.</p></div>";

  $("#content").innerHTML =
    '<div class="two-col">' +
    '<section class="panel"><div class="panel-head"><h2>Changed files</h2>' +
    '<span class="spacer"></span><button class="btn btn-sm" id="refreshGit">Refresh</button></div>' +
    '<div class="panel-body">' + changed +
    (git.available && git.changes.length
      ? '<p class="field-help" style="margin-top:14px">Review these, then commit them yourself:<br>' +
        "<code>git add .</code> &nbsp; <code>git commit -m \"Update website\"</code> &nbsp; <code>git push</code></p>"
      : "") +
    "</div></section>" +

    '<section class="panel"><div class="panel-head"><h2>Local backup</h2></div>' +
    '<div class="panel-body"><p class="section-note">Copies every page, stylesheet, script and image into a ' +
    "timestamped folder under <code>admin-server/backups/</code>. Useful before a big edit if the project isn't in git yet.</p>" +
    '<button class="btn btn-primary" id="makeBackup">Create backup</button></div></section></div>';

  $("#refreshGit").addEventListener("click", viewSafety);
  $("#makeBackup").addEventListener("click", async () => {
    const btn = $("#makeBackup");
    btn.disabled = true;
    try {
      const res = await api("/backup", { method: "POST" });
      toast("Backup created", res.folder);
    } catch (err) { toast("Backup failed", err.message, "err"); }
    btn.disabled = false;
  });
}

/* =========================================================
   BOOT
   ========================================================= */
async function reloadState() {
  const data = await api("/state");
  // Keep the icon SVG markup around for the picker previews.
  data.iconSvg = state.data?.iconSvg || {};
  state.data = data;
  state.original = { business: clone(data.business) };
  state.draft = { business: clone(data.business) };
  for (const name of Object.keys(SCHEMAS)) {
    state.original[name] = clone(data.collections[name] || []);
    state.draft[name] = clone(data.collections[name] || []);
  }
  state.objOriginal = {
    reviewsConfig: clone(data.objects?.reviewsConfig || {}),
    siteActions: clone(data.objects?.siteActions || {}),
  };
  state.objDraft = {
    reviewsConfig: clone(data.objects?.reviewsConfig || {}),
    siteActions: clone(data.objects?.siteActions || {}),
  };

  state.pageOriginal = {};
  state.pageDraft = {};
  for (const page of data.pages) {
    const values = {};
    page.fields.forEach((f) => { values[f.key] = f.value; });
    state.pageOriginal[page.file] = clone(values);
    state.pageDraft[page.file] = clone(values);
  }
  renderNav();
  render();
}

/* The icon SVGs live in js/data.js; fetch the file once and pull
   them out so the picker can show the real marks, not names. */
async function loadIconSvg() {
  try {
    const res = await fetch("/site/js/data.js");
    const text = await res.text();
    const start = text.indexOf("const icons = {");
    if (start === -1) return {};
    const body = text.slice(start);
    const map = {};
    const re = /(\w+):\s*`(<svg[\s\S]*?<\/svg>)`/g;
    let m;
    while ((m = re.exec(body))) map[m[1]] = m[2];
    return map;
  } catch { return {}; }
}

/* =========================================================
   REVIEWS — BULK IMPORT / EXPORT (CSV & Excel)
   ---------------------------------------------------------
   Zero-dependency by design, same as the rest of this panel:
   - CSV is parsed by hand (quoted fields, embedded commas/
     newlines, escaped quotes).
   - .xlsx is a zip file full of XML. There's no npm install
     here, so this reads the zip's central directory itself,
     inflates each entry with the browser's native
     DecompressionStream("deflate-raw"), and parses the
     worksheet XML with DOMParser. No SheetJS, no bundler.
   Both formats land on the same array of plain objects before
   being mapped onto the reviews schema, so the rest of the
   flow (preview, dedupe, append/replace) doesn't care which
   format the file came in as.
   ========================================================= */

/* ---------- CSV ---------- */
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQuotes) {
      if (c === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
      continue;
    }
    if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ""));
}

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function reviewsToCSV(list) {
  const header = ["Name", "Rating", "Text", "Date", "Source", "Photo", "Visible"];
  const lines = [header.join(",")];
  for (const r of list) {
    lines.push([
      csvEscape(r.name), csvEscape(r.rating), csvEscape(r.text), csvEscape(r.date),
      csvEscape(r.source), csvEscape(r.photo), csvEscape(r.visible === false ? "No" : "Yes"),
    ].join(","));
  }
  return "\uFEFF" + lines.join("\r\n"); // BOM so Excel reads UTF-8 (emoji, Devanagari, etc.) correctly
}

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime + ";charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* ---------- .xlsx (zip + inflate + XML), no library ---------- */
async function inflateRaw(bytes) {
  if (typeof DecompressionStream === "undefined") {
    throw new Error(
      "This browser can't decompress .xlsx files. Save the file as CSV from Excel/Google Sheets " +
      "(File → Download → CSV) and import that instead, or use a recent Chrome/Edge/Firefox/Safari."
    );
  }
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

function readZipEntries(buf) {
  const view = new DataView(buf);
  const bytes = new Uint8Array(buf);
  let eocd = -1;
  const scanFrom = Math.max(0, buf.byteLength - 22 - 65557);
  for (let i = buf.byteLength - 22; i >= scanFrom; i--) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error("That doesn't look like a valid .xlsx file.");

  const count = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true);
  const entries = [];
  for (let i = 0; i < count; i++) {
    if (view.getUint32(offset, true) !== 0x02014b50) break;
    const method = view.getUint16(offset + 10, true);
    const compSize = view.getUint32(offset + 20, true);
    const nameLen = view.getUint16(offset + 28, true);
    const extraLen = view.getUint16(offset + 30, true);
    const commentLen = view.getUint16(offset + 32, true);
    const localOffset = view.getUint32(offset + 42, true);
    const name = new TextDecoder().decode(bytes.slice(offset + 46, offset + 46 + nameLen));
    entries.push({ name, method, compSize, localOffset });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

async function readZipEntryData(buf, entry) {
  const view = new DataView(buf);
  const bytes = new Uint8Array(buf);
  const lh = entry.localOffset;
  if (view.getUint32(lh, true) !== 0x04034b50) throw new Error("Corrupt entry: " + entry.name);
  const nameLen = view.getUint16(lh + 26, true);
  const extraLen = view.getUint16(lh + 28, true);
  const start = lh + 30 + nameLen + extraLen;
  const raw = bytes.slice(start, start + entry.compSize);
  if (entry.method === 0) return raw;
  if (entry.method === 8) return inflateRaw(raw);
  throw new Error("Unsupported compression inside the .xlsx file.");
}

function colLetterToIndex(letters) {
  let n = 0;
  for (const ch of letters.toUpperCase()) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

async function parseXLSX(arrayBuffer) {
  const entries = readZipEntries(arrayBuffer);
  const byName = {};
  entries.forEach((e) => { byName[e.name] = e; });

  async function readXml(name) {
    const entry = byName[name];
    if (!entry) return null;
    const data = await readZipEntryData(arrayBuffer, entry);
    const text = new TextDecoder("utf-8").decode(data);
    return new DOMParser().parseFromString(text, "application/xml");
  }

  const workbookXml = await readXml("xl/workbook.xml");
  if (!workbookXml) throw new Error("This doesn't look like a valid Excel workbook.");
  const relsXml = await readXml("xl/_rels/workbook.xml.rels");

  const relMap = {};
  if (relsXml) {
    relsXml.querySelectorAll("Relationship").forEach((r) => {
      relMap[r.getAttribute("Id")] = r.getAttribute("Target");
    });
  }

  const sheetEls = [...workbookXml.querySelectorAll("sheets > sheet")];
  if (!sheetEls.length) throw new Error("No sheets found in this workbook.");
  const firstSheet = sheetEls[0];
  const rId = firstSheet.getAttribute("r:id") ||
    firstSheet.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
  let target = (rId && relMap[rId]) || "worksheets/sheet1.xml";
  target = "xl/" + target.replace(/^\/?xl\//, "").replace(/^\.?\//, "");

  const sheetXml = (await readXml(target)) || (await readXml("xl/worksheets/sheet1.xml"));
  if (!sheetXml) throw new Error("Could not find the worksheet data inside this file.");

  let sharedStrings = [];
  const sstXml = await readXml("xl/sharedStrings.xml");
  if (sstXml) {
    sharedStrings = [...sstXml.querySelectorAll("si")].map((si) =>
      [...si.querySelectorAll("t")].map((t) => t.textContent).join(""));
  }

  const rowEls = [...sheetXml.querySelectorAll("sheetData > row")];
  return rowEls.map((rowEl) => {
    const rowData = [];
    [...rowEl.querySelectorAll("c")].forEach((c) => {
      const ref = (c.getAttribute("r") || "").replace(/[0-9]/g, "");
      const col = ref ? colLetterToIndex(ref) : rowData.length;
      const type = c.getAttribute("t");
      let value = "";
      if (type === "inlineStr") {
        const is = c.querySelector("is");
        value = is ? is.textContent : "";
      } else {
        const v = c.querySelector("v");
        if (v) value = type === "s" ? (sharedStrings[Number(v.textContent)] || "") : v.textContent;
      }
      rowData[col] = value;
    });
    return Array.from({ length: rowData.length }, (_, i) => rowData[i] ?? "");
  });
}

/* ---------- mapping spreadsheet rows onto the review schema ---------- */
const IMPORT_HEADER_ALIASES = {
  name: ["name", "reviewer", "reviewer name", "customer", "customer name", "author", "full name"],
  rating: ["rating", "stars", "star", "score", "star rating"],
  text: ["text", "review", "review text", "comment", "comments", "feedback", "message"],
  date: ["date", "date received", "review date", "when", "created", "created date"],
  source: ["source", "platform", "via", "channel", "where"],
  photo: ["photo", "image", "avatar", "photo url", "image url", "picture"],
  visible: ["visible", "show", "published", "status", "display"],
};

function normalizeHeader(s) {
  return String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function buildHeaderMap(headerRow) {
  const normed = headerRow.map(normalizeHeader);
  const map = {};
  for (const field of Object.keys(IMPORT_HEADER_ALIASES)) {
    const idx = normed.findIndex((h) => IMPORT_HEADER_ALIASES[field].includes(h));
    if (idx !== -1) map[field] = idx;
  }
  return map;
}

function excelSerialToDate(n) {
  return new Date(Math.round((n - 25569) * 86400 * 1000)); // Excel's epoch, incl. the 1900 leap-year quirk
}

function parseDateLoose(raw) {
  if (raw === undefined || raw === null || String(raw).trim() === "") return null;
  const s = String(raw).trim();
  if (/^\d+(\.\d+)?$/.test(s) && Number(s) > 20000 && Number(s) < 60000) {
    const d = excelSerialToDate(Number(s));
    if (!isNaN(d)) return d.toISOString().slice(0, 10);
  }
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

function parseVisibleLoose(raw) {
  if (raw === undefined || raw === null || String(raw).trim() === "") return true;
  const s = String(raw).trim().toLowerCase();
  return !["false", "no", "0", "hide", "hidden", "n"].includes(s);
}

const KNOWN_REVIEW_SOURCES = ["Google", "Facebook", "WhatsApp", "Walk-in"];
function normalizeSourceLoose(raw) {
  const s = String(raw || "").trim();
  if (!s) return "Walk-in";
  return KNOWN_REVIEW_SOURCES.find((k) => k.toLowerCase() === s.toLowerCase()) || s;
}

function mapReviewRow(headerMap, row) {
  const get = (field) => (headerMap[field] !== undefined ? row[headerMap[field]] : undefined);
  const warnings = [];
  const errors = [];

  const name = String(get("name") || "").trim();
  if (!name) errors.push("Missing reviewer name");

  const rawRating = get("rating");
  let rating = Number(rawRating);
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    if (rawRating !== undefined && String(rawRating).trim() !== "") {
      warnings.push('Rating "' + rawRating + '" isn\'t 1–5 — set to 5');
    }
    rating = 5;
  } else {
    rating = Math.round(rating);
  }

  const text = String(get("text") || "").trim();
  if (!text) warnings.push("No review text");

  const rawDate = get("date");
  let date = parseDateLoose(rawDate);
  if (!date) {
    if (rawDate !== undefined && String(rawDate).trim() !== "") {
      warnings.push('Couldn\'t read the date "' + rawDate + '" — used today\'s date');
    }
    date = new Date().toISOString().slice(0, 10);
  }

  return {
    item: {
      name, rating, text, date,
      source: normalizeSourceLoose(get("source")),
      photo: String(get("photo") || "").trim(),
      visible: parseVisibleLoose(get("visible")),
    },
    warnings,
    errors,
  };
}

function isDuplicateReview(item, existingList) {
  return existingList.some((r) =>
    String(r.name || "").trim().toLowerCase() === item.name.toLowerCase() &&
    String(r.date || "") === item.date &&
    String(r.text || "").trim() === item.text);
}

/* ---------- export ---------- */
function exportReviewsCSV() {
  const list = state.draft.reviews || [];
  if (!list.length) { toast("Nothing to export", "There are no reviews yet.", "err"); return; }
  downloadTextFile("reviews-export-" + new Date().toISOString().slice(0, 10) + ".csv", reviewsToCSV(list), "text/csv");
  toast("Exported " + list.length + " review" + (list.length === 1 ? "" : "s"), "Saved as a .csv file.");
}

/* ---------- import modal ---------- */
function openBulkImportModal() {
  const bodyHTML =
    '<div id="importFlow">' +
    '<p class="section-note" style="margin-bottom:12px">Import reviews from a spreadsheet — exported from ' +
    'Google Sheets, Excel, or copied from your review platform. Accepted formats: <code>.csv</code> and <code>.xlsx</code>.</p>' +
    '<div class="dropzone" id="importDrop">Drop a .csv or .xlsx file here, or ' +
    '<label class="link-btn" for="importFile" tabindex="0">choose a file</label>' +
    '<input type="file" id="importFile" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>' +
    '</div>' +
    '<p class="field-help">Recognized columns: <strong>Name</strong> (required), Rating, Text/Review, Date, Source, Photo, Visible — ' +
    'in any order, extra columns are ignored. <a href="#" id="downloadTemplate">Download a CSV template</a>.</p>' +
    '<div id="importResult"></div>' +
    "</div>";

  openModal("Import reviews", bodyHTML, '<button class="btn" data-close>Cancel</button>', (body) => {
    $("#downloadTemplate", body).addEventListener("click", (e) => {
      e.preventDefault();
      downloadTextFile("reviews-template.csv", reviewsToCSV([
        { name: "Sunita Gurung", rating: 5, text: "Excellent printing service, very happy with the quality.", date: "2026-09-01", source: "Google", photo: "", visible: true },
        { name: "Ashim Khatri", rating: 4, text: "Good service, quick turnaround.", date: "2026-08-20", source: "WhatsApp", photo: "", visible: true },
      ]), "text/csv");
    });

    const dropZone = $("#importDrop", body);
    const fileInput = $("#importFile", body);
    ["dragenter", "dragover"].forEach((ev) =>
      dropZone.addEventListener(ev, (e) => { e.preventDefault(); dropZone.classList.add("over"); }));
    ["dragleave", "drop"].forEach((ev) =>
      dropZone.addEventListener(ev, (e) => { e.preventDefault(); dropZone.classList.remove("over"); }));
    dropZone.addEventListener("drop", (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) handleImportFile(f, body);
    });
    fileInput.addEventListener("change", () => {
      if (fileInput.files[0]) handleImportFile(fileInput.files[0], body);
    });
  });
}

async function handleImportFile(file, body) {
  const resultBox = $("#importResult", body);
  resultBox.innerHTML = '<p class="field-help">Reading ' + h(file.name) + "…</p>";
  try {
    const ext = file.name.split(".").pop().toLowerCase();
    let rows;
    if (ext === "csv") rows = parseCSV(await file.text());
    else if (ext === "xlsx") rows = await parseXLSX(await file.arrayBuffer());
    else throw new Error("Please upload a .csv or .xlsx file.");

    if (!rows.length) throw new Error("That file doesn't have any rows.");
    const headerMap = buildHeaderMap(rows[0]);
    if (headerMap.name === undefined) {
      throw new Error('Couldn\'t find a "Name" column — the first row should be column headers.');
    }
    const dataRows = rows.slice(1).filter((r) => r.some((cell) => String(cell || "").trim() !== ""));
    if (!dataRows.length) throw new Error("No data rows found below the header row.");
    const mapped = dataRows.map((r) => mapReviewRow(headerMap, r));
    renderImportPreview(mapped, body);
  } catch (err) {
    resultBox.innerHTML =
      '<div class="panel"><div class="empty"><h3>Couldn\'t read that file</h3><p>' + h(err.message) + "</p></div></div>";
  }
}

function renderImportPreview(mapped, body) {
  const existing = state.draft.reviews || [];
  const rows = mapped.map((m) => {
    const dup = !m.errors.length && isDuplicateReview(m.item, existing);
    return { ...m, dup, include: !m.errors.length && !dup };
  });

  const validCount = rows.filter((r) => !r.errors.length).length;
  const dupCount = rows.filter((r) => r.dup).length;
  const errCount = rows.filter((r) => r.errors.length).length;

  const tableRows = rows.map((r, i) => {
    const status = r.errors.length
      ? '<span class="item-flag off">Skipped</span>'
      : r.dup
        ? '<span class="item-flag">Duplicate</span>'
        : r.warnings.length
          ? '<span class="item-flag">Check</span>'
          : '<span class="item-flag ok">Ready</span>';
    const note = r.errors.concat(r.warnings).join("; ");
    const textPreview = h((r.item.text || "").slice(0, 70)) + (r.item.text.length > 70 ? "…" : "");
    return "<tr" + (r.errors.length ? ' class="row-error"' : "") + ">" +
      '<td><input type="checkbox" class="import-row-toggle" data-i="' + i + '"' +
        (r.include ? " checked" : "") + (r.errors.length ? " disabled" : "") + "></td>" +
      "<td>" + h(r.item.name || "—") + "</td>" +
      "<td>" + r.item.rating + "★</td>" +
      "<td>" + h(r.item.source) + "</td>" +
      "<td>" + h(r.item.date) + "</td>" +
      '<td class="import-text-cell">' + textPreview + "</td>" +
      "<td>" + status + (note ? '<div class="field-help" style="margin-top:2px">' + h(note) + "</div>" : "") + "</td>" +
      "</tr>";
  }).join("");

  $("#importResult", body).innerHTML =
    '<p class="section-note" style="margin:14px 0 8px">' +
    rows.length + " row" + (rows.length === 1 ? "" : "s") + " found — " +
    validCount + " look" + (validCount === 1 ? "s" : "") + " good" +
    (dupCount ? ", " + dupCount + " possible duplicate" + (dupCount === 1 ? "" : "s") : "") +
    (errCount ? ", " + errCount + " skipped (missing name)" : "") + "." +
    "</p>" +
    '<div class="table-scroll"><table class="import-table">' +
    "<thead><tr><th></th><th>Name</th><th>Rating</th><th>Source</th><th>Date</th><th>Review</th><th>Status</th></tr></thead>" +
    "<tbody>" + tableRows + "</tbody></table></div>" +
    '<div class="field" style="margin-top:16px">' +
    '<div class="field-label">When importing</div>' +
    '<label class="radio-row"><input type="radio" name="importMode" value="append" checked> Add to the existing ' +
    existing.length + " review" + (existing.length === 1 ? "" : "s") + "</label>" +
    '<label class="radio-row"><input type="radio" name="importMode" value="replace"> Replace all existing reviews with only the checked rows</label>' +
    "</div>";

  $("#modalFoot").innerHTML =
    '<button class="btn" data-close>Cancel</button>' +
    '<button class="btn btn-primary" id="confirmImport" disabled>Import</button>';

  function refreshCount() {
    const n = $$(".import-row-toggle", body).filter((c) => c.checked).length;
    $("#confirmImport").textContent = "Import " + n + " review" + (n === 1 ? "" : "s");
    $("#confirmImport").disabled = n === 0;
  }
  $$(".import-row-toggle", body).forEach((cb) => cb.addEventListener("change", refreshCount));
  refreshCount();

  $("#confirmImport").addEventListener("click", () => {
    const checkedIdx = $$(".import-row-toggle", body).filter((c) => c.checked).map((c) => Number(c.dataset.i));
    const itemsToImport = checkedIdx.map((i) => rows[i].item);
    const mode = $('input[name="importMode"]:checked', body).value;

    state.draft.reviews = mode === "replace" ? itemsToImport : itemsToImport.concat(state.draft.reviews);
    state.sel.reviews = 0;
    state.editing = false;
    closeModal();
    viewCollection("reviews");
    renderNav();
    toast(
      "Imported " + itemsToImport.length + " review" + (itemsToImport.length === 1 ? "" : "s"),
      "Review the list, then click Save to write them into js/data.js."
    );
  });
}

(async function boot() {
  try {
    const iconSvg = await loadIconSvg();
    state.data = { iconSvg };
    await reloadState();
    state.data.iconSvg = iconSvg;
    $("#rootPath").textContent = state.data.root;
  } catch (err) {
    $("#content").innerHTML =
      '<div class="panel"><div class="empty"><h3>Couldn\'t read the project</h3><p>' +
      h(err.message) + "</p></div></div>";
  }
})();
