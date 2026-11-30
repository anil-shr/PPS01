/* =========================================================
   PERFECT PRINTERS — LIVE GOOGLE REVIEWS
   ---------------------------------------------------------
   Optional. If js/data.js's `reviewsConfig` has no placeId or
   apiKey, this file does nothing and js/render.js falls back to
   the plain `reviews` array exactly as before.

   What's actually live here: the star rating and review COUNT
   come straight from Google every time the cache expires. The
   review TEXT is capped at 5 by Google's API itself — that limit
   is not something this site, or any other tool, can lift. The
   rest of the carousel is filled from the `reviews` array, which
   you keep in js/data.js or the admin panel.

   Requires a Maps JavaScript API key with the Places API enabled,
   restricted (HTTP referrer) to the real domain this runs on —
   see the comment above `reviewsConfig` in js/data.js.
   ========================================================= */

(function () {
  "use strict";

  const CACHE_KEY = "pp_live_reviews_cache_v1";
  const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12h — keeps Google API calls (and billing) low

  function readCache() {
    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.time > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch {
      return null; // private browsing, storage disabled, or corrupt entry
    }
  }

  function writeCache(data) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
    } catch {
      /* non-fatal — the next page load just fetches again */
    }
  }

  function loadMapsScript(apiKey) {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.maps && window.google.maps.places) {
        resolve();
        return;
      }
      const callbackName = "__ppGoogleMapsReady_" + Date.now();
      window[callbackName] = () => resolve();
      const script = document.createElement("script");
      script.src =
        "https://maps.googleapis.com/maps/api/js?key=" +
        encodeURIComponent(apiKey) +
        "&libraries=places&callback=" +
        callbackName;
      script.async = true;
      script.onerror = () => reject(new Error("Could not load the Google Maps script."));
      document.head.appendChild(script);
    });
  }

  function fetchPlaceDetails(placeId) {
    return new Promise((resolve, reject) => {
      const attributionNode = document.createElement("div"); // required by the API, never shown
      const service = new google.maps.places.PlacesService(attributionNode);
      service.getDetails(
        { placeId, fields: ["name", "rating", "user_ratings_total", "reviews", "url"] },
        (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) resolve(place);
          else reject(new Error("Places API returned status: " + status));
        }
      );
    });
  }

  /* Google's `reviews[]` has no stable id — `time` (a unix
     timestamp) is the closest thing to one, and what the admin
     panel's per-review hide toggle keys against. */
  function normalize(place) {
    return {
      rating: typeof place.rating === "number" ? place.rating : null,
      total: typeof place.user_ratings_total === "number" ? place.user_ratings_total : null,
      url: place.url || null,
      fetchedAt: Date.now(),
      reviews: (place.reviews || []).map((r) => ({
        name: r.author_name || "Google user",
        rating: r.rating || 0,
        text: r.text || "",
        time: r.time || 0,
        relative: r.relative_time_description || "",
        photo: r.profile_photo_url || "",
        source: "Google",
        live: true,
      })),
    };
  }

  /* Resolves to null on any failure or missing config — callers
     always have a working fallback (the static `reviews` array),
     so a Google outage or a bad key never breaks the page. */
  async function getLiveReviews(cfg) {
    if (!cfg || !cfg.placeId || !cfg.apiKey) return null;

    const cached = readCache();
    if (cached) return cached;

    try {
      await loadMapsScript(cfg.apiKey);
      const place = await fetchPlaceDetails(cfg.placeId);
      const data = normalize(place);
      writeCache(data);
      return data;
    } catch (err) {
      console.warn("Live Google reviews unavailable — showing saved reviews instead.", err);
      return null;
    }
  }

  window.PPGoogleReviews = { getLiveReviews };
})();
