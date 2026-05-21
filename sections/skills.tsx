"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiFigma,
  SiCloudinary,
  SiVercel,
  SiGithub,
  SiFramer,
  SiPostgresql,
} from "react-icons/si";
import { MdDesignServices } from "react-icons/md";

const categories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5",        icon: SiHtml5,        color: "#E34F26" },
      { name: "CSS3",         icon: SiCss,          color: "#1572B6" },
      { name: "JavaScript (ES6+)", icon: SiJavascript,   color: "#F7DF1E" },
      { name: "React.js",     icon: SiReact,        color: "#61DAFB" },
      { name: "Next.js",      icon: SiNextdotjs,    color: "#ffffff" },
      { name: "TypeScript",   icon: SiTypescript,   color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss,  color: "#06B6D4" },
      { name: "Framer Motion",icon: SiFramer,       color: "#ffffff" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js",    icon: SiNodedotjs,   color: "#339933" },
      { name: "Express.js", icon: SiNodedotjs,   color: "#ffffff" },
      { name: "MongoDB",    icon: SiMongodb,     color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql,  color: "#4169E1" },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Figma",          icon: SiFigma,          color: "#F24E1E" },
      { name: "UI/UX Design",   icon: MdDesignServices, color: "#ffffff" },
      { name: "Wireframing",    icon: MdDesignServices, color: "#9CA3AF" },
      { name: "Design Systems", icon: MdDesignServices, color: "#A78BFA" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Cloudinary",   icon: SiCloudinary, color: "#3448C5" },
      { name: "Vercel",       icon: SiVercel,     color: "#ffffff" },
      { name: "Git & GitHub", icon: SiGithub,     color: "#ffffff" },
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-[110px] bg-[#222222] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

          {/* Left - Heading & Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-6"
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05]">
              My<br />skills
            </h2>
            <p className="text-sm text-white/40 leading-relaxed font-light max-w-[200px]">
              Crafting Modern Digital Products Through A Blend Of Intuitive Design And Scalable Full Stack Development.
            </p>
          </motion.div>

          {/* Right - Skill Cards Grid */}
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: catIndex * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bg-white/[0.04] border border-white/[0.06] p-5 flex flex-col gap-5 hover:bg-white/[0.06] transition-colors duration-300"
              >
                {/* Category Title */}
                <h3 className="text-base font-semibold text-white tracking-tight">
                  {category.title}
                </h3>

                {/* Skills List */}
                <ul className="flex flex-col gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: catIndex * 0.1 + skillIndex * 0.05,
                      }}
                      className="flex items-center gap-2.5 group"
                    >
                      {/* Icon */}
                      <span
                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ color: skill.color }}
                      >
                        <skill.icon size={14} />
                      </span>

                      {/* Name */}
                      <span className="text-xs text-white/50 group-hover:text-white/80 transition-colors duration-200 leading-tight">
                        {skill.name}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
