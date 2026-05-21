"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";

const services = [
  {
    number: "01",
    title: "Full Stack Development",
    points: [
      "Responsive and fast-loading websites",
      "Frontend development (React, Next.js)",
      "Backend APIs and database integration",
      "Secure and scalable architecture",
    ],
  },
  {
    number: "02",
    title: "UI/UX Design",
    points: [
      "User-centered interface design",
      "Wireframing and prototyping",
      "Modern dashboard and SaaS UI",
      "Design systems and responsive layouts",
    ],
  },
  {
    number: "03",
    title: "SaaS & Dashboard Development",
    points: [
      "Analytics and admin dashboards",
      "Role-based systems",
      "Data visualization interfaces",
      "Scalable product-focused architecture",
    ],
  },
  {
    number: "04",
    title: "Website & Product Design",
    points: [
      "Landing pages and portfolio websites",
      "Startup and product websites",
      "Interactive user experiences",
      "Performance-focused modern UI development",
    ],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative py-[110px] bg-[#222222] overflow-hidden"
    >
      <Container>
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl lg:text-6xl font-bold text-white tracking-tight mb-8 lg:mb-10"
        >
          My Services
        </motion.h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex gap-8 py-10 lg:py-12 px-2 lg:px-6"
            >
              {/* Large Number */}
              <div className="shrink-0 w-24 lg:w-28 -mt-2">
                <span
                  className="text-white/10 leading-none select-none group-hover:text-white/15 transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-antonio)",
                    fontSize: "160px",
                    fontWeight: 400,
                    letterSpacing: "-0.05em",
                    lineHeight: 1,
                  }}
                >
                  {service.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4 pt-2">
                <h3 className="text-lg lg:text-xl font-semibold text-white tracking-tight">
                  {service.title}
                </h3>

                <ul className="flex flex-col gap-1">
                  {service.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-white/50 leading-snug"
                    >
                      <span className="mt-[7px] shrink-0 w-1 h-1 rounded-full bg-white/30" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
