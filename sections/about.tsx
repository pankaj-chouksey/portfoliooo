"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/container";

export function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-[110px] bg-[#222222] overflow-hidden">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8 flex flex-col"
          >
            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight"
            >
              About me
            </motion.h2>

            {/* Content Paragraphs */}
            <div className="space-y-6 text-white/70 text-base lg:text-lg leading-relaxed font-light flex-1">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                I'm a Full Stack Developer & UI/UX Designer focused on creating modern, scalable, and user-centered digital experiences.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                With expertise in React, Next.js, Node.js, and modern design systems, I build seamless products that combine clean functionality with intuitive interfaces.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                I enjoy transforming ideas into interactive web applications, dashboards, and product experiences that solve real-world problems.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Currently, I'm focused on building scalable SaaS platforms, modern UI systems, and high-performance web applications with a strong emphasis on usability and aesthetics.
              </motion.p>
            </div>
          </motion.div>

          {/* Right Side - Portrait Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-end items-start"
          >
            <div className="w-full max-w-sm flex flex-col">
              <div className="w-full aspect-[4/5] relative">
                <Image
                  src="/portrait.png"
                  alt="Portrait"
                  fill
                  className="object-cover grayscale"
                  priority
                />
              </div>

              {/* Line and Signature section */}
              <div className="w-full flex items-center gap-3 py-2">
                <div className="flex-1 h-[3px] bg-white rounded-full" />
                <span className="text-white text-xl whitespace-nowrap shrink-0" style={{ fontFamily: "var(--font-caveat)" }}>Pankaj</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
