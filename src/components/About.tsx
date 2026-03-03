"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BadgeCheck, BriefcaseBusiness, Calendar, Code, MapPin } from "lucide-react";

const stats = [
  { value: "2+", label: "Years Experience", icon: Calendar },
  { value: "9+", label: "Public Repositories", icon: Code },
  { value: "3", label: "Main Product Domains", icon: BriefcaseBusiness },
];

const highlights = [
  "Built real ecosystems: gview, job-hunter, and nihongo-master.",
  "Strong Java/Spring backend combined with modern TypeScript frontend.",
  "Focus on maintainability, security, and production-readiness.",
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="section-wrap">
      <motion.div
        className="pointer-events-none absolute -left-14 top-20 hidden h-36 w-36 lg:block"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="decor-orb h-full w-full opacity-65">
          <div className="decor-orb-grid" />
          <div className="decor-orbit decor-orbit-reverse" />
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute -right-10 bottom-16 hidden h-28 w-28 xl:block"
        animate={{ y: [0, 10, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="decor-cube h-full w-full rounded-2xl" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="section-heading"
        >
          <p className="section-kicker">About</p>
          <h2 className="section-title">
            Building products with clarity and <span className="text-accent">engineering quality</span>
          </h2>
          <p className="section-lead">
            I build and maintain practical applications from secure backend services to responsive
            frontend experiences, with a focus on real-world deployment quality.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="surface-panel p-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-slate-900">Hi, I&apos;m Axlhim</h3>
              <span className="soft-pill">
                <BadgeCheck size={14} />
                Open to work
              </span>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-slate-600">
              <p>
                I specialize in full-stack development with Java/Spring Boot and
                React/Next.js/TypeScript to build reliable, scalable products.
              </p>
              <p>
                My projects include remote desktop infrastructure (gview), career platform services
                (job-hunter), and Japanese learning systems (nihongo-master).
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary px-5 py-2.5 text-sm font-semibold"
              >
                View Projects
              </motion.button>
              <motion.button
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-secondary px-5 py-2.5 text-sm font-semibold"
              >
                Work With Me
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="space-y-4"
          >
            <motion.div whileHover={{ y: -3 }} className="surface-panel p-5">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-600">
                <MapPin size={15} className="text-slate-500" />
                Ho Chi Minh City, Vietnam
              </div>
              <p className="text-sm text-slate-600">Remote-friendly and comfortable across time zones.</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="surface-panel p-4 text-center"
                >
                  <stat.icon size={16} className="mx-auto mb-2 text-slate-600" />
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div whileHover={{ y: -3 }} className="surface-panel p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Principles</p>
              <div className="space-y-2.5">
                {highlights.map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 4 }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
