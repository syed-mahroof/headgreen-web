import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { initAnalytics } from "./utils/analytics.js";
import "./index.css";

// The static fallback <meta> tags in index.html exist for crawlers/link-unfurlers
// that don't execute JS. Once React mounts, <SEO> (react-helmet-async) renders its
// own per-route versions of these same tags without removing the static ones —
// strip them here so the DOM never carries duplicate/conflicting meta tags.
document.querySelectorAll('[data-fallback="true"]').forEach((el) => el.remove());

initAnalytics();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
