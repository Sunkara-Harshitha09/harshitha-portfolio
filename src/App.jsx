import PortfolioEnhancements from "./components/sections/PortfolioEnhancements";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Eye,
  ArrowUpRight,
  Sparkles,
  Code2,
  ArrowDown,
} from "lucide-react";

import ButterflyAssistant from "./components/animations/ButterflyAssistant";
import GeminiCopilot from "./components/GeminiCopilot";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";

import "./App.css";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function App() {
  const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Certifications", href: "#certifications" },
    { label: "GitHub", href: "#github-activity" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <main>
        <div className="background-glow glow-one"></div>
        <div className="background-glow glow-two"></div>

        <motion.nav
          className="navbar"
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <a href="#home" className="logo">
            Harshitha<span>.</span>
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="nav-contact nav-copilot"
            onClick={() => window.dispatchEvent(new Event("portfolio:open-copilot"))}
          >
            <Sparkles size={16} />
            Copilot
            <ArrowUpRight size={16} />
          </button>
        </motion.nav>

        <section className="hero" id="home">
          <div className="hero-content">
            <motion.div
              className="availability"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >
              <span className="status-dot"></span>
              Aspiring AI & ML Engineer
              <Sparkles size={15} />
            </motion.div>

            <motion.p
              className="hero-intro"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.15 }}
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.25 }}
            >
              Harshitha
              <br />
              <span>Sunkara.</span>
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
            >
              Building intelligent ideas into
              <span className="highlight"> real-world solutions.</span>
            </motion.h2>

            <motion.p
              className="hero-description"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
            >
              I'm a Computer Science student specializing in
              Artificial Intelligence and Machine Learning,
              passionate about Computer Vision, AI applications
              and creating meaningful digital experiences.
            </motion.p>

            <motion.div
              className="hero-buttons"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
            >
              <a href="#projects" className="primary-button">
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume/Harshitha_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="secondary-button view-resume-button"
              >
                View Resume
                <Eye size={17} />
              </a>

              <a
                href="/resume/Harshitha_Resume.pdf"
                download="Harshitha_Sunkara_Resume.pdf"
                className="secondary-button"
              >
                Download Resume
                <Download size={17} />
              </a>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <span>CONNECT WITH ME</span>

              <a
                href="https://github.com/Sunkara-Harshitha09"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/harshithasunkara09"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={21} />
              </a>

              <a
                href="mailto:harshithasunkara09@gmail.com"
                aria-label="Email"
              >
                <Mail size={21} />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3 }}
          >
            <motion.div
              className="orbit orbit-one"
              animate={{ rotate: 360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="orbit orbit-two"
              animate={{ rotate: -360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="floating-shape shape-one"
              animate={{ y: [0, -20, 0], rotate: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Code2 size={35} />
            </motion.div>

            <motion.div
              className="floating-shape shape-two"
              animate={{ y: [0, 18, 0], rotate: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Sparkles size={30} />
            </motion.div>

            <motion.div
              className="profile-card"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="profile-avatar">
                <img
                  src="/images/harshitha-profile.jpg"
                  alt="Harshitha Sunkara"
                />
              </div>

              <div className="profile-card-text">
                <span>CREATIVE MIND</span>
                <h3>Curious by nature.</h3>
                <p>Engineer by passion.</p>
              </div>

              <div className="profile-card-bottom">
                <span>AI / ML</span>
                <span>UI / UX</span>
                <span>DEVELOPMENT</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-note"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Sparkles size={17} />
              Turning ideas into impact
            </motion.div>
          </motion.div>

          <motion.a
            href="#about"
            className="scroll-indicator"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ArrowDown size={18} />
            SCROLL TO EXPLORE
          </motion.a>
        </section>

        <About />
        <Skills />
        <Projects />

        <div id="experience" className="experience-page-section">
          <Experience />
        </div>

        <PortfolioEnhancements />

        <Contact />
      </main>

      <ButterflyAssistant />
      <GeminiCopilot />
    </>
  );
}

export default App;



