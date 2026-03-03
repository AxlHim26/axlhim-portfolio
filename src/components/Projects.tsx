"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  ExternalLink,
  Github,
  Globe,
  ListTodo,
  Monitor,
  Server,
  ShoppingCart,
  Wrench,
} from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  category: "frontend" | "backend" | "fullstack" | "desktop";
  role: string;
  year: string;
  impact: string;
  github: string;
  demo?: string;
  icon: LucideIcon;
};

const projects: Project[] = [
  {
    title: "nihongo-master-fe",
    description:
      "Miraigo Web Application - production-ready frontend platform for Japanese language learning.",
    tags: ["typescript", "nextjs", "material-ui", "react-query", "react-hook-form", "zod"],
    category: "frontend",
    role: "Frontend Platform",
    year: "2025",
    impact: "Core learner-facing interface with modern form and data state architecture.",
    github: "https://github.com/AxlHim26/nihongo-master-fe",
    icon: Globe,
  },
  {
    title: "nihongo-master-be",
    description: "Miraigo Backend Service - scalable RESTful API built with Spring Boot.",
    tags: ["java", "spring-boot", "spring-security", "postgresql", "spring-data-redis", "docker"],
    category: "backend",
    role: "Backend Service",
    year: "2025",
    impact: "Secure API layer for authentication, content, and platform data processing.",
    github: "https://github.com/AxlHim26/nihongo-master-be",
    icon: Server,
  },
  {
    title: "nihongo-master-admin",
    description: "Administrative dashboard for Miraigo with management flows and role-based controls.",
    tags: ["typescript", "nextjs", "material-ui", "tailwindcss", "react-query"],
    category: "frontend",
    role: "Admin Dashboard",
    year: "2025",
    impact: "Centralized admin operations for managing platform resources.",
    github: "https://github.com/AxlHim26/nihongo-master-admin",
    icon: ListTodo,
  },
  {
    title: "job-hunter-fe",
    description: "Modern frontend for a smart job-hunting platform connecting candidates and recruiters.",
    tags: ["react", "typescript", "vite", "tailwind", "jest", "storybook", "husky"],
    category: "frontend",
    role: "Frontend Client",
    year: "2025",
    impact: "Production UI for candidate/recruiter workflows and hiring interactions.",
    github: "https://github.com/AxlHim26/job-hunter-fe",
    icon: BriefcaseBusiness,
  },
  {
    title: "job-hunter-be",
    description: "Scalable backend API for career platform with authentication, matching, and RBAC.",
    tags: ["java", "spring-boot", "spring-security", "postgresql", "docker", "unit-testing"],
    category: "backend",
    role: "Backend API",
    year: "2025",
    impact: "Provides secure service layer for identity, roles, and job matching logic.",
    github: "https://github.com/AxlHim26/job-hunter-be",
    icon: Server,
  },
  {
    title: "gview-app",
    description:
      "JavaFX-based remote desktop client for secure real-time screen sharing and remote control.",
    tags: ["javafx", "javafx-gui", "maven", "tailscale", "social-network"],
    category: "desktop",
    role: "Desktop Client",
    year: "2025",
    impact: "Implements low-latency remote interaction experience on Java desktop stack.",
    github: "https://github.com/AxlHim26/gview-app",
    icon: Monitor,
  },
  {
    title: "gview-server",
    description: "Backend service powering the secure remote desktop infrastructure for GView.",
    tags: ["java", "spring-boot", "maven", "tailscale"],
    category: "backend",
    role: "Remote Core API",
    year: "2025",
    impact: "Handles secure coordination for remote desktop sessions.",
    github: "https://github.com/AxlHim26/gview-server",
    icon: Wrench,
  },
  {
    title: "vanilla-ts-order-app",
    description: "Lightweight TypeScript order application focused on clean architecture and simplicity.",
    tags: ["typescript", "vanilla-ts"],
    category: "frontend",
    role: "Web App",
    year: "2025",
    impact: "Practical TS-first project for robust front-end fundamentals.",
    github: "https://github.com/AxlHim26/vanilla-ts-order-app",
    icon: ShoppingCart,
  },
  {
    title: "comic-application",
    description: "Java comic application published as a public project with community stars.",
    tags: ["java"],
    category: "fullstack",
    role: "Application Project",
    year: "2025",
    impact: "Public Java project with active community engagement.",
    github: "https://github.com/AxlHim26/comic-application",
    icon: Globe,
  },
];

const categories = [
  { label: "All", value: "all" as const },
  { label: "Frontend", value: "frontend" as const },
  { label: "Backend", value: "backend" as const },
  { label: "Fullstack", value: "fullstack" as const },
  { label: "Desktop", value: "desktop" as const },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -8 }}
      className="surface-panel flex h-full flex-col p-5"
    >
      <div className="mb-4 flex items-start justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
          <project.icon size={16} />
        </span>
        <div className="flex gap-2">
          <motion.a
            whileHover={{ y: -2, scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900"
          >
            <Github size={15} />
          </motion.a>
          {project.demo && (
            <motion.a
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Demo`}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900"
            >
              <ExternalLink size={15} />
            </motion.a>
          )}
        </div>
      </div>

      <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
        {project.role} • {project.year}
      </p>
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{project.title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-600">{project.description}</p>

      <div className="mb-4 mt-auto flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <motion.span
            key={tag}
            whileHover={{ y: -2, scale: 1.04 }}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
          >
            {tag}
          </motion.span>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        Impact: {project.impact}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]["value"]>("all");

  const filteredProjects =
    filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section-wrap overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -left-16 top-20 hidden h-44 w-44 lg:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="decor-orb h-full w-full opacity-62">
          <div className="decor-orb-grid" />
          <div className="decor-orbit" />
          <div className="decor-orbit decor-orbit-reverse" />
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute right-12 top-28 hidden h-14 w-14 rounded-xl lg:block decor-cube"
        animate={{ y: [0, -8, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="section-heading"
        >
          <p className="section-kicker">Projects</p>
          <h2 className="section-title">
            Real repositories and <span className="text-accent">production-oriented builds</span>
          </h2>
          <p className="section-lead">
            Portfolio projects sourced from github.com/AxlHim26 across frontend, backend, and desktop systems.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <motion.button
              key={category.value}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setFilter(category.value)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                filter === category.value
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={`${project.title}-${filter}`} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <motion.a
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="https://github.com/AxlHim26"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-6 py-2.5 text-sm font-semibold"
          >
            <Github size={15} />
            More on GitHub
          </motion.a>
        </div>
      </div>
    </section>
  );
}
