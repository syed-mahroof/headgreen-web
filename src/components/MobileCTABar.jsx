import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Zap } from "lucide-react";
import useScrolled from "../hooks/useScrolled.js";
import { WHATSAPP_NUMBER } from "../utils/formSubmit.jsx";
import { trackEvent } from "../utils/analytics.js";

// Pages that are already a form (or the CTA's own destination) don't need the bar.
const HIDDEN_ON = ["/corporate", "/book", "/partner", "/careers"];

/**
 * Mobile-only bottom bar with the primary CTA, shown once the hero is passed.
 * Steps aside while the footer is on screen (it carries the same contacts)
 * and while a form field has focus (so it never floats above the keyboard).
 */
export default function MobileCTABar() {
  const { pathname } = useLocation();
  const pastHero = useScrolled(typeof window !== "undefined" ? window.innerHeight * 0.8 : 500);
  const [footerVisible, setFooterVisible] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const isField = (el) => el?.matches?.("input, textarea, select");
    const onIn = (e) => isField(e.target) && setTyping(true);
    const onOut = (e) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const show = pastHero && !footerVisible && !typing && !HIDDEN_ON.includes(pathname);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="mobile-cta"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-slate-200/70 bg-white/85 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.07] dark:bg-[#050816]/85 lg:hidden"
        >
          <Link
            to="/corporate"
            onClick={() => trackEvent("cta_click", { location: "mobile_bar" })}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-[15px] font-semibold text-black shadow-[0_6px_20px_-6px_rgba(16,185,129,0.55)] transition-transform duration-150 active:scale-[0.97]"
          >
            <Zap size={17} /> Request Free Demo
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with HeadGreen on WhatsApp"
            onClick={() => trackEvent("contact_click", { method: "whatsapp_bar" })}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-emerald-600 transition-transform duration-150 active:scale-[0.94] dark:border-white/10 dark:bg-white/[0.04] dark:text-emerald-400"
          >
            <MessageCircle size={20} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
