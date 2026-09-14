import { useState, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import MainLayout from "./layouts/MainLayout.jsx";
import SplashScreen from "./components/SplashScreen.jsx";

// Route-level code-splitting — each page ships as its own chunk instead of
// all 12 routes' code loading up front in one bundle.
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Corporate = lazy(() => import("./pages/Corporate.jsx"));
const BookTrip = lazy(() => import("./pages/BookTrip.jsx"));
const Partner = lazy(() => import("./pages/Partner.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const Careers = lazy(() => import("./components/Careers.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx"));
const TermsOfService = lazy(() => import("./pages/TermsOfService.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));
const LocationInfopark = lazy(() => import("./pages/LocationInfopark.jsx"));
const LocationSmartCity = lazy(() => import("./pages/LocationSmartCity.jsx"));
const AirportTransfer = lazy(() => import("./pages/AirportTransfer.jsx"));

// Show splash once per browser session (not on every SPA navigation)
const SPLASH_KEY = "hg_splash_done";
const shouldShowSplash = !sessionStorage.getItem(SPLASH_KEY);

export default function App() {
  const [splashDone, setSplashDone] = useState(!shouldShowSplash);

  const handleSplashDone = () => {
    sessionStorage.setItem(SPLASH_KEY, "1");
    // state update happens via AnimatePresence exit — no forced re-render needed
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {!splashDone && (
          <SplashScreen
            key="splash"
            onDone={() => {
              handleSplashDone();
              // Defer state update so AnimatePresence catches the exit motion first
              setTimeout(() => setSplashDone(true), 50);
            }}
          />
        )}
      </AnimatePresence>

      <Suspense fallback={null}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/corporate" element={<Corporate />} />
            <Route path="/book" element={<BookTrip />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/partner" element={<Partner />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/kochi-infopark" element={<LocationInfopark />} />
            <Route path="/smartcity-kakkanad" element={<LocationSmartCity />} />
            <Route path="/airport-transfer" element={<AirportTransfer />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

