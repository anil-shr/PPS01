/* =========================================================
   PERFECT PRINTERS — DATA
   Edit anything in this file and it updates everywhere that
   content is used — the homepage previews AND the full pages
   read from these same arrays (see js/render.js).
   ========================================================= */

/* ---------- Business info ---------- */
const business = {
  name: "Our Perfect Printing Solution",
  brand: "Perfect Printers",
  phone: "+977 9815111576",
  email: "perfectprinters08@gmail.com",
  address: "Pokhara-10, Amarsingh Chowk, Nepal",
  whatsapp: "9779815111576",
  facebook: "https://www.facebook.com/perfectprinterspkr/",
  instagram: "https://www.instagram.com/perfectprinters.pkr/",
  tiktok: "https://www.tiktok.com/@perfectprinters08",
  maps: "https://maps.app.goo.gl/98qrr9JcwtCi6q7g6",
  youtube: "https://www.youtube.com/channel/UCnsQ-Noh91C9rKnUPl0Y_Fg?sub_confirmation=1",
  googleReview: "https://g.page/r/CTPohotcma0VEB0/review",
  messenger: "https://m.me/perfectprinterspkr",
};

/* ---------- Site-wide action buttons ----------
   The navbar button and the mobile bottom-bar button appear on
   every page. Rather than 12 copies that can drift out of sync,
   js/main.js reads these two once per page load and applies them
   to every .btn-nav / .mobile-cta element it finds. Change either
   button's text or destination here and it updates everywhere. */
const siteActions = {
  navCtaText: "Contact Us",
  navCtaHref: "tel:+9779815111576",
  mobileCtaText: "Contact Us",
  mobileCtaHref: "contact.html",
};

/* ---------- Inline icon set (stroke-based, currentColor) ---------- */
const icons = {
  printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2"/><path d="M6 14h12v7H6z"/></svg>`,
  banner: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18v13H9l-4 4v-4H3z"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="13" rx="2"/><path d="M6 15h5M6 11.5h2.5"/><circle cx="16" cy="11" r="1.6"/></svg>`,
  brochure: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6v16l-6-2.5z"/><path d="M20 4h-6v16l6-2.5z"/></svg>`,
  sticker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a4 4 0 0 0-4 4v7a4 4 0 0 0 4 4h6l6-6V7a4 4 0 0 0-4-4z"/><path d="M14 21v-4a2 2 0 0 1 2-2h4"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h11v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M15 8h2a3 3 0 0 1 0 6h-2"/><path d="M8 3.5c0 1-1 1-1 2M11.5 3.5c0 1-1 1-1 2"/></svg>`,
  shirt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4 3 8l3 3 2-1.5V21h8V9.5L18 11l3-3-5-4a4 4 0 0 1-8 0z"/></svg>`,
  sign: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M4 7h13l3 3-3 3H4z"/></svg>`,
  photo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5.5-5.5L4 21"/></svg>`,
  custom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/><circle cx="12" cy="12" r="4"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  quality: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 2.8 5.9 6.4.7-4.8 4.5 1.2 6.4L12 16.7l-5.6 2.8 1.2-6.4-4.8-4.5 6.4-.7z"/></svg>`,
  bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>`,
  headset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M20 19v1a3 3 0 0 1-3 3h-3"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9c.2.6.7 1 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.6c0 4.4-8.8 10.1-8.8 10.1S3.2 13 3.2 8.6a4.7 4.7 0 0 1 8.8-2.2A4.7 4.7 0 0 1 20.8 8.6z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.9 2.3z"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.14 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"></path>
        <path d="M12.001 2C6.478 2 2 6.477 2 12c0 1.876.512 3.633 1.404 5.145L2 22l4.994-1.379A9.96 9.96 0 0 0 12.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm5.657 15.657A7.936 7.936 0 0 1 12 20a7.9 7.9 0 0 1-4.264-1.242l-.306-.187-3.006.83.813-2.943-.2-.306A7.9 7.9 0 0 1 4 12c0-4.411 3.589-8 8.001-8C16.412 4 20 7.589 20 12s-3.588 8-7.999 8c0-.001 0-.001 0 0z"></path>
      </svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 6 9-6"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-7.4 7-12.5A7 7 0 0 0 5 9.5C5 14.6 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.4"/></svg>`,
  fb: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.2h-3V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2C16.6 3.1 15.5 3 14.2 3c-2.7 0-4.6 1.7-4.6 4.7v2.1H7v3.2h2.6v8z"/></svg>`,
  ig: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.9 3.6 4.1 3.8v2.9c-1.5.1-2.8-.3-4.1-1.2v6.5a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3a2.5 2.5 0 1 0 1.8 2.4V3z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.6 15.7V8.3L15.8 12z"/></svg>`,
 google: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#4285F4" d="M21.35 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42z"/><path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.75 9.75 0 0 0 12 21.75z"/><path fill="#FBBC05" d="M6.54 13.83A5.86 5.86 0 0 1 6.23 12c0-.64.11-1.26.31-1.83V7.64H3.3A9.75 9.75 0 0 0 2.25 12c0 1.57.38 3.05 1.05 4.36l3.24-2.53z"/><path fill="#EA4335" d="M12 6.14c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.22 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.7 5.39l3.24 2.53C7.31 7.86 9.46 6.14 12 6.14z"/></svg>`,
  messenger: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.4 2 2 6.1 2 11.2c0 2.9 1.4 5.4 3.7 7.1V22l3.5-1.9c.9.3 1.8.4 2.8.4 5.6 0 10-4.1 10-9.3S17.6 2 12 2zm1 12.5-2.5-2.6-4.9 2.7 5.4-5.7 2.6 2.6 4.8-2.7-5.4 5.7z"/></svg>`,
  board: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="1.5"/><path d="M8 21h8M12 18v3"/><path d="M7 8h10M7 12h7"/></svg>`,

  stamp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 14h8"/><path d="M7 14a5 5 0 0 1 10 0"/><rect x="9" y="4" width="6" height="6" rx="1"/><path d="M5 18h14v3H5z"/></svg>`,

  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/><path d="M17 12h.01"/></svg>`,

  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/><path d="M12 14v4M8 21h8M9 18h6"/></svg>`,

  frame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><rect x="7" y="6" width="10" height="12"/><circle cx="10" cy="10" r="1"/><path d="m7 16 3-3 2 2 2-2 3 3"/></svg>`,

  online: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,

  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="13" height="13" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/></svg>`,

  poster: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 7h8M8 11h8M8 15h5M8 18h3"/></svg>`,

  letterhead: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18H5z"/><path d="M8 7h8M8 11h8M8 15h5M8 18h3"/></svg>`,

  idcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M5.5 15a3 3 0 0 1 5 0M13 9h5M13 12h5M13 15h3"/></svg>`,

  keychain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4"/><circle cx="8" cy="8" r="1"/><path d="m11 11 8 8M14 14l3-3M17 17l2-2"/></svg>`,
    flex: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18v4H3z"/><path d="M7 9v11M12 9v11M17 9v11"/></svg>`,

  invite: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 6 8 6 8-6"/><path d="M8 4v-1M16 4v-1"/></svg>`,

  online: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,

  letterhead: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18H5z"/><path d="M8 7h8M8 11h8M8 15h5M8 18h3"/></svg>`,
xbanner: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14v18H5z"/><path d="M5 3l14 18M19 3 5 21"/><path d="M9 3v18M15 3v18"/></svg>`,
  idcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M5.5 15a3 3 0 0 1 5 0M13 9h5M13 12h5M13 15h3"/></svg>`,
};

/* ---------- Services ----------
   Full list shown on services.html. The homepage preview reads the
   same array and just shows the first few (see data-limit on the
   #servicesGrid container in index.html). */
const services = [
  {
    title: "Flex Printing",
    slug: "flex",
    category: "Large Format",
    desc: "Durable large-format printing for signs, promotions and outdoor displays.",
    icon: "flex",
    img: "images/banner-3.webp",
    featured: true,
    tags: [
      "banner",
      "outdoor",
      "advertising",
    ],
    details: [
      "Sharp, vibrant full-color printing",
      "Custom sizes for indoor and outdoor use",
      "Ideal for shops, events and promotions",
    ],
    gallery: [
      "images/flex.webp",
      "images/banner-1.webp",
      "images/banner-2.webp",
    ],
    alt: "Custom flex banner printing",
  },
  {
    title: "Stickers",
    slug: "stickers",
    category: "Personalized",
    desc: "Custom stickers for branding, packaging, labeling and promotions.",
    icon: "sticker",
    img: "images/sticker-8.webp",
    featured: true,
    tags: [
      "labels",
      "branding",
      "packaging",
    ],
    details: [
      "Custom shapes and sizes",
      "Vibrant, high-quality printing",
      "Ideal for products, packaging and branding",
    ],
    gallery: [
      "images/sticker-1.webp",
      "images/sticker-2.webp",
      "images/sticker-3.webp",
      "images/sticker-4.webp",
      "images/sticker-5.webp",
      "images/sticker-6.webp",
      "images/sticker-7.webp",
      "images/sticker-8.webp",
      "images/sticker-9.webp",
      "images/sticker-10.webp",
    ],
    alt: "Custom printed stickers",
  },
  {
    title: "X-Banner",
    slug: "x-banner",
    category: "Large Format",
    desc: "Portable promotional banners for events, exhibitions and businesses.",
    icon: "xbanner",
    img: "images/xbanner-1.webp",
    featured: true,
    tags: [
      "display",
      "event",
      "promotion",
    ],
    details: [
      "Lightweight and easy to assemble",
      "Sharp full-color printing",
      "Ideal for events, exhibitions and shops",
    ],
    gallery: [
      "images/xbanner-1.webp",
    ],
    alt: "X-banner promotional display",
  },
  {
    title: "Forex Board",
    slug: "forex-board",
    category: "Large Format",
    desc: "Rigid board printing for clean, professional signs and displays.",
    icon: "board",
    img: "images/forex-2-1.webp",
    featured: false,
    tags: [
      "signage",
      "display",
      "board",
    ],
    details: [
      "Lightweight rigid board",
      "Smooth, high-quality print surface",
      "Custom sizes and designs available",
    ],
    gallery: [
      "images/forex-1-1.webp",
    ],
    alt: "Forex board printing",
  },
  {
    title: "Business Cards",
    slug: "business-cards",
    category: "Print & Stationery",
    desc: "Professional business cards designed to represent your brand.",
    icon: "card",
    img: "images/G-01.webp",
    featured: true,
    tags: [
      "business",
      "branding",
      "stationery",
    ],
    details: [
      "Professional custom designs",
      "Matte, glossy and premium finishes",
      "Sharp printing for logos and contact details",
    ],
    gallery: [
      "images/G-01.webp",
      "images/Business-card.webp",
    ],
    alt: "Professional business card printing",
  },
  {
    title: "Brochures",
    slug: "brochures",
    category: "Print & Stationery",
    desc: "Professional brochures for showcasing products, services and businesses.",
    icon: "brochure",
    img: "images/S-05.webp",
    featured: true,
    tags: [
      "marketing",
      "business",
      "promotion",
    ],
    details: [
      "Bi-fold, tri-fold and custom formats",
      "Professional full-color printing",
      "Ideal for products, services and company profiles",
    ],
    gallery: [
      "images/S-05.webp",
      "images/Stack.webp",
    ],
    alt: "Printed business brochures",
  },
  {
    title: "T-Shirt Printing",
    slug: "t-shirt-printing",
    category: "Personalized",
    desc: "Custom printed apparel for brands, teams, events and personal use.",
    icon: "shirt",
    img: "images/Shirt.webp",
    featured: true,
    tags: [
      "apparel",
      "dtf",
      "sublimation",
      "custom",
    ],
    details: [
      "DTF, sublimation and screen printing",
      "Custom designs and branding",
      "Available for individual and bulk orders",
    ],
    gallery: [
      "images/Shirt.webp",
      "images/Shirt2.webp",
      "images/Shirt3.webp",
    ],
    alt: "Custom printed T-shirts",
  },
  {
    title: "Self Stamps",
    slug: "self-stamps",
    category: "Photo & Awards",
    desc: "Custom self-inking stamps for offices, businesses and documents.",
    icon: "stamp",
    img: "images/stamp-1.webp",
    featured: false,
    tags: [
      "office",
      "business",
      "stamp",
    ],
    details: [
      "Custom names, logos and business details",
      "Convenient self-inking design",
      "Ideal for offices and official documents",
    ],
    gallery: [
      "images/stamp-1.webp",
    ],
    alt: "Custom self inking business stamp",
  },
  {
    title: "Cup Printing",
    slug: "cup-printing",
    category: "Personalized",
    desc: "Personalized mugs and cups for gifts, events and brand promotion.",
    icon: "cup",
    img: "images/S-07.webp",
    featured: true,
    tags: [
      "mug",
      "gift",
      "custom",
    ],
    details: [
      "Custom names, photos, logos and graphics",
      "Ideal for gifts and promotional products",
      "Vibrant, long-lasting prints",
    ],
    gallery: [
      "images/S-07.webp",
      "images/cup-1.webp",
      "images/cup-2.webp",
    ],
    alt: "Custom printed mugs and cups",
  },
  {
    title: "Digital Printing",
    slug: "digital-printing",
    category: "Print & Stationery",
    desc: "Fast, high-quality digital printing for everyday business needs.",
    icon: "print",
    img: "images/digital-1.webp",
    featured: false,
    tags: [
      "documents",
      "business",
      "color",
    ],
    details: [
      "Sharp text and vibrant colors",
      "Ideal for short and medium print runs",
      "Suitable for business and promotional materials",
    ],
    gallery: [
      "images/digital-1.webp",
    ],
    alt: "Digital printing service",
  },
  {
    title: "Photo Printing",
    slug: "photo-printing",
    category: "Photo & Awards",
    desc: "High-quality photo prints with rich detail and accurate color.",
    icon: "photo",
    img: "images/phoot-1.webp",
    featured: true,
    tags: [
      "photos",
      "prints",
      "frames",
    ],
    details: [
      "High-resolution photo printing",
      "Multiple sizes and formats",
      "Ideal for albums, frames and keepsakes",
    ],
    gallery: [
      "images/phoot-1.webp",
    ],
    alt: "High quality photo printing",
  },
  {
    title: "Invitations",
    slug: "invitation-cards",
    category: "Personalized",
    desc: "Elegant custom invitations for weddings and special occasions.",
    icon: "invite",
    img: "images/G-06.webp",
    featured: true,
    tags: [
      "wedding",
      "invitation",
      "event",
    ],
    details: [
      "Custom designs for every occasion",
      "Multiple paper and finishing options",
      "Premium printing with personalized details",
    ],
    gallery: [
      "images/G-06.webp",
    ],
    alt: "Premium custom invitation cards",
  },
  {
    title: "Medals & Trophies",
    slug: "medals-trophies",
    category: "Photo & Awards",
    desc: "Custom awards and recognition pieces for events and achievements.",
    icon: "trophy",
    img: "images/token.webp",
    featured: false,
    tags: [
      "awards",
      "sports",
      "events",
    ],
    details: [
      "Custom medals, trophies and awards",
      "Personalized names, logos and details",
      "Ideal for schools, sports and corporate events",
    ],
    gallery: [
      "images/token-1.webp",
      "images/token-2.webp",
    ],
    alt: "Custom medals and trophies",
  },
  {
    title: "Online Services",
    slug: "online-services",
    category: "Digital Services",
    desc: "Convenient digital assistance for everyday online tasks.",
    icon: "online",
    img: "images/online.webp",
    featured: false,
    tags: [
      "online",
      "forms",
      "documents",
    ],
    details: [
      "Online form filling and applications",
      "Document scanning and email services",
      "Fast and convenient digital assistance",
    ],
    gallery: [
      "images/online.webp",
    ],
    alt: "Online document and application services",
  },
  {
    title: "Photocopy",
    slug: "photocopy",
    category: "Print & Stationery",
    desc: "Fast black-and-white and color photocopying for documents.",
    icon: "copy",
    img: "images/Photocopy.webp",
    featured: false,
    tags: [
      "copy",
      "documents",
      "office",
    ],
    details: [
      "Color and black-and-white copying",
      "Clear reproduction of documents",
      "Suitable for academic and office use",
    ],
    gallery: [
      "images/Photocopy.webp",
    ],
    alt: "Color and black and white photocopy service",
  },
  {
    title: "Posters",
    slug: "posters",
    category: "Large Format",
    desc: "Bold, high-impact posters for events, promotions and advertising.",
    icon: "poster",
    img: "images/poster.webp",
    featured: true,
    tags: [
      "advertising",
      "event",
      "promotion",
    ],
    details: [
      "High-resolution vibrant printing",
      "Custom sizes and designs",
      "Ideal for events, offers and advertising",
    ],
    gallery: [
      "images/poster.webp",
    ],
    alt: "Printed promotional poster",
  },
  {
    title: "Letterheads",
    slug: "letterheads",
    category: "Print & Stationery",
    desc: "Professional branded stationery for business communication.",
    icon: "letterhead",
    img: "images/Letterhead.webp",
    featured: false,
    tags: [
      "business",
      "stationery",
      "branding",
    ],
    details: [
      "Custom branded layouts",
      "Professional paper and printing",
      "Ideal for official business communication",
    ],
    gallery: [
      "images/Letterhead.webp",
    ],
    alt: "Professional business letterhead",
  },
  {
    title: "ID Cards",
    slug: "id-cards",
    category: "Photo & Awards",
    desc: "Durable custom ID cards for schools, offices and organizations.",
    icon: "idcard",
    img: "images/idcard.webp",
    featured: false,
    tags: [
      "identity",
      "school",
      "office",
    ],
    details: [
      "Custom layouts with photos and details",
      "Durable card printing",
      "Ideal for schools, offices and organizations",
    ],
    gallery: [
      "images/idcard.webp",
    ],
    alt: "Custom printed identification cards",
  },
];


/* ---------- Portfolio / Our Work ----------
   This is now the ONLY work-showcase array on the site — it powers
   the "Our Work" preview on the homepage and the full filterable
   grid on work.html. (There used to be a separate `gallery` array
   and gallery.html page doing the same job; they've been merged
   into this one to avoid maintaining duplicate content.)
   `images` — first path is the grid thumbnail; add more paths to
   let visitors flip through extra photos of that same job.
   `categories` works the same way as in `gallery` above — list as
   many categories as apply to a given job. */
const portfolio = [

{
  title: "Business Cards",
  categories: ["Print"],
  desc: "Professional business card printing.",
  images: [
    "images/PPS01.webp",
    "images/PPS02.webp",
    "images/PPS03.webp"
  ]
},
{
  title: "Brochure",
  categories: ["Print"],
  desc: "Professional brochure printing.",
  images: [
    "images/PPS04.webp",
    "images/PPS05.webp",
    "images/PPS06.webp"
  ]
},
{
  title: "Letterhead",
  categories: ["Print"],
  desc: "Professional letterhead printing.",
  images: [
    "images/PPS07.webp",
    "images/PPS08.webp",
    "images/PPS09.webp"
  ]
},
{
  title: "Envelope",
  categories: ["Print"],
  desc: "Custom printed envelopes for businesses and organizations.",
  images: [
    "images/PPS10.webp",
    "images/PPS11.webp",
    "images/PPS12.webp"
  ]
},
{
  title: "Flyers",
  categories: ["Print"],
  desc: "Eye-catching flyer printing for promotions and marketing.",
  images: [
    "images/PPS13.webp",
    "images/PPS14.webp",
    "images/PPS15.webp"
  ]
},
{
  title: "Posters",
  categories: ["Print"],
  desc: "High-quality poster printing for promotions and events.",
  images: [
    "images/PPS16.webp",
    "images/PPS17.webp",
    "images/PPS18.webp"
  ]
},
{
  title: "Certificates",
  categories: ["Print"],
  desc: "Professional certificate printing for schools, institutes and organizations.",
  images: [
    "images/PPS19.webp",
    "images/PPS20.webp",
    "images/PPS21.webp"
  ]
},
{
  title: "Menus",
  categories: ["Print"],
  desc: "Custom menu printing for restaurants, cafes and businesses.",
  images: [
    "images/PPS22.webp",
    "images/PPS23.webp",
    "images/PPS24.webp"
  ]
},
{
  title: "Calendars",
  categories: ["Print"],
  desc: "Custom calendar printing for personal and business use.",
  images: [
    "images/PPS25.webp",
    "images/PPS26.webp",
    "images/PPS27.webp"
  ]
},
{
  title: "Booklets",
  categories: ["Print"],
  desc: "Professional booklet printing for information and promotions.",
  images: [
    "images/PPS28.webp",
    "images/PPS29.webp",
    "images/PPS30.webp"
  ]
},
{
  title: "Magazine",
  categories: ["Print"],
  desc: "High-quality magazine printing with professional finishing.",
  images: [
    "images/PPS31.webp",
    "images/PPS32.webp",
    "images/PPS33.webp"
  ]
},
{
  title: "Invoice",
  categories: ["Print"],
  desc: "Custom invoice and bill book printing for businesses.",
  images: [
    "images/PPS34.webp",
    "images/PPS35.webp",
    "images/PPS36.webp"
  ]
},
{
  title: "Digital Print",
  categories: ["Print"],
  desc: "Fast and high-quality digital printing solutions.",
  images: [
    "images/PPS37.webp",
    "images/PPS38.webp",
    "images/PPS39.webp"
  ]
},
{
  title: "Photo Print",
  categories: ["Print"],
  desc: "High-quality photo printing for personal and professional needs.",
  images: [
    "images/PPS40.webp",
    "images/PPS41.webp",
    "images/PPS42.webp"
  ]
},
{
  title: "Flex",
  categories: ["Print"],
  desc: "Durable flex printing for outdoor and promotional displays.",
  images: [
    "images/PPS43.webp",
    "images/PPS44.webp",
    "images/PPS45.webp"
  ]
},
{
  title: "Sticker",
  categories: ["Print"],
  desc: "Custom sticker printing for branding, products and promotions.",
  images: [
    "images/PPS46.webp",
    "images/PPS47.webp",
    "images/PPS48.webp"
  ]
},
{
  title: "Invitation",
  categories: ["Print"],
  desc: "Beautiful invitation printing for special occasions and events.",
  images: [
    "images/PPS49.webp",
    "images/PPS50.webp",
    "images/PPS51.webp"
  ]
},
{
  title: "Tickets",
  categories: ["Print"],
  desc: "Custom printed tickets for events and programs.",
  images: [
    "images/PPS52.webp",
    "images/PPS53.webp",
    "images/PPS54.webp"
  ]
},
{
  title: "Labels",
  categories: ["Print"],
  desc: "Custom product and packaging label printing.",
  images: [
    "images/PPS55.webp",
    "images/PPS56.webp",
    "images/PPS57.webp"
  ]
},

{
  title: "T-Shirts",
  categories: ["Apparel"],
  desc: "Custom T-shirt printing for individuals, teams and businesses.",
  images: [
    "images/PPS58.webp",
    "images/PPS59.webp",
    "images/PPS60.webp"
  ]
},
{
  title: "DTF",
  categories: ["Apparel"],
  desc: "High-quality DTF printing for custom apparel.",
  images: [
    "images/PPS61.webp",
    "images/PPS62.webp",
    "images/PPS63.webp"
  ]
},
{
  title: "Sublimation",
  categories: ["Apparel"],
  desc: "Vibrant sublimation printing for custom apparel and products.",
  images: [
    "images/PPS64.webp",
    "images/PPS65.webp",
    "images/PPS66.webp"
  ]
},
{
  title: "Screen Print",
  categories: ["Apparel"],
  desc: "Durable screen printing for custom clothing and uniforms.",
  images: [
    "images/PPS67.webp",
    "images/PPS68.webp",
    "images/PPS69.webp"
  ]
},
{
  title: "Corporate Wear",
  categories: ["Apparel"],
  desc: "Professional custom corporate wear for teams and businesses.",
  images: [
    "images/PPS70.webp",
    "images/PPS71.webp",
    "images/PPS72.webp"
  ]
},

{
  title: "X Banner",
  categories: ["Signage"],
  desc: "Portable X banner printing for promotions and events.",
  images: [
    "images/PPS73.webp",
    "images/PPS74.webp",
    "images/PPS75.webp"
  ]
},
{
  title: "Forex Board",
  categories: ["Signage"],
  desc: "Professional forex board printing for indoor and promotional signage.",
  images: [
    "images/PPS76.webp",
    "images/PPS77.webp",
    "images/PPS78.webp"
  ]
},
{
  title: "Signboards",
  categories: ["Signage"],
  desc: "Custom signboard solutions for businesses and organizations.",
  images: [
    "images/PPS79.webp",
    "images/PPS80.webp",
    "images/PPS81.webp"
  ]
},
{
  title: "2D/3D Board",
  categories: ["Signage"],
  desc: "Custom 2D and 3D signage for professional branding.",
  images: [
    "images/PPS82.webp",
    "images/PPS83.webp",
    "images/PPS84.webp"
  ]
},

{
  title: "Mugs",
  categories: ["Gifts"],
  desc: "Custom printed mugs for gifts, promotions and special occasions.",
  images: [
    "images/PPS85.webp",
    "images/PPS86.webp",
    "images/PPS87.webp"
  ]
},
{
  title: "Bottles",
  categories: ["Gifts"],
  desc: "Custom printed bottles for gifts, events and corporate branding.",
  images: [
    "images/PPS88.webp",
    "images/PPS89.webp",
    "images/PPS90.webp"
  ]
},
{
  title: "Keychains",
  categories: ["Gifts"],
  desc: "Custom keychains for gifts, promotions and branding.",
  images: [
    "images/PPS91.webp",
    "images/PPS92.webp",
    "images/PPS93.webp"
  ]
},
{
  title: "Frames",
  categories: ["Gifts"],
  desc: "Custom photo frames for memorable gifts and occasions.",
  images: [
    "images/PPS94.webp",
    "images/PPS95.webp",
    "images/PPS96.webp"
  ]
},
{
  title: "Canvas",
  categories: ["Gifts"],
  desc: "Premium canvas printing for photos, artwork and décor.",
  images: [
    "images/PPS97.webp",
    "images/PPS98.webp",
    "images/PPS99.webp"
  ]
},
{
  title: "Photo Albums",
  categories: ["Gifts"],
  desc: "Custom photo albums for preserving special memories.",
  images: [
    "images/PPS100.webp",
    "images/PPS101.webp",
    "images/PPS102.webp"
  ]
},

{
  title: "Medals",
  categories: ["Events"],
  desc: "Custom medals for sports, competitions and special events.",
  images: [
    "images/PPS103.webp",
    "images/PPS104.webp",
    "images/PPS105.webp"
  ]
},
{
  title: "Trophies",
  categories: ["Events"],
  desc: "Custom trophies and awards for competitions and achievements.",
  images: [
    "images/PPS106.webp",
    "images/PPS107.webp",
    "images/PPS108.webp"
  ]
},

{
  title: "Self Stamps",
  categories: ["Services"],
  desc: "Custom self-inking stamps for businesses and personal use.",
  images: [
    "images/PPS109.webp",
    "images/PPS110.webp",
    "images/PPS111.webp"
  ]
},
{
  title: "ID Cards",
  categories: ["Services"],
  desc: "Professional ID card printing for schools, offices and organizations.",
  images: [
    "images/PPS112.webp",
    "images/PPS113.webp",
    "images/PPS114.webp"
  ]
},
{
  title: "Online Forms",
  categories: ["Services"],
  desc: "Online form filling and digital application assistance.",
  images: [
    "images/PPS115.webp",
    "images/PPS116.webp",
    "images/PPS117.webp"
  ]
},
{
  title: "Scan & Mail",
  categories: ["Services"],
  desc: "Fast document scanning and email services.",
  images: [
    "images/PPS118.webp",
    "images/PPS119.webp",
    "images/PPS120.webp"
  ]
},
{
  title: "Xerox",
  categories: ["Services"],
  desc: "Reliable black and white and color photocopy services.",
  images: [
    "images/PPS121.webp",
    "images/PPS122.webp",
    "images/PPS123.webp"
  ]
},
{
  title: "Lamination",
  categories: ["Services"],
  desc: "Protective lamination for documents, cards and printed materials.",
  images: [
    "images/PPS124.webp",
    "images/PPS125.webp",
    "images/PPS126.webp"
  ]
},
{
  title: "Binding",
  categories: ["Services"],
  desc: "Professional document and booklet binding services.",
  images: [
    "images/PPS127.webp",
    "images/PPS128.webp",
    "images/PPS129.webp"
  ]
},
{
  title: "Document Printing",
  categories: ["Services"],
  desc: "Fast and professional document printing services.",
  images: [
    "images/PPS130.webp",
    "images/PPS131.webp",
    "images/PPS132.webp"
  ]
},
{
  title: "Graphic Design",
  categories: ["Services"],
  desc: "Creative graphic design for print, branding and digital media.",
  images: [
    "images/PPS133.webp",
    "images/PPS134.webp",
    "images/PPS135.webp"
  ]
}


];

/* ---------- Why Choose Us (shown on the homepage) ---------- */
const whyUs = [
  {
    title: "Quality Printing",
    desc: "Consistent, sharp, professional-grade results on every job.",
    icon: "quality",
  },
  {
    title: "Creative Solutions",
    desc: "Design thinking that adapts to your brand and your budget.",
    icon: "bulb",
  },
  {
    title: "Modern Technology",
    desc: "Well-maintained equipment for crisp colour and clean finishing.",
    icon: "cpu",
  },
  {
    title: "Professional Service",
    desc: "Clear communication from first message to final pickup.",
    icon: "headset",
  },
  {
    title: "Custom Requirements",
    desc: "Comfortable with unusual sizes, materials and short timelines.",
    icon: "settings",
  },
  {
    title: "Customer Satisfaction",
    desc: "We stay involved until you're genuinely happy with the print.",
    icon: "heart",
  },
];

/* ---------- How We Work (shown on the homepage) ---------- */
const process = [
  {
    num: "01",
    title: "Tell Us What You Need",
    desc: "Reach out with your idea, size and timeline.",
  },
  {
    num: "02",
    title: "Discuss Your Requirements",
    desc: "We talk through materials, finish and quantity.",
  },
  {
    num: "03",
    title: "Design & Preparation",
    desc: "Files are prepared and proofed for print.",
  },
  {
    num: "04",
    title: "Printing & Finishing",
    desc: "Production, cutting, binding or lamination.",
  },
  {
    num: "05",
    title: "Pickup / Delivery",
    desc: "Your finished order is ready for collection.",
  },
];

/* ---------- FAQ (shown on contact.html) ---------- */
const faqs = [
  {
    q: "What printing services do you provide?",
    a: "We handle digital and flex printing, banners, posters, business cards, brochures, stickers, mugs, t-shirts, invitation cards, signboards, photo printing and custom requests.",
  },
  {
    q: "Can I provide my own design?",
    a: "Yes. Send us your print-ready file, or bring a rough idea and we'll help prepare it for print.",
  },
  {
    q: "Can you handle custom printing requirements?",
    a: "Yes — unusual sizes, materials or finishes are common for us. Tell us what you need and we'll confirm what's possible.",
  },
  {
    q: "How can I place an order?",
    a: "Message us on WhatsApp, call, email, or visit the studio directly to get started.",
  },
  {
    q: "How can I discuss my requirements?",
    a: "Reach out through any contact option on this page and we'll walk through the details together.",
  },
  {
    q: "Do you provide delivery or installation?",
    a: "Delivery and on-site installation (for signage and banners) can be arranged — just mention it when you contact us.",
  },
  {
    q: "How much will my order cost?",
    a: "Pricing depends on the specific requirements and is discussed directly with the customer.",
  },
];

/* =========================================================
   TEAM  (Meet Our Team page — js/team.html)
   -----------------------------------------------------------
   Add, edit, remove or reorder team members here — the team
   page and admin/CMS both read from this one array, so the UI
   never needs to change.

   Fields:
     name        — required
     photo       — path to a photo, e.g. "images/team/name.webp"
     positions   — array of role strings, at least one
     description — a short professional bio
     email       — optional; leave "" to hide the Email button

   DEMO PLACEHOLDER DATA — the three entries below are sample
   names added only to preview the layout, at the owner's request.
   They are NOT real staff. Replace name/photo/positions/description
   with real team members before this page goes live — leave photo
   as "" to show a plain initials avatar (no broken image) until a
   real photo file exists.
   ========================================================= */
const team = [
  {
    name: "Nabin Shrestha",
    photo: "images/07.webp",
    positions: [
      "CEO",
      "Founder",
    ],
    description: "",
    email: "perfectprinters.pkr@gmail.com",
  },
  {
    name: "Kabita Shrestha",
    photo: "images/06.webp",
    positions: [
      "Managing Director",
      "",
    ],
    description: "",
    email: "perfectprinters.pkr@gmail.com",
  },
  {
    name: "Anil Shrestha",
    photo: "images/01.webp",
    positions: [
      "Graphics Designer",
      "Instructor",
    ],
    description: "",
    email: "perfectprinters.pkr@gmail.com",
  },
];
/* =========================================================
   REVIEWS CONFIG — NO API VERSION
   ---------------------------------------------------------
   This version does NOT use Google API.
   Reviews are managed manually through the reviews array
   below / your existing admin panel.
   ========================================================= */

const reviewsConfig = {
  minRating: 1,
  reviewsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ_aMUdbaVlTkRM-iGi1yZrRU",
  placeId: "ChIJ_aMUdbaVlTkRM-iGi1yZrRU",
};


/* =========================================================
   REVIEWS
   ---------------------------------------------------------
   Add real customer reviews here.

   rating:
     1 = ★
     2 = ★★
     3 = ★★★
     4 = ★★★★
     5 = ★★★★★

   source:
     "Google"
     "Facebook"
     "Walk-in"
     "WhatsApp"

   visible:
     true  = show on website
     false = hide from website

   photo:
     Optional image path.
     Leave "" to automatically use initials.
   ========================================================= */

const reviews = [
  {
    name: "Babi Shrestha",
    rating: 5,
    text: "nice service . print quality Pani ekdam ramro ra service Pani friendly ra professional cha printing KO lagi highly recommended",
    date: "2023-07-19",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "PG",
    rating: 5,
    text: "Stickers haru banako ekdam ekdam babal lagyo! Quality pani so smooth ani finishing ekdam neat xa 🔥🙌",
    date: "2026-03-23",
    source: "WhatsApp",
    photo: "",
    visible: true,
  },
  {
    name: "Gita Sunar",
    rating: 5,
    text: "Flex print ra banner design gariyeko thiyo, quality dekhda ta ekdamai khusi lagyo! Pokhara ma best print shop yahi ho 💯✨",
    date: "2026-03-24",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ranjita Gharti",
    rating: 5,
    text: "Bill pad ra visiting cards print garyeko, design neat ra quality top-notch xa. Staff haru ko behavior pani ekdam friendly chha 😊👍",
    date: "2026-03-26",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sangita 220",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-03-29",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sagar Pariyar",
    rating: 5,
    text: "A4/A3 color print ra lamination ko kaam gareko, ekdam fast service ra price pani dherai reasonable lagyo 🎯👏",
    date: "2026-03-29",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Nimrita Rai",
    rating: 5,
    text: "Logo design ra branding ko lagi ekdam trustworthy place. So satisfied with the final output! 🌟💼",
    date: "2026-03-30",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Suraj Gurung",
    rating: 5,
    text: "Stickers ra labels haru ko quality ekdam premium xa. Ekdum mitho bolne staff haru hunuhuncha 😊🔥",
    date: "2026-03-30",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Dan Rai",
    rating: 5,
    text: "Fast and reliable service! Sabai kura ekdam professional tarikale time ma handover garnubhyo 🚀💯",
    date: "2026-03-30",
    source: "WhatsApp",
    photo: "",
    visible: true,
  },
  {
    name: "Bipana Magar",
    rating: 5,
    text: "Project binding ra document print ko lagi best spot in Amarsingh Chowk! Highly recommended to everyone 📚✨",
    date: "2026-03-30",
    source: "Facebook",
    photo: "",
    visible: true,
  },
  {
    name: "PCL 3rd year",
    rating: 5,
    text: "Notes ra assignment printing ko lagi aaudai gareko, ekdam sasto ra clear print paucha yeta 💙👍",
    date: "2026-03-30",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Rambabu Kalawar",
    rating: 5,
    text: "Stickers print garya ekdam babal aayo quality! Design pani ekdam neat & clean xa 🎨🔥",
    date: "2026-03-30",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Arjun Gurung",
    rating: 5,
    text: "Nice print quality, best price, ra service pani ekdam friendly. Highly recommend garna chahanchu! ⭐🙌",
    date: "2026-03-30",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Rojina Gurung",
    rating: 5,
    text: "Stickers ra posters ko print quality ekdam solid xa. Ekdam man paryo! 🩷✨",
    date: "2026-03-31",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Prakash Ojha",
    rating: 5,
    text: "Digital printing ko quality ekdam superb! Time ma kaam sakaidinu bhayo 🤝💯",
    date: "2026-04-01",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Prem Rana",
    rating: 5,
    text: "Bill book printing ko lagi aako thiyen, quality ra paper sabai ekdam best xa 🧾🔥",
    date: "2026-04-01",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Magar Magar",
    rating: 5,
    text: "Stickers ani custom graphics printing ko lagi ekdam perfect choice ho! 🌟👍",
    date: "2026-04-02",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Khem Gurung",
    rating: 5,
    text: "Banner ra flex printing ko quality herda ekdam khusi lagyo. Very professional service! 🎯✨",
    date: "2026-04-02",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Gyaba Suraz",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-04-02",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sumit Thapa",
    rating: 5,
    text: "Quick service ra neat printing. Pokhara ma printing ko lagi best hub! 🚀👏",
    date: "2026-04-02",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sanjeev Kumar",
    rating: 5,
    text: "Document printing ra spiral binding ekdam ramro sanga gardinu bhayo. Thank you! 😊📚",
    date: "2026-04-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Krishna Chand",
    rating: 5,
    text: "Stickers ani graphic design ko kaam dherai mitho ra neat gari dinu huncha 💖🔥",
    date: "2026-04-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Santa Gurung",
    rating: 5,
    text: "Best print quality in town! Sabai kura ekdam perfect milaidinu huncha 🌟💯",
    date: "2026-04-04",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Thagi kumari",
    rating: 5,
    text: "Stickers haru print garyeko, ekdam ramro ra bright color aako xa 🌸👍",
    date: "2026-04-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sohan Gurung",
    rating: 5,
    text: "Best print design! Ekdam creative ra professional kaam garnuhuncha 🎨✨",
    date: "2026-04-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "min nepali",
    rating: 5,
    text: "Stickers ra labels ko print quality ekdam top class xa! Keep it up 👏🔥",
    date: "2026-04-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Maita gurung",
    rating: 5,
    text: "Friendly staff ra fast service. Stickers haru ta ekdamai ramro banidinu bhayo 🩷🫶",
    date: "2026-04-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ramadevi Chhetri",
    rating: 5,
    text: "Flex print ra posters ko quality ekdam bold ra clear xa. Highly recommended! 🌟💯",
    date: "2026-04-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Narsingh Thapa",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-04-11",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Rilu Gurung",
    rating: 5,
    text: "Visiting cards ra brochures print garyeko, finishing ekdam clean xa 💼✨",
    date: "2026-04-12",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Hari Narayan Shrestha",
    rating: 5,
    text: "Professional printing services with great customer care. Ekdam salla ra sahyog milcha 👍😊",
    date: "2026-04-13",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "lokmaya thapa",
    rating: 5,
    text: "Stickers ra design work ekdam neat and clean xa. Man nai paryo! 🌸💖",
    date: "2026-04-14",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Bikram Shahi",
    rating: 5,
    text: "Best printing solution in Pokhara! Fast service ra affordable price 🚀💯",
    date: "2026-04-18",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Vikas Thapa",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-04-18",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sahayatri",
    rating: 5,
    text: "Banner ra sticker printing ko lagi ekdam reliable thau ho. Great job! 🎯✨",
    date: "2026-04-18",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Dil kumari Gurung",
    rating: 5,
    text: "Color print ra lamination ekdam safa ra ramro sanga garnu bhayo 📄👍",
    date: "2026-04-20",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "eddie babu",
    rating: 5,
    text: "Stickers and custom prints ko quality ekdam solid xa. Full marks! 🔥🙌",
    date: "2026-04-20",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Raghu Rn",
    rating: 5,
    text: "Fast turnaround and amazing sticker quality. Ekdam khusi bhaye service dekhera 🌟👏",
    date: "2026-04-21",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "HAPPY Entertainment",
    rating: 5,
    text: "Event banners ra promotional stickers yahi bata banako, quality ekdam awesome! 🎉✨",
    date: "2026-04-21",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Narita Gotame",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-04-22",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Nabs Here",
    rating: 5,
    text: "Design dekhi lera print samma sabai ekdam professional tarikale garnuhuncha 💻💯",
    date: "2026-04-25",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Bhima M",
    rating: 5,
    text: "Bill pad ra sticker printing ko quality ekdam standard xa 🧾👍",
    date: "2026-04-27",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Chandra Man",
    rating: 5,
    text: "Stickers ani flex print ko lagi ekdam trusted thau ho Pokhara ma 🌟🔥",
    date: "2026-05-01",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ramji Bastola",
    rating: 5,
    text: "Quick service ra very polite staff. Stickers haru ekdam ramro aako chan 😊👏",
    date: "2026-05-01",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Jasmine Subedi",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-05-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Milan Thapa",
    rating: 5,
    text: "Affordable price ma high quality prints! Highly recommended shop 🎯✨",
    date: "2026-05-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "mehar thapa",
    rating: 5,
    text: "Visiting cards ra stickers print garyeko, finishing ekdam clean xa 💼💯",
    date: "2026-05-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Putali Gurung",
    rating: 5,
    text: "Friendly environment ra fast printing service. Ekdam ramro lagyo! 🌸🫶",
    date: "2026-05-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Kshitiz Tuk Simon",
    rating: 5,
    text: "Stickers haru ko print quality ekdam top-notch xa. Keep up the good work! 🔥👍",
    date: "2026-05-06",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "tham b. harmel",
    rating: 5,
    text: "Great print quality and professional service. Stickers haru ekdam babal chhan 🌟✨",
    date: "2026-05-06",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Aruna Paija",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-05-07",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Bishal Moogar",
    rating: 5,
    text: "Best printing experience! Fast service ra clear print quality 🚀💯",
    date: "2026-05-07",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "sarita Magar",
    rating: 5,
    text: "Custom stickers ra labels haru ekdam neat and colorful print gardinu bhayo 🎨💖",
    date: "2026-05-07",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Kopila Sigdel",
    rating: 5,
    text: "Document print ra thesis binding ko lagi best place ho. Ekdam neat work 📚👍",
    date: "2026-05-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Madan dhewaju",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-05-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sudam Kunwar",
    rating: 5,
    text: "Bill books ra letter heads print garyeko, quality ekdam professional xa 🧾✨",
    date: "2026-05-10",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Suji Kisan",
    rating: 5,
    text: "Stickers ra design printing ko lagi ekdam reliable thau. Very happy! 😊👏",
    date: "2026-05-10",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Nirmal K C",
    rating: 5,
    text: "Fast service and premium print quality. Highly recommend to all! 🌟🔥",
    date: "2026-05-10",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Om Thapa",
    rating: 5,
    text: "Nice print! Quality ekdam ramro ra clear aako xa 📄👍",
    date: "2026-05-11",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "lok kumal",
    rating: 5,
    text: "Nice print! Stickers ra flex print ko quality ekdam babal chha 🎯✨",
    date: "2026-05-11",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Lok Kumal",
    rating: 5,
    text: "Best print! Sabai printing needs ko lagi ekdam perfect thau ho 💯🚀",
    date: "2026-05-11",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Lok Kumal",
    rating: 5,
    text: "Great print, flex print ani photo print sabai ekdam top quality ma paucha 📸🔥",
    date: "2026-05-11",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Nanu Pun",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-05-13",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Jamuna Khatry",
    rating: 5,
    text: "Posters ra flyers ko design ani print quality ekdam professional xa 🌟👏",
    date: "2026-05-14",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Chantey baae",
    rating: 5,
    text: "Stickers haru ko print quality ekdam smooth ra bright xa. Love it! 💖✨",
    date: "2026-05-16",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Naujung Gurung",
    rating: 5,
    text: "Fast printing service with very friendly staff. Highly recommended! 👍😊",
    date: "2026-05-16",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Samjhana Bishowkarma",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-05-19",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sorryta Kshetry",
    rating: 5,
    text: "Custom prints ra stickers ko finishing ekdam clean xa. Very satisfied! 🌸🔥",
    date: "2026-05-21",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Salina Gurung",
    rating: 5,
    text: "Best print shop in Amarsingh Chowk! Quality ekdam excellent xa 🎯💯",
    date: "2026-05-24",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Netraa Guurung",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-06-03",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Lokendra Chand",
    rating: 5,
    text: "Visiting cards ra bill pads ko quality ekdam standard ra professional xa 💼✨",
    date: "2026-06-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Loknath Bhandari",
    rating: 5,
    text: "Fast service and great quality printing works. Keep it up! 🚀👍",
    date: "2026-06-10",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Indira Poudel",
    rating: 5,
    text: "Stickers ra photo prints haru ekdam bright ra clear aako chan 📸💖",
    date: "2026-06-10",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Hemraj Dhungana",
    rating: 5,
    text: "Professional design and printing services at a very reasonable price 🌟💯",
    date: "2026-06-15",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Susmita Budha",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-06-20",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Melina Chhetri",
    rating: 5,
    text: "Flex print ra banner ko quality ekdam awesome xa. Thank you so much! 🎉✨",
    date: "2026-07-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Kailash Bastola",
    rating: 4,
    text: "Good service! Print quality pani ekdam ramro ra fast xa 👍😊",
    date: "2026-07-27",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "dipak kumar gurung",
    rating: 5,
    text: "Best print in pokhara! Stickers ra flex printing ko lagi ekdam number one thau 🎯🔥",
    date: "2026-08-29",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Pushpa BK",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-08-31",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Namuna Dewan",
    rating: 5,
    text: "Perfect learning academy with best and friendly teachers, ani printing service pani ekdam top-notch xa 📚✨",
    date: "2026-09-01",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Suzal Gurung",
    rating: 5,
    text: "Fast and reliable printing services in Pokhara. Highly recommended! 🚀💯",
    date: "2026-09-05",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "niranjan pandit",
    rating: 5,
    text: "Best quality bill pad and service! Ekdam professional work 🧾👍",
    date: "2026-09-06",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Tulmaya Thapa",
    rating: 5,
    text: "Best print in pokhara! Stickers ra documents ko quality ekdam babal xa 🌟🔥",
    date: "2026-09-06",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Arjun Gurung",
    rating: 5,
    text: "Nice print quality, best price, highly recommend garna chahanchu! 💯👏",
    date: "2026-09-07",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Kid Gk",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-09-07",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Hom Bahadur",
    rating: 5,
    text: "Best for A3 and A4 print, color print ko quality ekdam sharp xa 📄✨",
    date: "2026-09-08",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Krishana Thapa",
    rating: 5,
    text: "Best print! Stickers ra graphics design ekdam professional level ma garnuhuncha 🎨🔥",
    date: "2026-09-08",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "krishna thapa",
    rating: 5,
    text: "Digital marketing, AI computer classes sangai printing services pani ekdam best xa 💻🌟",
    date: "2026-09-08",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Grx Ashika",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-09-08",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Lekha Bahadur",
    rating: 5,
    text: "Best print in pokhara! Quick service ra friendly staff haru hunuhuncha 🤝💯",
    date: "2026-09-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ram sharan Khadka",
    rating: 5,
    text: "Perfect printing solution bata print garayeko quality ekdam ramro xaa, ekdam salla paryo! 👍✨",
    date: "2026-09-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Unique Pariyar",
    rating: 5,
    text: "Nice print design, online form filling ra stickers ko kaam ekdam babal gari dinu huncha 💻💖",
    date: "2026-09-09",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Heaven Gurung",
    rating: 5,
    text: "Great print service! Stickers ra banners ko quality ekdam flawless xa 🎯🔥",
    date: "2026-09-13",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ammar Sunar",
    rating: 5,
    text: "Nice print shop! Fast service ra affordable rates ma sabai kaam huncha 🌟👏",
    date: "2026-09-14",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ashim Khatri",
    rating: 5,
    text: "STICKERS EKDAMM RAMRO XAA\nQUALITY NII RAMRO XAA\nMAALII CHAI MAN PARYOO 🩷🫶",
    date: "2026-09-14",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "友希",
    rating: 5,
    text: "Stickers ra custom print quality ekdam top class xa! Very happy with the service 🌸✨",
    date: "2026-09-15",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sunita Gurung",
    rating: 5,
    text: "Excellent printing service! The print quality is really good, stickers haru pani ekdam babal chan, staff are friendly and helpful, and the service is fast. Very satisfied! ❤️🔥",
    date: "2026-09-16",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Gyanu Jairu",
    rating: 5,
    text: "Best printing service in town! Stickers ra flex print ko quality ekdam solid xa 🌟💯",
    date: "2026-09-17",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Tika Gharti",
    rating: 5,
    text: "Stickers ekdamm ramro xaa! Quality nii ramro xaa, maalii chai man paryoo 🩷🫶",
    date: "2026-09-19",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Sunita Gurung",
    rating: 5,
    text: "Excellent printing service! The print quality is really good, the staff are friendly and helpful, and the service is fast. Very satisfied with the overall experience. Highly recommended! ❤️",
    date: "2026-09-17",
    source: "Facebook",
    photo: "",
    visible: true,
  },
  {
    name: "Ashim Khatri",
    rating: 5,
    text: "STICKERS EKDAMM RAMRO XAA\nQUALITY NII RAMRO XAA\nMAALII CHAI MAN PARYOO 🩷🫶",
    date: "2026-08-17",
    source: "Google",
    photo: "",
    visible: true,
  },
  {
    name: "Ram Sharan Khadka",
    rating: 5,
    text: "Perfect printing solution bata print garayeko quality ekdam ramro xaa",
    date: "2026-08-10",
    source: "WhatsApp",
    photo: "",
    visible: true,
  },
];
