"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SidebarNav() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Resume", href: "/resume.pdf" },
  ];

  const [activeSection, setActiveSection] = useState("about"); // lowercase

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -30% 0px", threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  return (
    <nav className="mt-12 space-y-6 text-gray-400 text-sm uppercase tracking-wide">
      {navLinks.map((link, index) => {
        const sectionId = link.href.replace("#", ""); // "about", "experience"
        const isActive = activeSection === sectionId;

        return (
          <motion.a
            key={index}
            href={link.href}
            target={link.name === "Resume" ? "_blank" : ""}
            whileHover={{ x: 12, color: "#0ea5e9" }}
            transition={{ type: "spring", stiffness: 300 }}
            className={`block relative font-medium ${
              isActive ? "text-accent" : "hover:text-accent"
            }`}
          >
            {/* Active Indicator */}
            {isActive && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute -left-4 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-accent"
              />
            )}
            <span className="text-lg">{link.name}</span>
          </motion.a>
        );
      })}
    </nav>
  );
}
