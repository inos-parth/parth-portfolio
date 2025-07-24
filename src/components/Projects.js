"use client";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "DishWise",
    description: `A smart food discovery platform that helps users find meals based on dietary needs and preferences. It integrates Google Maps for location-based search and uses AI to offer personalized suggestions.`,
    tech: ["Node.js", "React", "MongoDB", "Redis", "AWS"],
    github: "https://github.com/inos-parth/dishwise",
    demo: "#"
  },
  {
    name: "VogueMind",
    description: `An AI-powered fashion assistant that recommends outfits based on wardrobe and weather data. It leverages ML for garment classification and personalized styling suggestions.`,
    tech: ["Node.js", "React", "Python", "Google Cloud Vision"],
    github: "https://github.com/inos-parth/voguemind",
    demo: "#"
  },
  {
    name: "Sōma.ai",
    description: `An AI-driven reflective chatbot that encourages mindfulness and self-discovery using GPT integration and persona conditioning. Built for meaningful conversations.`,
    tech: ["React", "Node.js", "Express", "OpenAI API", "MongoDB"],
    github: "https://github.com/inos-parth/soma-ai",
    demo: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="space-y-10">

      <div className="space-y-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="group p-6 border border-gray-700 rounded-lg hover:border-accent hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-300 mb-4">{project.description}</p>
            <p className="text-gray-400 text-sm mb-4">
              {project.tech.join(" • ")}
            </p>
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                className="flex items-center gap-2 text-accent hover:underline"
              >
                <FaGithub /> Code
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  className="flex items-center gap-2 text-accent hover:underline"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
