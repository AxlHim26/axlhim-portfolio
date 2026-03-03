"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import type { LucideIcon } from "lucide-react";
import { Monitor, Server, Workflow } from "lucide-react";

type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  title: string;
  icon: LucideIcon;
  description: string;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Monitor,
    description: "Modern web UI for production products and admin platforms.",
    skills: [
      { name: "Next.js / React", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS / Material UI", level: 86 },
      { name: "React Query / React Hook Form", level: 84 },
      { name: "Jest / Storybook", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Scalable APIs and secure services with the Spring ecosystem.",
    skills: [
      { name: "Java / Spring Boot", level: 91 },
      { name: "Spring Security", level: 87 },
      { name: "PostgreSQL / MySQL", level: 85 },
      { name: "Redis", level: 78 },
      { name: "REST API Design", level: 88 },
    ],
  },
  {
    title: "Tooling & Delivery",
    icon: Workflow,
    description: "Reliable build, test, and deployment workflows.",
    skills: [
      { name: "Docker", level: 84 },
      { name: "Maven", level: 86 },
      { name: "Git / GitHub", level: 91 },
      { name: "Unit Testing", level: 82 },
      { name: "Tailscale / Network Setup", level: 73 },
    ],
  },
];

const languages = [
  { name: "Java", value: "30.66%" },
  { name: "TypeScript", value: "22.10%" },
  { name: "JavaScript", value: "19.82%" },
  { name: "SCSS", value: "10.73%" },
  { name: "Shell", value: "2.32%" },
  { name: "PHP", value: "1.79%" },
];

const technologies = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "JavaScript",
  "HTML5",
  "CSS3",
  "MySQL",
  "PostgreSQL",
  "Java",
  "Spring Boot",
  "Docker",
  "Maven",
  "Zod",
  "React Query",
  "Jest",
  "Storybook",
];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.35 });

  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">{skill.name}</span>
        <span className="font-semibold text-slate-700">{skill.level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-slate-700"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.12, triggerOnce: true });

  return (
    <section id="skills" className="section-wrap overflow-hidden">
      <div className="ambient-grid pointer-events-none absolute left-0 right-0 top-10 h-56" />

      <motion.div
        className="pointer-events-none absolute right-[-72px] top-[28%] hidden h-40 w-40 lg:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="decor-orb h-full w-full opacity-65">
          <div className="decor-orb-grid" />
          <div className="decor-orbit" />
        </div>
      </motion.div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="section-heading"
        >
          <p className="section-kicker">Skills</p>
          <h2 className="section-title">
            Language and framework stack from <span className="text-accent">real repositories</span>
          </h2>
          <p className="section-lead">
            Current focus areas based on projects like gview, job-hunter, and nihongo-master.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-5 md:grid-cols-3"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.article
              key={category.title}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="surface-panel p-6"
            >
              <div className="mb-5 flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                  <category.icon size={16} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{category.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={categoryIndex * 0.1 + skillIndex * 0.05}
                  />
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-[0.85fr_1.15fr]">
          <motion.div whileHover={{ y: -4 }} className="surface-panel p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Most used languages
            </p>
            <div className="space-y-2.5">
              {languages.map((language) => (
                <motion.div
                  key={language.name}
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                >
                  <span className="font-medium text-slate-700">{language.name}</span>
                  <span className="text-slate-600">{language.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -4 }} className="surface-panel p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Languages, frameworks, tools
            </p>
            <div className="flex flex-wrap gap-2.5">
              {technologies.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -2, scale: 1.05 }}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
