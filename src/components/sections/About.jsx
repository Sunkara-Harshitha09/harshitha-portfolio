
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
      "Interested in creating clean, intuitive and responsive digital experiences.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Enjoy learning new technologies, experimenting and turning ideas into projects.",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-eyebrow">01 / ABOUT ME</span>

          <h2>
            A little about <span>me.</span>
          </h2>

          <p>
            The person behind the ideas, experiments and projects.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-intro-card"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-card-label">
              <Sparkles size={16} />
              GET TO KNOW ME
            </div>

            <h3>
              Hello! I'm <span>Harshitha Sunkara.</span>
            </h3>

            <p>
              I'm pursuing my B.Tech in Computer Science and
              Engineering, specializing in Artificial Intelligence
              and Machine Learning at Alliance University.
            </p>

            <p>
              I enjoy working on computer vision, AI-powered
              applications and software development. My internship
              and research experiences have helped me understand
              how technology can solve practical problems.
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
            className="about-side"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo-card">
              <img
                src="/images/harshitha.jpeg"
                alt="Harshitha Sunkara"
                className="about-photo"
              />

              <div className="about-photo-caption">
                <span>HARSHITHA SUNKARA</span>
                <p>Learning · Building · Growing</p>
              </div>
            </div>

            <div className="about-info-card">
              <div className="info-icon">
                <GraduationCap size={24} />
              </div>

              <span className="info-label">EDUCATION</span>

              <h3>B.Tech CSE — AI & ML</h3>

              <p>
                Alliance University, Bengaluru
              </p>

              <div className="info-footer">
                <span>2023 – 2027</span>
                <span>CGPA: 8.9</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="interests-section"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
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
