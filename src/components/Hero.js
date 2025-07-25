"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col">
      {/* Intro Section */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-accent text-lg mb-4"
      >
        Hi, my name is
      </motion.p>

      {/* Name with motion and link */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.1 }}
        className="text-4xl md:text-6xl font-bold mb-4 text-light hover:text-accent transition"
      >
        Parth Soni
      </motion.a>

      <motion.h2
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="text-2xl md:text-4xl text-gray-400 mb-6"
      >
        I build scalable backends & AI-powered systems.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="max-w-xl text-gray-300"
      >
        Backend Software Engineer with 2+ years of experience in building
        distributed systems, deploying LLMs, and developing cloud-native
        services.
      </motion.p>

      
    </section>
  );
}
