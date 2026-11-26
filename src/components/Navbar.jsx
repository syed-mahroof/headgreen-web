import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { Zap, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform, useDragControls, animate, useScroll, useSpring } from "framer-motion";
import useScrolled from "../hooks/useScrolled.js";
import { NAV_LINKS } from "../data/site.js";
import logo from "../assets/logo.webp";

const MENU_SPRING = { type: "spring", stiffness: 380, damping: 30 };

export default function Navbar() {
  // At the very top the hero runs up behind the header, so the header is
  // fully clear. As soon as content starts sliding under it, it turns to
  // glass so the logo never collides with the headline.
  const scrolled = useScrolled(12);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const toggleRef = useRef(null);
  // Reading progress for the desktop navbar line; a stiff spring smooths
  // wheel steps without visibly lagging behind the scroll.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 320, damping: 40, restDelta: 0.001 });
  const closeMenu = useCallback(() => setOpen(false), []);
  const { pathname } = useLocation();

  // Close on navigation, and if the viewport grows past the mobile breakpoint
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          scrolled || open
            ? "bg-white/75 dark:bg-[#050816]/75 border-b border-slate-200/50 dark:border-white/[0.06] backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_24px_-4px_rgba(0,0,0,0.08),inset_0_-1px_0_rgba(255,255,255,0.4)] dark:shadow-[0_1px_24px_-4px_rgba(0,0,0,0.5),inset_0_-1px_0_rgba(255,255,255,0.05)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2 z-50" onClick={() => setOpen(false)}>
            <img src={logo} alt="HeadGreen! Premium EV Cab Service Logo" className="h-9 w-auto" />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight font-montserrat text-[#539242] leading-none">
                HeadGreen!<sup className="align-super text-[0.45em] font-medium opacity-70 tracking-normal">&trade;</sup>
              </span>
              <span className="font-syne mt-1 text-[7.5px] font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-zinc-400">
                DRIVE <span className="text-[#539242]">GREEN</span>, LIVE <span className="text-[#539242]">CLEAN</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-2 lg:flex" onMouseLeave={() => setHovered(null)}>
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onMouseEnter={() => setHovered(l.to)}
                onFocus={() => setHovered(l.to)}
                onBlur={() => setHovered(null)}
                className={({ isActive }) =>
                  `relative isolate px-4 py-2.5 text-sm font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-emerald-600 dark:text-primary"
                      : "text-slate-600 hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {hovered === l.to && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 -z-10 rounded-full bg-slate-900/[0.04] dark:bg-white/[0.05]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {l.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-emerald-600 dark:bg-primary"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block z-50">
            <Link
              to="/corporate"
              className="btn-primary btn-shine overflow-hidden flex items-center gap-1.5 hover:-translate-y-0.5 active:scale-[0.97] transition-transform shadow-[0_4px_20px_-4px_rgba(0,186,124,0.4)] dark:shadow-[0_4px_20px_-4px_rgba(0,232,122,0.4)]"
            >
              <Zap size={16} /> Request Demo
            </Link>
          </div>

          {/* Mobile toggle — "charge level": centred bars growing downward to a
              full green base, like a battery filling. Morphs into an X when open. */}
          <motion.button
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-50 -mr-2.5 flex h-11 w-11 items-center justify-center rounded-full text-slate-800 transition-colors duration-150 active:bg-slate-900/[0.06] dark:text-white dark:active:bg-white/[0.08] lg:hidden"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="flex h-[14px] w-[22px] flex-col items-center justify-between">
              <motion.span
                className="block h-[2px] rounded-full bg-current"
                initial={false}
                animate={open ? { width: 22, y: 6, rotate: 45 } : { width: 8, y: 0, rotate: 0 }}
                transition={MENU_SPRING}
              />
              <motion.span
                className="block h-[2px] rounded-full bg-current"
                initial={false}
                animate={open ? { width: 0, opacity: 0 } : { width: 15, opacity: 1 }}
                transition={MENU_SPRING}
              />
              <motion.span
                className={`block h-[2px] rounded-full transition-colors duration-300 ${open ? "bg-current" : "bg-emerald-500 dark:bg-emerald-400"}`}
                initial={false}
                animate={open ? { width: 22, y: -6, rotate: -45 } : { width: 22, y: 0, rotate: 0 }}
                transition={MENU_SPRING}
              />
            </span>
          </motion.button>
        </div>

        {/* Scroll progress — desktop only (phones have the sticky CTA bar) */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 hidden h-[2px] origin-left bg-gradient-to-r from-emerald-500 to-teal-400 lg:block"
          style={{ scaleX: progress }}
        />
      </header>

      {/* Mobile menu — bottom sheet so every link sits in thumb reach */}
      <AnimatePresence>
        {open && <MobileMenuSheet key="mobile-menu" onClose={closeMenu} returnFocusRef={toggleRef} />}
      </AnimatePresence>
    </>
  );
}


// iOS sheet curve (Vaul): steep start, gentle settle.
const SHEET_EASE = [0.32, 0.72, 0, 1];

function MobileMenuSheet({ onClose, returnFocusRef }) {
  const sheetRef = useRef(null);
  const listRef = useRef(null);
  // Outer layer animates enter/exit; inner layer owns the drag offset.
  // The scrim fades with the drag (derived from the same value), so the two
  // stay in lockstep while the finger moves.
  const dragY = useMotionValue(0);
  const dragFade = useTransform(dragY, [0, 420], [1, 0]);
  const dragControls = useDragControls();

  // Focus into the sheet, trap Tab, close on Escape, hand focus back on close.
  useEffect(() => {
    const sheet = sheetRef.current;
    const returnTo = returnFocusRef.current;
    sheet?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab" || !sheet) return;
      const items = sheet.querySelectorAll("a[href], button:not([disabled])");
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      returnTo?.focus({ preventScroll: true });
    };
  }, [onClose, returnFocusRef]);

  // Drag from anywhere on the sheet, except inside the link list when it
  // actually scrolls (short landscape screens) so native scrolling wins there.
  const startDrag = (e) => {
    const list = listRef.current;
    if (list && list.scrollHeight > list.clientHeight && list.contains(e.target)) return;
    dragControls.start(e);
  };

  return (
    <div className="lg:hidden">
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 z-[60]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4 } }}
        exit={{ opacity: 0, transition: { duration: 0.35 } }}
        onClick={onClose}
      >
        <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" style={{ opacity: dragFade }} />
      </motion.div>
      <motion.div
        className="fixed inset-x-0 bottom-0 z-[70]"
        initial={{ y: "100%" }}
        animate={{ y: 0, transition: { duration: 0.5, ease: SHEET_EASE } }}
        exit={{ y: "100%", transition: { duration: 0.4, ease: SHEET_EASE } }}
      >
      <motion.div
        ref={sheetRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        tabIndex={-1}
        className="flex max-h-[85dvh] flex-col rounded-t-[28px] border-t border-slate-200/80 bg-white/95 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.25)] outline-none backdrop-blur-2xl dark:border-white/10 dark:bg-[#0a1020]/95 dark:shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.7)]"
        style={{ y: dragY, touchAction: "none" }}
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0 }}
        dragElastic={{ top: 0.06, bottom: 0 }}
        dragMomentum={false}
        onPointerDown={startDrag}
        onDragEnd={(_, info) => {
          // Dismiss on distance or a quick flick; otherwise spring home,
          // carrying the release velocity so it never feels like a snap.
          if (info.offset.y > 110 || info.velocity.y > 500) onClose();
          else animate(dragY, 0, { type: "spring", stiffness: 520, damping: 42, velocity: info.velocity.y });
        }}
      >
        {/* Grab handle — visible affordance for drag-to-close */}
        <div className="flex shrink-0 justify-center pb-2 pt-3">
          <span className="h-1.5 w-10 rounded-full bg-slate-300 dark:bg-white/20" />
        </div>

        <nav ref={listRef} aria-label="Mobile" className="flex flex-col gap-1 overflow-y-auto overscroll-contain px-3 pt-1" style={{ touchAction: "pan-y" }}>
          {NAV_LINKS.map((l, i) => (
            <motion.div
              key={l.to}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.035, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <NavLink
                to={l.to}
                end={l.to === "/"}
                onClick={onClose}
                draggable={false}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold tracking-tight transition-[transform,background-color] duration-150 active:scale-[0.98] ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-primary"
                      : "text-slate-800 active:bg-slate-900/[0.04] dark:text-white/90 dark:active:bg-white/[0.05]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive
                      ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-primary" />
                      : <ArrowUpRight aria-hidden="true" size={16} className="text-slate-300 dark:text-white/25" />}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <div className="shrink-0 px-6 pt-4">
          <Link
            to="/corporate"
            onClick={onClose}
            draggable={false}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-4 text-base font-bold text-white shadow-[0_8px_30px_-6px_rgba(0,186,124,0.5)] transition-transform duration-150 active:scale-[0.97] dark:bg-primary dark:text-[#050816] dark:shadow-[0_8px_30px_-6px_rgba(0,232,122,0.4)]"
          >
            <Zap size={18} /> Request Free Fleet Demo
          </Link>
        </div>
      </motion.div>
      </motion.div>
    </div>
  );
}
