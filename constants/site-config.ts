import type { SiteConfig } from "@/types";

/**
 * Site-wide configuration
 * Update these values with your information
 */
export const siteConfig: SiteConfig = {
  name: "Your Name",
  description: "A modern portfolio showcasing my work and expertise",
  url: "https://yourportfolio.com",
  ogImage: "https://yourportfolio.com/og.jpg",
  links: {
    twitter: "https://twitter.com/yourusername",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    email: "mailto:your.email@example.com",
  },
};

/**
 * Navigation items
 */
export const navItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Projects",
    href: "#projects",
  },
  {
    title: "Experience",
    href: "#experience",
  },
  {
    title: "Contact",
    href: "#contact",
  },
];
