"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-4xl mx-auto px-6 md:px-20 py-20 text-center md:text-left"
    >

      <div className="flex justify-center mb-6">
  <motion.div
    whileHover={{
      scale: 1.08,
      boxShadow: "0 0 25px rgba(14,165,233,0.5)", // Teal glow
      y: -6, // Lift effect
    }}
    transition={{ type: "spring", stiffness: 300 }}
    className="rounded-full overflow-hidden border-4 border-accent w-32 h-32"
    style={{ perspective: "1000px" }}
  >
    <Image
      src="/profile.jpg"
      alt="Parth Soni"
      width={128}
      height={128}
      className="rounded-full object-cover"
    />
  </motion.div>
</div>


      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-gray-300 leading-relaxed text-lg"
      >
        I&apos;m a <span className="text-accent">Backend Software Engineer</span> with 2+ years of
        experience building distributed systems, deploying LLMs, and developing
        cloud-native services. I love solving complex engineering problems and
        building products that make an impact.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-gray-400 leading-relaxed text-md mt-4"
      >
        Skilled in Node.js, React.js, Python, AWS, Redis, and more. Currently based in
        New York, and passionate about designing scalable, secure, and high-performance
        applications.
      </motion.p>
    </section>
  );
}
