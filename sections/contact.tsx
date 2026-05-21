"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SiGithub, SiInstagram } from "react-icons/si";
import { Container } from "@/components/layout/container";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const formFieldVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <motion.section
      id="contact"
      className="relative py-[110px] bg-[#222222] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">

          {/* ── Left Column ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Eyebrow */}
            <motion.p
              variants={itemVariants}
              className="text-xs tracking-[0.2em] text-white/40 uppercase"
            >
              Get In Touch
            </motion.p>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.1]"
            >
              Let's build something<br />great together
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-sm lg:text-base text-white/50 leading-relaxed font-light max-w-lg"
            >
              Have a project idea, startup vision, or collaboration opportunity?
              I'm always open to discussing creative ideas, product design,
              and full stack development projects.
            </motion.p>

            {/* Contact Info */}
            <div className="space-y-5 pt-2">
              {/* Mail */}
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.3)" }}
                  transition={{ duration: 0.2 }}
                  className="mt-0.5 w-8 h-8 flex items-center justify-center border border-white/10 shrink-0"
                >
                  <Mail className="w-3.5 h-3.5 text-white/50" />
                </motion.div>
                <div>
                  <p className="text-xs font-semibold text-white tracking-widest uppercase mb-1">
                    Mail Me
                  </p>
                  <a
                    href="mailto:pankajchouksey521@gmail.com"
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    pankajchouksey521@gmail.com
                  </a>
                </div>
              </motion.div>

              {/* Location */}
              <motion.div
                variants={itemVariants}
                className="flex items-start gap-4 group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.3)" }}
                  transition={{ duration: 0.2 }}
                  className="mt-0.5 w-8 h-8 flex items-center justify-center border border-white/10 shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-white/50" />
                </motion.div>
                <div>
                  <p className="text-xs font-semibold text-white tracking-widest uppercase mb-1">
                    Location
                  </p>
                  <p className="text-sm text-white/50">
                    Bhopal, Madhya Pradesh, India
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="space-y-3 pt-2"
            >
              <p className="text-xs text-white/30 tracking-widest">Follow</p>
              <div className="flex items-center gap-5">
                {[
                  {
                    href: "https://github.com/pankaj-chouksey",
                    label: "GitHub",
                    icon: (
                      <SiGithub size={18} />
                    ),
                  },
                  {
                    href: "https://www.linkedin.com/in/pankaj-chouksey-925350309/",
                    label: "LinkedIn",
                    icon: (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                        <rect x="2" y="9" width="4" height="12"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    ),
                  },
                  {
                    href: "https://instagram.com",
                    label: "Instagram",
                    icon: <SiInstagram size={18} />,
                  },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.2, color: "#ffffff" }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="text-white/30 transition-colors duration-200"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right Column — Form ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Name */}
              <motion.div
                custom={0}
                variants={formFieldVariants}
                className="space-y-2"
              >
                <label className="text-xs font-semibold text-white tracking-widest uppercase">
                  Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    required
                    className="w-full bg-transparent border-0 border-b border-white/15 pb-3 pt-1 text-sm text-white placeholder:text-white/25 focus:outline-none transition-colors duration-300"
                  />
                  <motion.div
                    animate={{ scaleX: focused === "name" ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 h-px bg-white origin-left w-full"
                  />
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                custom={1}
                variants={formFieldVariants}
                className="space-y-2"
              >
                <label className="text-xs font-semibold text-white tracking-widest uppercase">
                  Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="your@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    required
                    className="w-full bg-transparent border-0 border-b border-white/15 pb-3 pt-1 text-sm text-white placeholder:text-white/25 focus:outline-none transition-colors duration-300"
                  />
                  <motion.div
                    animate={{ scaleX: focused === "email" ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 h-px bg-white origin-left w-full"
                  />
                </div>
              </motion.div>

              {/* Message */}
              <motion.div
                custom={2}
                variants={formFieldVariants}
                className="space-y-2"
              >
                <label className="text-xs font-semibold text-white tracking-widest uppercase">
                  Message
                </label>
                <div className="relative">
                  <textarea
                    placeholder="Tell me about your project...."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    required
                    rows={3}
                    className="w-full bg-transparent border-0 border-b border-white/15 pb-3 pt-1 text-sm text-white placeholder:text-white/25 focus:outline-none transition-colors duration-300 resize-none"
                  />
                  <motion.div
                    animate={{ scaleX: focused === "message" ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 h-px bg-white origin-left w-full"
                  />
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                custom={3}
                variants={formFieldVariants}
                className="pt-2"
              >
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,1)", color: "#000" }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white text-sm font-medium transition-colors duration-300 disabled:opacity-50"
                >
                  {sending ? (
                    <>
                      <motion.span
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        Sending...
                      </motion.span>
                    </>
                  ) : sent ? (
                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Message Sent ✓
                    </motion.span>
                  ) : (
                    <>
                      Send message
                      <motion.span
                        whileHover={{ x: 2, y: -2 }}
                        transition={{ duration: 0.15 }}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </Container>
    </motion.section>
  );
}
