/* =========================================================
   PERFECT PRINTERS — COOKIE CONSENT
   Minimal banner that gates Google Analytics behind consent.
   Google Consent Mode already defaults analytics_storage to
   "denied" in the gtag snippet at the top of every page — this
   file only updates that to "granted" once the visitor agrees,
   and remembers the choice in localStorage so we don't ask again.
   ========================================================= */
(function () {
  var STORAGE_KEY = "cookie_consent"; // "granted" | "denied"

  function updateConsent(value) {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: value });
    }
  }

  var saved = null;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable (private mode, etc.) — treat as not yet decided */
  }

  if (saved === "granted" || saved === "denied") {
    updateConsent(saved);
    return; // choice already made, no banner needed
  }

  function buildBanner() {
    var banner = document.createElement("div");
    banner.className = "cookie-banner";
    banner.id = "cookieBanner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Cookie notice");
    banner.innerHTML =
      '<div class="cookie-banner-inner">' +
      '<p class="cookie-banner-text">We use a small number of cookies, including optional analytics cookies to understand site usage. See our <a href="cookie-policy.html">Cookie Policy</a>.</p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="btn btn-outline btn-sm" id="cookieDecline">Necessary Only</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="cookieAccept">Accept</button>' +
      "</div></div>";
    document.body.appendChild(banner);

    function dismiss(value) {
      try {
        window.localStorage.setItem(STORAGE_KEY, value);
      } catch (e) {
        /* ignore — worst case we ask again next visit */
      }
      updateConsent(value);
      banner.classList.remove("open");
      window.setTimeout(function () {
        banner.remove();
      }, 300);
    }

    document
      .getElementById("cookieAccept")
      .addEventListener("click", function () {
        dismiss("granted");
      });
    document
      .getElementById("cookieDecline")
      .addEventListener("click", function () {
        dismiss("denied");
      });

    requestAnimationFrame(function () {
      banner.classList.add("open");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildBanner);
  } else {
    buildBanner();
  }
})();
