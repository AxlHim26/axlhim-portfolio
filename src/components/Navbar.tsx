"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const marker = window.scrollY + 140;
      let current = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && marker >= section.offsetTop) current = id;
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="mx-auto max-w-6xl px-4 pt-4 md:px-6">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl border px-4 py-3 md:px-6",
              scrolled
                ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur"
                : "border-slate-200 bg-white/85 backdrop-blur"
            )}
          >
            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-2.5"
              aria-label="Home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-900 text-white">
                <Code2 size={17} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">Axlhim</span>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-slate-500">Portfolio</span>
              </span>
            </motion.button>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const section = link.href.replace("#", "");
                const isActive = activeSection === section;

                return (
                  <li key={link.label}>
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => scrollTo(link.href)}
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:text-slate-900"
                      )}
                    >
                      {link.label}
                    </motion.button>
                  </li>
                );
              })}
            </ul>

            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("#contact")}
              className="btn-primary hidden px-4 py-2 text-sm font-semibold md:inline-flex"
            >
              Contact
            </motion.button>

            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed left-4 right-4 top-[86px] z-40 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg md:hidden"
          >
            <ul className="space-y-1">
              {navLinks.map((link) => {
                const section = link.href.replace("#", "");
                const isActive = activeSection === section;

                return (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={cn(
                        "w-full rounded-lg px-4 py-3 text-left text-sm font-medium",
                        isActive ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
            <motion.button
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("#contact")}
              className="btn-primary mt-3 w-full px-4 py-2.5 text-sm font-semibold"
            >
              Start a Project
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
