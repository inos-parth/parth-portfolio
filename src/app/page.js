import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Education from "../components/Education";
import SidebarNav from "../components/SidebarNav"; // ✅ Import new component
import { FaGithub, FaLinkedin, FaEnvelope, FaXTwitter } from "react-icons/fa6";

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-dark text-light">
      {/* Left column fixed */}
<div className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-1/2 px-12 py-8 bg-dark">
  {/* Top Section (Hero) */}
  <div>
    <Hero />
  </div>

  {/* Middle Section (Vertical Nav) */}
  <div className="mt-16">
    <SidebarNav />
  </div>

  {/* Bottom Section (Social Icons) */}
  <div className="mt-auto flex gap-6 text-accent text-2xl">
    <a href="https://github.com/inos-parth" target="_blank" rel="noreferrer">
      <FaGithub />
    </a>
    <a href="https://linkedin.com/in/parthhsoni" target="_blank" rel="noreferrer">
      <FaLinkedin />
    </a>
    <a href="mailto:parthsoni1619@gmail.com">
      <FaEnvelope />
    </a>
    <a href="https://x.com/ParthSo1619" target="_blank" rel="noreferrer">
      <FaXTwitter />
    </a>
  </div>
</div>


      {/* Right column */}
      <div className="md:ml-[50%] w-full md:w-1/2 overflow-y-auto px-12 py-8 space-y-32">
        <About />
        <Experience />
        <Projects />
        <Education />
      </div>
    </div>
  );
}
