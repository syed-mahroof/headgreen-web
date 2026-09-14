/**
 * analytics.js — optional, env-gated GA4 loader.
 * No-ops entirely unless VITE_GA_MEASUREMENT_ID is set, so the site
 * ships with zero tracking (and zero third-party script) by default.
 *
 * To enable: set VITE_GA_MEASUREMENT_ID in .env, and add
 * https://www.googletagmanager.com to script-src and
 * https://www.google-analytics.com https://www.googletagmanager.com
 * to connect-src in customHttp.yml's Content-Security-Policy —
 * otherwise the browser will silently block the GA request.
 */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";

let initialized = false;

export function initAnalytics() {
  if (!GA_ID || initialized || typeof document === "undefined") return;
  initialized = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
}

// Fires a GA4 event; silently does nothing if analytics isn't configured.
export function trackEvent(name, params = {}) {
  if (!GA_ID || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}
