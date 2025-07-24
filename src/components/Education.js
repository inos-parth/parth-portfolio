"use client";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "Pace University, New York",
    duration: "2023 – 2025",
    details: "GPA: 3.7/4.0"
  },
  {
    degree: "Bachelor of Engineering in Computer Engineering",
    school: "L.J. Institute of Engineering and Technology, India",
    duration: "2017 – 2021",
    details: "GPA: 3.6/4.0"
  }
];

export default function Education() {
  return (
    <section id="education" className="space-y-10">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-accent mb-6"
      >
        Education
      </motion.h2>

      <div className="space-y-8">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="border-l-2 border-gray-700 pl-6"
          >
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-gray-400">{edu.school}</p>
            <p className="text-gray-400">{edu.duration}</p>
            <p className="text-gray-500 text-sm">{edu.details}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
