"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    company: "Pace University",
    role: "Software Engineer (Web & Backend)",
    duration: "June 2024 – May 2025",
    description: `At Pace University, I worked on building sleek and responsive interfaces using React.js, making the user experience faster and more engaging. I also designed secure REST APIs with Node.js and Express, implementing authentication for data safety. To keep things running efficiently, I optimized backend performance by adding Redis caching and streamlining database queries, which dramatically improved load times for users.`
  },
  {
    company: "Stersoft Solutions Pvt. Ltd.",
    role: "Software Engineer",
    duration: "June 2021 – March 2023",
    description: `At Stersoft Solutions, I led a small team in creating a responsive e-commerce platform that kept customers engaged and reduced bounce rates. My work focused on building Django-based microservices that could handle high traffic without breaking a sweat. I also created dynamic dashboards that transformed complex sales data into actionable insights, saving clients hours of manual reporting.`
  }
];

export default function Experience() {
  return (
    <section id="experience" className="space-y-10">


      <div className="border-l-2 border-gray-700 pl-6 space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -left-4 w-3 h-3 bg-accent rounded-full"></div>
            <h3 className="text-xl font-semibold">{exp.role}</h3>
            <p className="text-gray-400 mb-4">{exp.company} | {exp.duration}</p>
            <p className="text-gray-300 leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
