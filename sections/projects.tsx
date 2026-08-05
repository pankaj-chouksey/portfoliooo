"use client";

import { useState } from "react";
import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";

const projects = [
  {
    id: 1,
    title: "Getstay",
    description: "A modern full-stack hostel booking platform focused on seamless user experience, smart search, and scalable web architecture.",
    image: "/getstay.png",
    link: "https://getstay.in",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: 2,
    title: "Frameyourway",
    description:
      "A modern custom framing and wall decor platform focused on personalized designs, seamless customization, and premium user experience.",
    image: "/frameyourway.png",
    link: "https://frameyourway.in",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "Adhyayan",
    description: "A modern educational platform designed to simplify learning through interactive experiences, structured content, and student-focused digital solutions.",
    image: "/adhyayan.png",
    link: "https://adhyayan.space",
    tags: ["React", "D3.js", "PostgreSQL"],
  },
  {
    id: 4,
    title: "Xpert Homecare",
    description:
      "A professional home services platform connecting customers with trusted service providers, featuring real-time booking, service tracking, and a clean modern UI.",
    image: "/xpert.png",
    link: "https://xpert-management.vercel.app/",
    tags: ["Next.js", "Tailwind", "Node.js"],
  },
  {
    id: 5,
    title: "Boys Stay Hostel",
    description:
      "A hostel management and booking platform designed for student accommodations, with room listings, availability tracking, and a seamless booking experience.",
    image: "/boysstay.png",
    link: "https://www.boyshostelbhopal.com/",
    tags: ["React", "MongoDB", "Tailwind"],
  },
   {
    id: 6,
    title: "Royal establishment",
    description:
      "Built a responsive B2B website for a hospital furniture and medical equipment manufacturer, featuring product catalogs, inquiry forms, and a professional user experience.",
    image: "/royal.png",
    link: "https://royalestablishment.com/",
    tags: ["PHP", "SQL"],
  },
  {
    id: 7,
    title: "Aamir Enterprises",
    description:
      "Designed and developed a responsive website for a POP and false ceiling contractor, featuring modern UI/UX, service showcases, project galleries, and optimized lead generation.",
    image: "/aamir.png",
    link: "https://www.aamirenterprises.site/",
    tags: ["React", "MongoDB", "Tailwind"],
  },
   {
    id: 8,
    title: "AANOUKYA AVENUES",
    description:
      "Built a fully animated website for construction and interior company situated in Banglore",
    image: "/aanoukya.png",
    link: "https://minimal-products-945796.framer.app/",
    tags: ["Framer motion"],
  },
];

export function Projects() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Auto-slide every 6 seconds, pause on hover
  React.useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 4000);
    return () => clearTimeout(timer);
  }, [current, paused]);

  const project = projects[current];

  return (
    <section
      id="projects"
      className="relative py-[110px] bg-[#222222] overflow-hidden"
    >
      <Container>
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl lg:text-6xl font-bold text-white tracking-tight mb-14 lg:mb-16"
        >
          My works
        </motion.h2>

        {/* Main Content */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >

          {/* Left - Project Image */}
          <div className="lg:col-span-7 relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full aspect-[16/9] bg-zinc-900"
              >
                <img
                  src={project.image ?? ""}
                  alt={project.title}
                  className="w-full h-full object-cover object-left    -top"
                />
              </motion.div>
            </AnimatePresence>

            {/* Live Link - fixed height area to keep layout consistent */}
            <div className="flex justify-end mt-5 h-5">
              <AnimatePresence mode="wait">
                {project.link && (
                  <motion.a
                    key={current}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors duration-200 group"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right - Project Info */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full gap-8">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-8"
              >
                {/* Project Title */}
                <h3
                  className="text-2xl lg:text-3xl font-semibold text-white tracking-widest text-right"
                  style={{ fontFamily: "var(--font-antonio)" }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm lg:text-base text-white/50 leading-relaxed text-right font-light max-w-xs ml-auto">
                  {project.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-all duration-200"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-all duration-200"
                aria-label="Next project"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-2 mt-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-px transition-all duration-300 ${
                i === current
                  ? "w-8 bg-white"
                  : "w-4 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
          {/* Auto-play progress bar */}
          <div className="ml-auto w-24 h-px bg-white/10 overflow-hidden">
            <motion.div
              key={`${current}-${paused}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: paused ? 0 : 1 }}
              transition={{ duration: paused ? 0 : 4, ease: "linear" }}
              className="h-full bg-white/40 origin-left"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
