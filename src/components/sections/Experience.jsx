
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  FlaskConical,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Python Intern",
    organization: "Proglint",
    period: "July 2026 – October 2026",
    type: "INDUSTRY INTERNSHIP",
    icon: BriefcaseBusiness,
    description:
      "Worked on Python-based computer-vision and video-analytics workflows, gaining practical experience in AI engineering and model deployment workflows.",
    points: [
      "Worked on image and video processing, object detection, classification, tracking and model inference.",
      "Implemented and tested model workflows, including model conversion and ONNX inference validation.",
      "Explored open-source agent frameworks, Large Language Models and AI-agent workflows.",
      "Used Docker-based environments, investigated technical issues and documented performance observations.",
    ],
    tags: ["Python", "Computer Vision", "YOLO", "ONNX", "Docker", "LLMs", "AI Agents"],
  },
  {
    number: "02",
    role: "Research Intern",
    organization: "CAP Lab · Alliance University",
    period: "February 2026 – June 2026",
    type: "UNIVERSITY RESEARCH",
    icon: FlaskConical,
    description:
      "Contributed to research activities involving machine-learning pipelines and environmental data analysis.",
    points: [
      "Worked with Python-based machine-learning pipelines and environmental datasets.",
      "Supported experimentation and model evaluation by analyzing outputs.",
      "Investigated performance issues and documented research findings.",
      "Contributed to systematic troubleshooting and technical documentation.",
    ],
    tags: ["Python", "Machine Learning", "Data Analysis", "Research", "Model Evaluation"],
  },
];

export default function Experience() {
  return (
    <section className="exp-section" id="experience">
      <div className="exp-container">

        <motion.div
          className="exp-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="exp-eyebrow">
            <Sparkles size={15} />
            04 / EXPERIENCE
          </span>

          <h2>
            My journey of <span>learning & building.</span>
          </h2>

          <p>
            From industry experience to university research,
            every opportunity has helped me grow as an engineer.
          </p>
        </motion.div>

        <div className="exp-timeline">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="exp-card"
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.15 }}
              >
                <div className="exp-card-top">
                  <div className="exp-icon">
                    <Icon size={23} />
                  </div>

                  <span className="exp-number">{item.number}</span>
                </div>

                <span className="exp-type">{item.type}</span>

                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>

                <div className="exp-date">
                  <CalendarDays size={16} />
                  {item.period}
                </div>

                <p className="exp-description">
                  {item.description}
                </p>

                <div className="exp-divider" />

                <h5>What I worked on</h5>

                <ul className="exp-points">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="exp-bottom-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="exp-note-line" />
          <p>Curiosity drives me. Experience shapes me.</p>
          <span className="exp-note-line" />
        </motion.div>

      </div>
    </section>
  );
}
