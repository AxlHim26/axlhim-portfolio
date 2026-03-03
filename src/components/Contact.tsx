"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactItems = [
  { label: "Email", value: "axlhim@gmail.com", href: "mailto:axlhim@gmail.com", icon: Mail },
  { label: "Phone", value: "+84 xxx xxx xxxx", href: "tel:+84xxxxxxxxx", icon: Phone },
  {
    label: "Location",
    value: "Ho Chi Minh City, Vietnam",
    href: "https://maps.google.com/?q=Ho+Chi+Minh+City",
    icon: MapPin,
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/AxlHim26", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/axlhim", icon: Linkedin },
];

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const validate = () => {
    const nextErrors: Partial<FormData> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = "Valid email is required.";
    if (!form.subject.trim()) nextErrors.subject = "Subject is required.";
    if (form.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus("success");
    setForm(initialForm);
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400";

  return (
    <section id="contact" className="section-wrap overflow-hidden">
      <div className="ambient-grid pointer-events-none absolute inset-x-0 bottom-0 h-64" />

      <motion.div
        className="pointer-events-none absolute -right-24 bottom-10 hidden h-56 w-56 lg:block"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="decor-orb h-full w-full opacity-70">
          <div className="decor-orb-grid" />
          <div className="decor-orbit" />
          <span className="decor-satellite" />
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
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">
            Let&apos;s discuss your next <span className="text-accent">project</span>
          </h2>
          <p className="section-lead">
            Share your goals and timeline. I&apos;ll respond with practical next steps.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            whileHover={{ y: -4 }}
            className="surface-panel p-6"
          >
            <span className="soft-pill mb-5">Available for new projects</span>

            <div className="space-y-3">
              {contactItems.map((item) => (
                <motion.a
                  key={item.label}
                  whileHover={{ x: 5, scale: 1.01 }}
                  href={item.href}
                  target={item.label === "Location" ? "_blank" : undefined}
                  rel={item.label === "Location" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600">
                    <item.icon size={16} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.14em] text-slate-500">{item.label}</span>
                    <span className="block text-sm font-medium text-slate-800">{item.value}</span>
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Social</p>
              <div className="flex gap-2.5">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900"
                  >
                    <social.icon size={16} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            whileHover={{ y: -4 }}
            className="surface-panel p-6 md:p-7"
          >
            {status === "success" ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={52} className="text-emerald-600" />
                <h3 className="mt-4 text-2xl font-bold text-slate-900">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-600">
                  Thanks for reaching out. I&apos;ll respond within 24 hours.
                </p>
                <motion.button
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setStatus("idle")}
                  className="btn-secondary mt-5 px-5 py-2.5 text-sm font-semibold"
                >
                  Send another message
                </motion.button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                      className={inputClass}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email address"
                      value={form.email}
                      onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                      className={inputClass}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Project subject"
                    value={form.subject}
                    onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
                    className={inputClass}
                  />
                  {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <textarea
                    rows={6}
                    placeholder="Tell me about your project goals and timeline..."
                    value={form.message}
                    onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={status === "sending" ? undefined : { y: -2, scale: 1.01 }}
                  whileTap={status === "sending" ? undefined : { scale: 0.98 }}
                  className="btn-primary w-full px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
