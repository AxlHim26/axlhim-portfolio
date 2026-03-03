"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/AxlHim26", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/axlhim", label: "LinkedIn" },
  { icon: Mail, href: "mailto:axlhim@gmail.com", label: "Email" },
];

const stats = [
  { label: "Featured Repos", value: "9+" },
  { label: "Main Languages", value: "Java / TS" },
  { label: "Core Domains", value: "Career + Edu" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32 md:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="ambient-grid absolute inset-0" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute -right-24 top-20 hidden h-[360px] w-[360px] md:block"
        >
          <div className="decor-orb h-full w-full">
            <div className="decor-orb-grid" />
            <div className="decor-orbit" />
            <div className="decor-orbit decor-orbit-reverse" />
            <span className="decor-satellite" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-16 top-[50%] hidden h-44 w-44 -translate-y-1/2 lg:block"
        >
          <div className="decor-orb h-full w-full opacity-75">
            <div className="decor-orb-grid" />
            <div className="decor-orbit decor-orbit-reverse" />
          </div>
        </motion.div>

        <motion.div
          animate={{ rotate: [18, 26, 18], y: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="decor-cube absolute right-[18%] top-24 hidden h-16 w-16 rounded-xl xl:block"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 pb-16 md:grid-cols-[1.15fr_0.85fr] md:items-center md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="soft-pill mb-6">Open for backend/frontend opportunities</span>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Java + TypeScript Full-Stack Developer
          </p>

          <h1 className="mb-5 text-4xl font-extrabold leading-[1.07] tracking-tight text-slate-900 md:text-6xl">
            I build practical products from API core to polished UI.
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            I&apos;m Axlhim. I build projects like <strong>job-hunter</strong>, <strong>gview</strong>,
            and <strong>nihongo-master</strong> using Spring Boot, Next.js, TypeScript,
            PostgreSQL, Redis, and Docker.
          </p>

          <div className="mb-8 flex flex-wrap gap-3">
            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("projects")}
              className="btn-primary px-6 py-3 text-sm font-semibold"
            >
              View Projects
              <ArrowRight size={16} />
            </motion.button>
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/AxlHim26"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-6 py-3 text-sm font-semibold"
            >
              GitHub Profile
            </motion.a>
          </div>

          <div className="mb-6 flex items-center gap-2 text-sm text-slate-600">
            <MapPin size={15} className="text-slate-500" />
            Ho Chi Minh City, Vietnam
          </div>

          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
                aria-label={link.label}
              >
                <link.icon size={17} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="surface-panel relative p-6 md:p-7"
        >
          <div className="absolute -right-6 -top-6 hidden h-14 w-14 rounded-xl border border-slate-200 bg-white/70 backdrop-blur md:block" />

          <h2 className="text-lg font-semibold text-slate-900">Profile Summary</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Active OSS contributor with projects across secure remote desktop, career platforms,
            and Japanese learning systems.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-center"
              >
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Core Stack</p>
            <p className="mt-2 text-sm text-slate-600">
              Spring Boot, Next.js, React, TypeScript, Java, PostgreSQL, Redis, Docker, Maven.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
