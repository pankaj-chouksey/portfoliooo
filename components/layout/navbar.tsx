"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Services",   href: "#services" },
  { label: "Projects",   href: "#projects" },
  { label: "Skills",     href: "#skills" },
  { label: "Contact",    href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState("Home");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy — update active nav item based on visible section
  React.useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const matched = navItems.find((item) => item.href === `#${id}`);
            if (matched) setActiveItem(matched.label);
          }
        },
        {
          rootMargin: "-40% 0px -55% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#222222]/70 backdrop-blur-2xl shadow-lg shadow-black/20"
            : "bg-[#222222]/30 backdrop-blur-md"
        )}
      >
        {/* Top inner glow line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <Container>
          <div className="flex items-center justify-between h-18 py-4">

            {/* Logo */}
            <motion.a
              href="#home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl font-bold tracking-tight text-white hover:text-white/80 transition-colors"
            >
              Pankaj
            </motion.a>

            {/* Navigation Links - Centered */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 + index * 0.05 }}
                  onClick={() => setActiveItem(item.label)}
                  className={cn(
                    "relative text-sm transition-all duration-200 group py-1",
                    activeItem === item.label
                      ? "text-white"
                      : "text-white/50 hover:text-white/90"
                  )}
                >
                  {item.label}

                  {/* Animated underline */}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px bg-white transition-all duration-300",
                      activeItem === item.label
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </motion.a>
              ))}
            </motion.div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-3"
            >
              {/* Resume button */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-1.5 text-sm text-white/60 hover:text-white transition-all duration-200"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen
                  ? <X className="h-5 w-5" />
                  : <Menu className="h-5 w-5" />
                }
              </button>
            </motion.div>
          </div>
        </Container>


      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-[#222222]/80 backdrop-blur-2xl border-b border-white/10"
          >
            <Container>
              <div className="py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveItem(item.label);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "px-2 py-3 text-sm border-b border-white/5 transition-all duration-200",
                      activeItem === item.label
                        ? "text-white"
                        : "text-white/50 hover:text-white"
                    )}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-2 py-3 text-sm text-white/50 hover:text-white transition-colors mt-1"
                >
                  <FileText className="h-4 w-4" />
                  Resume
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
