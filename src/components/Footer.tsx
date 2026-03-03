"use client";

import { motion } from "framer-motion";
import { ArrowUp, Code2 } from "lucide-react";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between">
        <motion.div whileHover={{ y: -2 }} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-900 text-white">
            <Code2 size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">Axlhim</p>
            <p className="text-xs text-slate-500">Full-Stack Developer</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-2">
          {quickLinks.map((link) => (
            <motion.button
              key={link.label}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo(link.href)}
              className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <p className="text-sm text-slate-500">© {year} Axlhim. All rights reserved.</p>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
