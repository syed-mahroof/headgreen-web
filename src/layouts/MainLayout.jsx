import { Outlet, useLocation } from "react-router-dom";
import { useEffect, Suspense } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import MobileCTABar from "../components/MobileCTABar.jsx";

export default function MainLayout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-900 dark:bg-bg dark:text-white transition-colors duration-300">
      <Navbar />
      {/* Pages are lazy chunks. Suspend only the page area: if the whole layout
          suspended, React would hide and re-show the navbar mid-navigation and
          the mobile menu's exit animation would never finish (sheet stuck open). */}
      <main className="pt-20">
        <Suspense fallback={null}><Outlet /></Suspense>
      </main>
      <Footer />
      <MobileCTABar />
    </div>
  );
}
