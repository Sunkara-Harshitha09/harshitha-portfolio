import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Certifications from "./Certifications";
import {
  BriefcaseBusiness,
  BookOpen,
  Users,
  Trophy,
  Search,
  Github,
  ExternalLink,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  Bot,
  X,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Award,
  MessageCircle,
  FileText,
  GitCommitHorizontal,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const GITHUB_USERNAME = "Sunkara-Harshitha09";
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

const experience = [
  {
    role: "Python Intern",
    organisation: "Proglint",
    period: "July 2026 ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ October 2026",
    type: "Industry Internship",
    description:
      "Worked on Python-based computer vision and video analytics workflows, including image and video processing, object detection, tracking, model inference and ONNX validation.",
    skills: ["Python", "Computer Vision", "ONNX", "Docker", "AI Agents"],
  },
  {
    role: "Research Intern",
    organisation: "CAP Lab, Alliance University",
    period: "February 2026 ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œ June 2026",
    type: "Research Internship",
    description:
      "Worked with machine-learning pipelines and environmental datasets. Supported experimentation, model evaluation, troubleshooting and technical documentation.",
    skills: ["Python", "Machine Learning", "Research", "Data Analysis"],
  },
];

const research = [
  {
    title: "Integrated Climate Modelling with RL-Based Adaptive Control",
    category: "Machine Learning Research",
    description:
      "Research integrating Reinforcement Learning-based adaptive control with climate modelling for environmental prediction and trend analysis.",
    highlight: "Reported 22% reduction in RMSE",
    technologies: ["Python", "Machine Learning", "Reinforcement Learning"],
  },
];

const leadership = [
  {
    title: "NSS Cell - Alliance University",
    period: "2023 - 2025",
    description:
      "Active member of the university's National Service Scheme (NSS) Cell.",
    icon: Users,
  },
  {
    title: "Alliance University Hackathon",
    period: "2026",
    description:
      "Participated in a university hackathon and explored technology-driven problem solving.",
    icon: Trophy,
  },
];

const projects = [
  {
    title: "YOLO11m Object Detection & MCByteTrack",
    category: "Computer Vision",
    description:
      "Object detection and multi-object tracking with YOLO11m, MCByteTrack and model inference comparisons.",
    stack: ["Python", "YOLO11m", "ONNX", "OpenCV"],
    link: `${GITHUB_URL}/YOLO11m_MCByteTrack`,
  },
  {
    title: "DeepStream GPU Video Analytics Pipeline",
    category: "Computer Vision",
    description:
      "GPU-oriented video analytics pipeline exploring NVIDIA DeepStream and YOLO11m ONNX integration.",
    stack: ["DeepStream", "CUDA", "TensorRT", "GStreamer"],
    link: `${GITHUB_URL}/DeepStream-GPU-Pipeline`,
  },
  {
    title: "Image Dataset Analyzer",
    category: "Computer Vision",
    description:
      "Image dataset inspection, metadata extraction, image processing and automated report generation.",
    stack: ["Python", "OpenCV", "Pandas", "Matplotlib"],
    link: `${GITHUB_URL}/Image_Dataset_Analyzer`,
  },
  {
    title: "Retail Image Analysis Tool",
    category: "Computer Vision",
    description:
      "Image quality analysis for brightness, exposure, blur, contrast, noise and resolution.",
    stack: ["Python", "OpenCV", "NumPy"],
    link: `${GITHUB_URL}/Retail_Image_Analysis`,
  },
  {
    title: "Video Processing Tool",
    category: "Video Engineering",
    description:
      "Video processing utilities for RTSP recording, frame extraction and motion detection.",
    stack: ["Python", "OpenCV", "FFmpeg", "MediaMTX"],
    link: `${GITHUB_URL}/Video_Processing_Tool`,
  },
  {
    title: "GStreamer Training & Video Pipelines",
    category: "Video Engineering",
    description:
      "Practical multimedia pipelines covering video recording, RTSP streaming and frame extraction.",
    stack: ["GStreamer", "FFmpeg", "RTSP"],
    link: `${GITHUB_URL}/GStreamer_Training`,
  },
  {
    title: "CampusConnect ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â University Portal",
    category: "UI/UX Design",
    description:
      "A university-focused digital platform connecting students, faculty, departments and placement information.",
    stack: ["Figma", "UI/UX", "HTML", "CSS"],
    link: "https://campusconnect-au.netlify.app/",
    linkLabel: "Live Website",
  },
  {
    title: "DeutschÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œJozsa Quantum Algorithm",
    category: "Quantum Computing",
    description:
      "Quantum circuit implementation to identify constant and balanced Boolean functions.",
    stack: ["Python", "Qiskit", "Google Colab"],
    link:
      "https://colab.research.google.com/drive/1txaq5pZak2BbJcDRITjaBmEBRAfuFtPK?usp=sharing",
    linkLabel: "Open Colab",
  },
];

const achievements = [
  {
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft",
    detail: "AI-900 Certification",
    icon: Award,
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    detail: "Cloud fundamentals certification",
    icon: Trophy,
  },
  {
    title: "Certified AI Foundations Associate",
    issuer: "Oracle",
    detail: "AI foundations certification",
    icon: Sparkles,
  },
];

const assistantAnswers = {
  experience: {
    brief: "Harshitha completed a Python internship at Proglint and a research internship at CAP Lab, Alliance University.",
    detailed: "Harshitha worked as a Python Intern at Proglint from July to October 2026. Her work involved Python-based computer vision and video analytics workflows, including image and video processing, object detection, tracking, model inference and ONNX validation. She also worked as a Research Intern at CAP Lab, Alliance University, from February to June 2026, supporting machine-learning experiments, environmental dataset analysis, model evaluation and technical documentation."
  },
  skills: {
    brief: "Her main technical areas are Python, AI/ML, Computer Vision, YOLO, OpenCV, ONNX, SQL, FastAPI, Docker and UI/UX.",
    detailed: "Harshitha's technical strengths span several areas:\n\nÃ¢â‚¬Â¢ Programming: Python, C++, Java and SQL.\nÃ¢â‚¬Â¢ AI and Machine Learning: Machine Learning, Reinforcement Learning and AI applications.\nÃ¢â‚¬Â¢ Computer Vision: YOLO, OpenCV, object detection, tracking and image/video processing.\nÃ¢â‚¬Â¢ Model and video pipelines: ONNX, NVIDIA DeepStream, GStreamer and FFmpeg.\nÃ¢â‚¬Â¢ Development and data: FastAPI, PostgreSQL, MongoDB, Docker and Git.\nÃ¢â‚¬Â¢ Design: Figma, UI/UX and responsive web experiences.\n\nThese skills come from her academic work, internships and projects."
  },
  projects: {
    brief: "Her portfolio includes computer vision, video analytics, image analysis, CampusConnect UI/UX and a quantum computing implementation.",
    detailed: "Harshitha has worked on projects across different technical areas:\n\n1. YOLO11m + MCByteTrack Ã¢â‚¬â€ object detection and multi-object tracking.\n2. NVIDIA DeepStream GPU Pipeline Ã¢â‚¬â€ video analytics pipeline exploration with YOLO ONNX integration.\n3. Image Dataset Analyzer Ã¢â‚¬â€ dataset inspection, metadata extraction and report generation.\n4. Retail Image Analysis Ã¢â‚¬â€ image quality checks such as blur, brightness, contrast and resolution.\n5. Video Processing Tool Ã¢â‚¬â€ RTSP recording, frame extraction and motion detection.\n6. GStreamer Training Ã¢â‚¬â€ multimedia and video streaming pipelines.\n7. CampusConnect Ã¢â‚¬â€ a university portal UI/UX project with a deployed website.\n8. DeutschÃ¢â‚¬â€œJozsa Algorithm Ã¢â‚¬â€ a quantum circuit implementation using Qiskit.\n\nAsk me about any one project and I can explain its purpose, technologies and implementation separately."
  },
  research: {
    brief: "Her research explores Integrated Climate Modelling with Reinforcement Learning-based Adaptive Control. It reports a 22% reduction in RMSE.",
    detailed: "Her research topic is Integrated Climate Modelling with RL-Based Adaptive Control. It explores the use of Reinforcement Learning-based adaptive control alongside climate modelling for environmental prediction and trend analysis. The reported result is a 22% reduction in RMSE. This is a research result, not a claim that every climate model or deployment achieves the same improvement."
  },
  education: {
    brief: "Harshitha is pursuing a B.Tech in CSE, specializing in AI & ML, at Alliance University, Bengaluru (2023Ã¢â‚¬â€œ2027).",
    detailed: "Harshitha is pursuing a Bachelor of Technology in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning, at Alliance University, Bengaluru. Her programme period is 2023Ã¢â‚¬â€œ2027. Her current portfolio education card lists a CGPA of 9.0."
  },
  certifications: {
    brief: "Her certificate gallery includes technical courses and professional learning credentials, including Microsoft Azure AI Fundamentals preparation and NPTEL Machine Learning.",
    detailed: "Harshitha's portfolio has a dedicated certificate gallery with certificate previews and downloads. The listed items include Cisco Introduction to Data Science, Coursera UCI Data Security and Privacy, Microsoft Azure AI Fundamentals (AI-900) preparation, NPTEL Introduction to Machine Learning (Elite), and the CGI Future Ready Talent Program. The gallery is the best place to inspect the exact certificate records."
  },
  contact: {
    brief: "You can contact Harshitha by email at harshithasunkara09@gmail.com or through her LinkedIn and GitHub profiles.",
    detailed: "For professional opportunities, internships, collaborations or project discussions, you can reach Harshitha at harshithasunkara09@gmail.com. Her LinkedIn profile is linkedin.com/in/harshithasunkara09 and her GitHub profile is github.com/Sunkara-Harshitha09. The Contact section also provides the available call and contact options."
  },
  fallback: {
    brief: "I can help with Harshitha's education, internships, skills, projects, research, certifications and contact details. Try one of those topics.",
    detailed: "I'm Harshitha's portfolio companion. I can explain her academic background, internship responsibilities, technical skills, individual projects, climate-modelling research, certifications and contact information. For a more useful answer, ask a specific question such as Ã¢â‚¬Å“Explain the DeepStream projectÃ¢â‚¬Â or Ã¢â‚¬Å“What did she do during her Proglint internship?Ã¢â‚¬Â"
  }
};
function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <motion.div
      className="enhance-heading"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{accent}</span>
      </h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function ExperienceTimeline() {
  return (
    <section className="enhance-section experience-timeline" id="experience-timeline">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="MY JOURNEY"
          title="Experience &"
          accent="Internships."
          description="The practical experiences that have shaped my engineering and research journey."
        />

        <div className="timeline-list">
          {experience.map((item, index) => (
            <motion.article
              className="timeline-card"
              key={item.organisation}
              initial={{ opacity: 0, x: index % 2 ? 35 : -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="timeline-marker">
                <BriefcaseBusiness size={19} />
              </div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span>{item.type}</span>
                  <span>
                    <CalendarDays size={14} />
                    {item.period}
                  </span>
                </div>
                <h3>{item.role}</h3>
                <h4>{item.organisation}</h4>
                <p>{item.description}</p>
                <div className="enhance-tags">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchPublications() {
  return (
    <section className="enhance-section research-section" id="research">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="RESEARCH & PUBLICATIONS"
          title="Ideas backed by"
          accent="research."
          description="Research work exploring machine learning and intelligent environmental modelling."
        />

        <div className="research-grid">
          {research.map((item) => (
            <motion.article
              className="research-card"
              key={item.title}
              whileHover={{ y: -7 }}
              transition={{ duration: 0.25 }}
            >
              <div className="enhance-icon">
                <BookOpen size={27} />
              </div>
              <span className="research-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="research-highlight">
                <CheckCircle2 size={17} />
                {item.highlight}
              </div>
              <div className="enhance-tags">
                {item.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="research-footnote">
                <FileText size={16} />
                Research project
              </div>
            </motion.article>
          ))}
        </div>
        <p className="enhance-disclaimer">
          Publication title, journal name, DOI and publication link can be
          added when those details are available.
        </p>
      </div>
    </section>
  );
}

function LeadershipVolunteering() {
  return (
    <section className="enhance-section leadership-section" id="leadership">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="BEYOND THE CLASSROOM"
          title="Leadership &"
          accent="involvement."
          description="University activities, collaboration and community participation."
        />

        <div className="leadership-grid">
          {leadership.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="leadership-card"
                key={item.title}
                whileHover={{ y: -6 }}
              >
                <div className="enhance-icon">
                  <Icon size={25} />
                </div>
                <span className="leadership-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCaseStudies() {
  const caseStudies = [
    {
      number: "01",
      title: "YOLO11m + MCByteTrack",
      label: "OBJECT DETECTION & TRACKING",
      problem:
        "Video analytics requires detecting objects and maintaining their identities across frames.",
      approach:
        "Developed a workflow combining YOLO11m detection with MCByteTrack and explored PyTorch and ONNX inference.",
      outcome:
        "Created a structured detection and tracking pipeline with inference and performance observations.",
      stack: "Python ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· YOLO11m ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· ONNX ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· OpenCV",
      link: `${GITHUB_URL}/YOLO11m_MCByteTrack`,
    },
    {
      number: "02",
      title: "Climate Modelling with RL",
      label: "RESEARCH CASE STUDY",
      problem:
        "Environmental prediction can benefit from adaptive modelling approaches.",
      approach:
        "Integrated Reinforcement Learning-based adaptive control with climate modelling and evaluated prediction performance.",
      outcome:
        "The research reports a 22% reduction in RMSE.",
      stack: "Python ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Machine Learning ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· Reinforcement Learning",
      link: null,
    },
    {
      number: "03",
      title: "CampusConnect",
      label: "UI/UX & FRONTEND",
      problem:
        "University information can be difficult to navigate when content is spread across multiple pages.",
      approach:
        "Designed and developed a university portal experience for faculty, departments, placements and student-facing information.",
      outcome:
        "Published a live university portal with responsive navigation and information pages.",
      stack: "Figma ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· UI/UX ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· HTML ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· CSS ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â· JavaScript",
      link: "https://campusconnect-au.netlify.app/",
    },
  ];

  return (
    <section className="enhance-section case-study-section" id="case-studies">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="SELECTED DEEP DIVES"
          title="Featured project"
          accent="case studies."
          description="A closer look at the problem, approach and outcome behind selected work."
        />

        <div className="case-study-list">
          {caseStudies.map((item) => (
            <motion.article
              className="case-study-card"
              key={item.number}
              whileHover={{ y: -5 }}
            >
              <div className="case-study-number">{item.number}</div>
              <div className="case-study-main">
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <div className="case-study-columns">
                  <div>
                    <h4>THE CHALLENGE</h4>
                    <p>{item.problem}</p>
                  </div>
                  <div>
                    <h4>THE APPROACH</h4>
                    <p>{item.approach}</p>
                  </div>
                  <div>
                    <h4>THE OUTCOME</h4>
                    <p>{item.outcome}</p>
                  </div>
                </div>
                <div className="case-study-footer">
                  <p>{item.stack}</p>
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noreferrer">
                      View project <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span>Research project</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [answerMode, setAnswerMode] = useState("brief");

  const [messages, setMessages] = useState([
    {
      from: "assistant",
      text: "Hiii! I'm Harshitha's little portfolio companion. Ã°Å¸Â¦â€¹ Ask me about her projects, skills, internships or research. You can switch between Brief and In-depth answers anytime!",
    },
  ]);

  useEffect(() => {
    const openCopilot = () => setOpen(true);
    window.addEventListener("portfolio:open-copilot", openCopilot);

    return () => {
      window.removeEventListener("portfolio:open-copilot", openCopilot);
    };
  }, []);

  const suggestions = [
    "Tell me about her experience",
    "Explain her projects",
    "What are her technical skills?",
    "Tell me about her research",
  ];

  function answerQuestion(value) {
    const text = value.trim();
    if (!text) return;

    const q = text.toLowerCase();
    let topic = "fallback";

    if (/experience|internship|intern|proglint|cap lab/.test(q)) {
      topic = "experience";
    } else if (/skill|technology|tech stack|programming/.test(q)) {
      topic = "skills";
    } else if (/project|built|campusconnect|yolo|deepstream|gstreamer|quantum|dataset|retail/.test(q)) {
      topic = "projects";
    } else if (/research|publication|climate|reinforcement learning|rmse/.test(q)) {
      topic = "research";
    } else if (/education|college|university|cgpa|degree|study/.test(q)) {
      topic = "education";
    } else if (/certificate|certification|nptel|azure|aws|oracle|credential/.test(q)) {
      topic = "certifications";
    } else if (/contact|email|linkedin|github|phone|hire|reach/.test(q)) {
      topic = "contact";
    }

    const answer = assistantAnswers[topic][answerMode];

    setMessages((current) => [
      ...current,
      { from: "user", text },
      { from: "assistant", text: answer },
    ]);

    setQuestion("");
  }

  return (
    <div className="portfolio-assistant">
      <AnimatePresence>
        {open && (
          <motion.div
            className="assistant-panel cute-copilot-panel"
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <div className="assistant-header cute-copilot-header">
              <div className="assistant-avatar cute-copilot-avatar">
                <Sparkles size={22} />
              </div>

              <div className="copilot-heading-text">
                <h3>Harshitha's Copilot</h3>
                <span><span className="copilot-online-dot" /> Your little portfolio guide</span>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Copilot"
              >
                <X size={19} />
              </button>
            </div>

            <div className="copilot-welcome">
              <span>Ã°Å¸Â¦â€¹</span>
              <div>
                <strong>Hey there!</strong>
                <p>What would you like to know about Harshitha?</p>
              </div>
            </div>

            <div className="copilot-resume-actions">
  <a
    href="/resume/Harshitha_Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="copilot-view-resume"
  >
    <Eye size={16} />
    View Resume
  </a>

  <a
    href="/resume/Harshitha_Resume.pdf"
    download="Harshitha_Sunkara_Resume.pdf"
    className="copilot-download-resume"
  >
    <Download size={16} />
    Download
  </a>
</div>

<div className="assistant-mode-switch" aria-label="Answer detail">
              <button
                type="button"
                className={answerMode === "brief" ? "active" : ""}
                onClick={() => setAnswerMode("brief")}
              >
                <Sparkles size={14} /> Brief
              </button>

              <button
                type="button"
                className={answerMode === "detailed" ? "active" : ""}
                onClick={() => setAnswerMode("detailed")}
              >
                <BookOpen size={14} /> In-depth
              </button>
            </div>

            <div className="assistant-messages cute-copilot-messages">
              {messages.map((message, index) => (
                <motion.div
                  className={`assistant-message ${message.from}`}
                  key={`${message.from}-${index}`}
                  initial={{ opacity: 0, y: 9 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {message.text}
                </motion.div>
              ))}
            </div>

            <div className="assistant-suggestions cute-copilot-suggestions">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion}
                  onClick={() => answerQuestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              className="assistant-input cute-copilot-input"
              onSubmit={(event) => {
                event.preventDefault();
                answerQuestion(question);
              }}
            >
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask me about Harshitha..."
                aria-label="Ask Copilot about Harshitha"
              />

              <button type="submit" aria-label="Send question">
                <Send size={18} />
              </button>
            </form>

            <div className="copilot-footer">
              Made with a little sparkle <span>Ã¢Å“Â¦</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="assistant-launcher cute-copilot-launcher"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Open Harshitha's Copilot"
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open && <span>Ask Copilot Ã°Å¸Â¦â€¹</span>}
      </motion.button>
    </div>
  );
}
function ProjectExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Computer Vision",
    "Video Engineering",
    "UI/UX Design",
    "Quantum Computing",
  ];

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return projects.filter((project) => {
      const categoryMatch =
        category === "All" || project.category === category;
      const searchMatch =
        `${project.title} ${project.description} ${project.stack.join(" ")}`
          .toLowerCase()
          .includes(query);
      return categoryMatch && searchMatch;
    });
  }, [search, category]);

  return (
    <section className="enhance-section explorer-section" id="project-explorer">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="INTERACTIVE PROJECT LIBRARY"
          title="Find a project"
          accent="to explore."
          description="Search and filter projects by area, technology or project name."
        />

        <div className="explorer-controls">
          <div className="explorer-search">
            <Search size={19} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects or technologies..."
              aria-label="Search projects"
            />
          </div>
          <div className="explorer-filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="explorer-count">
          Showing {filtered.length} of {projects.length} projects
        </p>

        <motion.div layout className="explorer-grid">
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.article
                className="explorer-card"
                key={project.title}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="enhance-tags">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.linkLabel || "View project"}
                  <ArrowUpRight size={16} />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="explorer-empty">
            No matching projects. Try another search.
          </div>
        )}
      </div>
    </section>
  );
}

function RecruiterContact() {
  return (
    <section className="enhance-section recruiter-section" id="recruiter-contact">
      <div className="enhance-container">
        <motion.div
          className="recruiter-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="recruiter-copy">
            <span className="section-eyebrow">FOR RECRUITERS & COLLABORATORS</span>
            <h2>
              Let's build something <span>meaningful.</span>
            </h2>
            <p>
              Interested in AI/ML engineering, computer vision, research or
              software development opportunities? I'd be happy to connect.
            </p>
            <div className="recruiter-actions">
              <a href="mailto:harshithasunkara09@gmail.com">
                <Mail size={17} /> Email Harshitha
              </a>
              <a
                href="https://www.linkedin.com/in/harshithasunkara09"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
            </div>
          </div>
          <div className="recruiter-art">
            <div className="recruiter-art-icon">
              <BriefcaseBusiness size={58} />
            </div>
            <Sparkles className="recruiter-sparkle" size={28} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AchievementGallery() {
  return (
    <section className="enhance-section achievement-section" id="achievements">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="CERTIFICATIONS & MILESTONES"
          title="Learning never"
          accent="stops."
          description="Professional certifications and learning milestones."
        />

        <div className="achievement-grid">
          {achievements.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="achievement-card"
                key={item.title}
                whileHover={{ y: -7, rotate: -1 }}
              >
                <div className="achievement-decoration">
                  <Sparkles size={18} />
                </div>
                <div className="achievement-icon">
                  <Icon size={34} />
                </div>
                <span>{item.issuer}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <div className="achievement-verified">
                  <CheckCircle2 size={15} /> Certification
                </div>
              </motion.article>
            );
          })}
        </div>
        <p className="enhance-disclaimer">
          Add certificate image files later if you want this section to display
          scanned certificate previews.
        </p>
      </div>
    </section>
  );
}

function GitHubActivity() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadActivity() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=8`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("GitHub activity unavailable");

        const data = await response.json();
        setEvents(Array.isArray(data) ? data : []);
        setStatus("success");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      }
    }

    loadActivity();
    return () => controller.abort();
  }, []);

  function describeEvent(event) {
    if (event.type === "PushEvent") {
      const count = event.payload?.commits?.length || 0;
      return `Pushed ${count} commit${count === 1 ? "" : "s"} to ${event.repo.name}`;
    }
    if (event.type === "CreateEvent") {
      return `Created a repository or branch in ${event.repo.name}`;
    }
    if (event.type === "PullRequestEvent") {
      return `Updated a pull request in ${event.repo.name}`;
    }
    if (event.type === "IssuesEvent") {
      return `Worked on an issue in ${event.repo.name}`;
    }
    if (event.type === "WatchEvent") {
      return `Starred ${event.repo.name}`;
    }
    if (event.type === "ForkEvent") {
      return `Forked ${event.repo.name}`;
    }
    return `${event.type.replace("Event", "")} activity in ${event.repo.name}`;
  }

  return (
    <section className="enhance-section github-section" id="github-activity">
      <div className="enhance-container">
        <SectionHeading
          eyebrow="OPEN SOURCE & DEVELOPMENT"
          title="GitHub"
          accent="activity."
          description="A live snapshot of recent public activity from my GitHub profile."
        />

        <div className="github-panel">
          <div className="github-panel-heading">
            <div className="github-profile-mark">
              <Github size={28} />
            </div>
            <div>
              <h3>{GITHUB_USERNAME}</h3>
              <p>Public GitHub activity</p>
            </div>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              Visit profile <ExternalLink size={15} />
            </a>
          </div>

          {status === "loading" && (
            <p className="github-message">Loading recent GitHub activity...</p>
          )}

          {status === "error" && (
            <div className="github-message">
              GitHub activity could not be loaded right now. You can still
              explore the public profile using the link above.
            </div>
          )}

          {status === "success" && events.length === 0 && (
            <p className="github-message">
              No recent public events were returned by GitHub.
            </p>
          )}

          {status === "success" && events.length > 0 && (
            <div className="github-event-list">
              {events.map((event) => (
                <div className="github-event" key={event.id}>
                  <div className="github-event-icon">
                    <GitCommitHorizontal size={18} />
                  </div>
                  <div>
                    <p>{describeEvent(event)}</p>
                    <span>
                      {new Date(event.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="github-api-note">
            Activity is provided by GitHub's public events API. GitHub may limit
            how frequently this data can be requested.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function PortfolioEnhancements() {
  return (
    <>
      <ResearchPublications />
      <Certifications />
      <LeadershipVolunteering />
      <GitHubActivity />
</>
  );
}