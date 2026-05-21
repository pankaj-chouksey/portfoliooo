"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden bg-[#222222]">

      {/* ── DESKTOP LAYOUT (lg+) ── */}
      <div className="hidden lg:flex relative z-10 w-full h-screen items-center justify-center px-16">
        <div className="relative w-full max-w-[1400px] h-full flex items-center">

          {/* Left - Developer */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-1/2 -translate-y-[80%] z-20 max-w-[420px]"
          >
            <div className="space-y-7">
              <h1 className="text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95]">
                <span className="text-white/50">&lt;</span>
                <span className="text-white">Developer</span>
                <span className="text-white/50">&gt;</span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-white/70 leading-relaxed font-light"
              >
                Building scalable web applications, modern dashboards, and seamless digital experiences with clean architecture and performance-focused development.
              </motion.p>
            </div>
          </motion.div>

          {/* Center - Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 -bottom-16 -translate-x-1/2 z-10 w-[520px] xl:w-[600px]"
          >
            <div className="relative w-full h-[75vh]">
              <Image
                src="/illustration.png"
                alt="Portrait"
                fill
                priority
                className="object-cover object-top grayscale"
                sizes="600px"
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
              <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#222222] to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#222222] to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#222222] to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#222222] to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right - Designer */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-1/2 -translate-y-[80%] z-20 max-w-[420px]"
          >
            <div className="space-y-7">
              <h1 className="text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95] text-white">
                Designer
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-white/70 leading-relaxed font-light"
              >
                Designing intuitive user interfaces and meaningful user experiences that combine aesthetics, usability, and product thinking.
              </motion.p>
            </div>
          </motion.div>

          {/* Bottom Left - CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute bottom-16 left-0 z-20 flex gap-4"
          >
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 px-8 font-medium"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects
            </Button>
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 transition-all duration-300 px-8 font-medium"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Bottom Right - Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-16 right-0 z-20"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/[0.08] backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-[320px] hover:bg-white/[0.12] hover:border-white/30 transition-all duration-300 shadow-2xl shadow-black/20">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50" />
                <div className="relative space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-white font-semibold text-lg tracking-tight">Product-Focused Creator</h3>
                    <p className="text-white/70 text-sm leading-relaxed font-light">
                      Full Stack Developer & UI/UX Designer focused on crafting modern digital products from idea to deployment.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <div className="flex -space-x-1">
                      {[0,1,2].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20" />
                      ))}
                    </div>
                    <span className="text-white/50 text-xs font-light">Available for projects</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── MOBILE LAYOUT (< lg) ── */}
      <div className="lg:hidden relative z-10 flex flex-col min-h-screen px-6 pt-28 pb-12">

        {/* Portrait image - top center */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-[45vh] mb-8"
        >
          <Image
            src="/illustration.png"
            alt="Portrait"
            fill
            priority
            className="object-cover object-top grayscale"
            sizes="100vw"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#222222] to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#222222] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#222222] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#222222] to-transparent pointer-events-none" />
        </motion.div>

        {/* Titles row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-baseline justify-between gap-2 mb-5"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-none">
            <span className="text-white/50">&lt;</span>
            <span className="text-white">Dev</span>
            <span className="text-white/50">&gt;</span>
          </h1>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-none text-white">
            Designer
          </h1>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-sm text-white/60 leading-relaxed font-light mb-8"
        >
          Full Stack Developer & UI/UX Designer building scalable products, modern dashboards, and seamless digital experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex gap-3 mb-8"
        >
          <Button
            variant="outline"
            className="flex-1 bg-transparent border border-white/30 text-white hover:bg-white/10 transition-all duration-300 font-medium"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
          </Button>
          <Button
            className="flex-1 bg-white text-black hover:bg-white/90 transition-all duration-300 font-medium"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Contact Me
          </Button>
        </motion.div>

        {/* Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="bg-white/[0.06] backdrop-blur-xl border border-white/15 rounded-2xl p-5"
        >
          <h3 className="text-white font-semibold text-base mb-2">Product-Focused Creator</h3>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Full Stack Developer & UI/UX Designer focused on crafting modern digital products from idea to deployment.
          </p>
          <div className="flex items-center gap-2 mt-3">
            <div className="flex -space-x-1">
              {[0,1,2].map(i => (
                <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20" />
              ))}
            </div>
            <span className="text-white/40 text-xs">Available for projects</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
