import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  BrainCircuit,
  Code2,
  Palette,
  Lightbulb,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const interests = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, intelligent systems and practical AI applications.",
  },
  {
    icon: Code2,
    title: "Computer Vision",
    description:
      "Building image and video analytics workflows using modern computer vision tools.",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    description:
      "Creating clean, intuitive and responsive digital experiences.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Learning new technologies, experimenting and turning ideas into projects.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">01 / ABOUT ME</span>
          <h2>A little about <span>me.</span></h2>
          <p>The person behind the ideas, experiments and projects.</p>
        </motion.div>

        <motion.div
          className="about-intro-card"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-card-label">
            <Sparkles size={17} />
            GET TO KNOW ME
          </div>

          <h3>
            Hello! I'm <span>Harshitha Sunkara.</span>
          </h3>

          <p>
            I'm pursuing my B.Tech in Computer Science and Engineering,
            specializing in Artificial Intelligence and Machine Learning.
          </p>

          <p>
            I enjoy working on computer vision, AI-powered applications
            and software development. My internship and research
            experiences have helped me understand how technology can
            solve practical problems.
          </p>

          <p>
            Alongside engineering, I am interested in UI/UX design
            and building digital experiences that are simple,
            accessible and visually consistent.
          </p>

          <div className="about-location">
            <MapPin size={18} />
            Bengaluru, India
          </div>
        </motion.div>

        <motion.div
          className="about-info-card about-education-below"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="info-icon">
            <GraduationCap size={25} />
          </div>

          <div className="education-content">
            <span className="info-label">EDUCATION</span>
            <h3>B.Tech CSE — Artificial Intelligence & Machine Learning</h3>
            <p>Alliance University, Bengaluru</p>
            <div className="info-footer">
              <span>2023 – 2027</span>
              <span>CGPA: 9.0</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="interests-section"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="interests-heading">
            <span className="section-eyebrow">WHAT DRIVES ME</span>
            <h3>Areas I love exploring.</h3>
          </div>

          <div className="interests-grid">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="interest-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className="interest-icon">
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="interest-arrow"
                  />

                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}