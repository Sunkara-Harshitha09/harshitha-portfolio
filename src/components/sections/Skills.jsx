
import { motion } from "framer-motion";

import {
  BrainCircuit,
  Code2,
  Database,
  Cloud,
  Eye,
  Wrench,
  Palette,
  Terminal,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "AI & Machine Learning",
    subtitle: "Building intelligent solutions",
    icon: BrainCircuit,
    description:
      "Exploring machine learning, deep learning and intelligent applications.",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "AI Agents",
      "NLP",
    ],
  },
  {
    number: "02",
    title: "Computer Vision",
    subtitle: "Making machines see",
    icon: Eye,
    description:
      "Developing visual intelligence systems and video analytics solutions.",
    skills: [
      "OpenCV",
      "YOLO",
      "PyTorch",
      "ONNX",
      "Object Detection",
      "Image Processing",
      "ByteTrack",
    ],
  },
  {
    number: "03",
    title: "Programming",
    subtitle: "Turning logic into code",
    icon: Code2,
    description:
      "Building problem-solving foundations through programming.",
    skills: [
      "Python",
      "C++",
      "Java",
      "SQL",
      "JavaScript",
    ],
  },
  {
    number: "04",
    title: "Web Development",
    subtitle: "Creating digital experiences",
    icon: Terminal,
    description:
      "Developing frontend interfaces and backend applications.",
    skills: [
      "HTML",
      "CSS",
      "React",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
    ],
  },
  {
    number: "05",
    title: "Cloud & Tools",
    subtitle: "Engineering workflows",
    icon: Cloud,
    description:
      "Working with development tools, cloud platforms and deployment workflows.",
    skills: [
      "AWS",
      "Microsoft Azure",
      "Docker",
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
    ],
  },
  {
    number: "06",
    title: "Design & Creativity",
    subtitle: "Designing with purpose",
    icon: Palette,
    description:
      "Combining design thinking with technology to create intuitive interfaces.",
    skills: [
      "UI/UX Design",
      "Figma",
      "Responsive Design",
      "Prototyping",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="skills-container">

        {/* Heading */}

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            02 / MY TOOLKIT
          </span>

          <h2>
            Skills & <span>technologies.</span>
          </h2>

          <p>
            A collection of technologies, tools and creative
            skills I use to bring ideas to life.
          </p>
        </motion.div>


        {/* Featured strip */}

        <motion.div
          className="skills-banner"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="banner-icon">
            <Sparkles size={30} />
          </div>

          <div className="banner-content">
            <span>MY TECHNICAL FOCUS</span>
            <h3>Engineering intelligence. Designing experiences.</h3>
            <p>
              Exploring the intersection of AI, Computer Vision
              and software development.
            </p>
          </div>

          <div className="banner-decoration">
            <BrainCircuit size={100} />
          </div>
        </motion.div>


        {/* Skills grid */}

        <div className="skills-grid">

          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                className="skill-card"
                key={group.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.12,
                }}
                whileHover={{ y: -9 }}
              >

                <div className="skill-card-top">

                  <span className="skill-number">
                    / {group.number}
                  </span>

                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                </div>


                <span className="skill-subtitle">
                  {group.subtitle}
                </span>

                <h3>{group.title}</h3>

                <p className="skill-description">
                  {group.description}
                </p>


                <div className="skill-tags">

                  {group.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}

                </div>


                <div className="skill-card-footer">
                  <span>TECHNOLOGY STACK</span>
                  <ArrowUpRight size={18} />
                </div>

              </motion.article>
            );
          })}

        </div>


        {/* Bottom note */}

        <motion.div
          className="skills-bottom-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Wrench size={18} />

          <p>
            Always learning, experimenting and building something new.
          </p>

          <Sparkles size={18} />

        </motion.div>

      </div>

    </section>
  );
}

export default Skills;
