"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Resume", href: "/resume.pdf" }, 
  ];

  return (
    <nav className="fixed w-full top-0 bg-dark text-light shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.a
          href="#about"
          className="text-2xl font-bold text-accent"
          whileHover={{ scale: 1.1 }}
        >
          Parth Soni
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target={link.name === "Resume" ? "_blank" : ""}
              className="hover:text-accent transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-light"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          className="md:hidden flex flex-col bg-dark text-light p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target={link.name === "Resume" ? "_blank" : ""}
              className="py-2 hover:text-accent transition"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
