import React, { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Mail, Menu, X } from "lucide-react";
import { EMAIL_URL, CV_URL, CV_FILENAME, externalProps } from "./contact";

const MENU_ITEMS = [
  { name: "About", path: "about" },
  { name: "Projects", path: "projects" },
  { name: "Testimonials", path: "testimonials" },
  { name: "Certificates", path: "professionalcertificates" },
  { name: "Contact", path: "contact" },
];

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400";

// "Download CV" + "Hire Me", shared by the desktop bar and the mobile menu
function NavActions() {
  return (
    <>
      <a
        href={CV_URL}
        download={CV_FILENAME}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium
                    text-gray-300 transition hover:bg-white/10 hover:text-white ${focusRing}`}
      >
        <Download size={16} /> Download CV
      </a>
      <a
        href={EMAIL_URL}
        {...externalProps(EMAIL_URL)}
        className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-linear-to-r from-purple-600 to-pink-600
                    px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 ${focusRing}`}
      >
        <Mail size={16} /> Hire Me
      </a>
    </>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Only the desktop links track the scroll position; the mobile menu reuses the result
  const linkProps = ({ path }) => ({
    to: path,
    href: `#${path}`,
    smooth: true,
    duration: 500,
    "aria-current": active === path ? "true" : undefined,
  });

  return (
    <nav aria-label="Main" className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex w-full max-w-5xl items-center justify-between rounded-full border border-white/10 pl-6 pr-3
                    text-white shadow-xl backdrop-blur-xl transition-all duration-300
                    ${scrolled || mobileOpen ? "bg-neutral-950/85 py-1.5" : "bg-neutral-950/40 py-3"}`}
      >
        {/* Logo */}
        <ScrollLink
          to="home"
          href="#home"
          smooth={true}
          duration={500}
          onClick={() => setMobileOpen(false)}
          aria-label="Youssef Abd El Baky – back to top"
          className={`group flex h-10 cursor-pointer select-none items-center rounded-md ${focusRing}`}
        >
          <span
            className="text-[28px] font-black italic leading-none tracking-tighter pr-[0.12em]
                       bg-clip-text text-transparent
                       bg-[linear-gradient(180deg,#ffb347_0%,#ff6a3d_25%,#ff3d8b_50%,#b43dff_75%,#3d7bff_100%)]
                       transition-transform duration-300 group-hover:scale-105"
          >
            YA
          </span>
        </ScrollLink>

        {/* Desktop links */}
        <ul className="hidden items-center lg:flex">
          {MENU_ITEMS.map((item) => (
            <li key={item.path}>
              <ScrollLink
                {...linkProps(item)}
                spy={true}
                offset={-90}
                onSetActive={() => setActive(item.path)}
                onSetInactive={() => setActive((cur) => (cur === item.path ? "" : cur))}
                className={`relative block cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                  active === item.path ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {active === item.path && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-inset ring-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{item.name}</span>
              </ScrollLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 lg:flex">
          <NavActions />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full text-gray-200 transition hover:bg-white/10 lg:hidden ${focusRing}`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mt-3 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-white/10 bg-neutral-950/95 p-3
                       text-white shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <ul>
              {MENU_ITEMS.map((item) => (
                <li key={item.path}>
                  <ScrollLink
                    {...linkProps(item)}
                    onClick={() => setMobileOpen(false)}
                    className={`block cursor-pointer rounded-2xl px-4 py-3.5 text-lg font-medium transition-colors ${focusRing} ${
                      active === item.path ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <NavActions />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
