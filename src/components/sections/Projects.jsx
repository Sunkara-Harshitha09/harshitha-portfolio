
import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Github,
  ExternalLink,
  ArrowUpRight,
  X,
  BrainCircuit,
  Camera,
  Video,
  Cpu,
  ScanEye,
  Code2,
  Workflow,
  CloudSun,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Layers,
  Network,
  Globe,
  BookOpen,
  FileText,
} from "lucide-react";

const GITHUB = "https://github.com/Sunkara-Harshitha09";

const projects = [
  {
    id: 1,
    image: "/projects/climate-modelling.png",
    title: "Integrated Climate Modelling with RL-Based Adaptive Control",
    category: "AI & ML",
    type: "PUBLISHED RESEARCH",
    icon: CloudSun,
    featured: true,
    status: "Journal Research Published",
    description:
      "An integrated climate modelling research project exploring Reinforcement Learning-based adaptive control.",
    overview:
      "Research work combining integrated climate modelling with Reinforcement Learning-based adaptive control to investigate intelligent environmental modelling.",
    features: [
      "Integrated climate modelling.",
      "Reinforcement Learning-based adaptive control.",
      "Climate forecasting and model evaluation.",
      "Performance analysis using RMSE.",
      "Research publication.",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Reinforcement Learning",
      "Climate Modelling",
    ],
    role: "Research and AI/ML Development",
    github: null,
  },

  {
    id: 2,
    image: "/projects/yolo-tracking.png",
    title: "YOLO11m Object Detection & MCByteTrack",
    category: "Computer Vision",
    type: "OBJECT DETECTION & TRACKING",
    icon: ScanEye,
    featured: true,
    description:
      "An object detection and multi-object tracking pipeline with PyTorch, ONNX and TensorRT comparisons.",
    overview:
      "Developed a computer vision workflow combining YOLO11m detection and MCByteTrack tracking, with separate experiments for PyTorch, ONNX and TensorRT.",
    features: [
      "YOLO11m object detection.",
      "ONNX model conversion and inference.",
      "MCByteTrack multi-object tracking.",
      "CPU and GPU performance comparisons.",
      "Detection and tracking analytics.",
    ],
    technologies: [
      "Python",
      "YOLO11m",
      "PyTorch",
      "ONNX",
      "TensorRT",
      "OpenCV",
      "ByteTrack",
    ],
    role: "Computer Vision Development",
    github:
      "https://github.com/Sunkara-Harshitha09/YOLO11m_MCByteTrack",
  },

  {
    id: 3,
    image: "/projects/deepstream.png",
    title: "DeepStream GPU Video Analytics Pipeline",
    category: "Computer Vision",
    type: "GPU ACCELERATION",
    icon: Cpu,
    description:
      "GPU-accelerated video analytics using NVIDIA DeepStream and YOLO11m ONNX.",
    overview:
      "A GPU-oriented video analytics pipeline exploring NVIDIA DeepStream, CUDA, TensorRT and YOLO11m ONNX integration.",
    features: [
      "YOLO11m ONNX integration.",
      "Object detection.",
      "Multi-object tracking pipeline.",
      "Video processing and recording.",
      "Performance benchmarking.",
    ],
    technologies: [
      "Python",
      "NVIDIA DeepStream",
      "CUDA",
      "TensorRT",
      "ONNX",
      "GStreamer",
    ],
    role: "AI Video Analytics Development",
    github:
      "https://github.com/Sunkara-Harshitha09/DeepStream-GPU-Pipeline",
  },

  {
    id: 4,
    image: "/projects/deepstream.png",
    title: "QSR Queue Management & Analytics",
    category: "Computer Vision",
    type: "INTELLIGENT VIDEO ANALYTICS",
    icon: Workflow,
    description:
      "An intelligent queue analytics solution designed for customer monitoring and waiting-time analysis.",
    overview:
      "Worked on a video analytics workflow using NVIDIA DeepStream and database integration for quick-service restaurant queue monitoring.",
    features: [
      "Customer counting.",
      "Queue length monitoring.",
      "Waiting-time analytics.",
      "Video analytics pipeline.",
      "PostgreSQL integration.",
    ],
    technologies: [
      "Python",
      "NVIDIA DeepStream",
      "PostgreSQL",
      "Docker",
      "Computer Vision",
    ],
    role: "AI Video Analytics and Backend Development",
    github: null,
  },

  {
    id: 5,
    image: "/projects/deepstream.png",
    title: "DeepStream & FastAPI Video Analytics",
    category: "Computer Vision",
    type: "AI + BACKEND INTEGRATION",
    icon: Video,
    description:
      "An end-to-end video analytics workflow connecting computer vision models with backend services.",
    overview:
      "Worked on integrating YOLO-based video analytics with FastAPI and database technologies.",
    features: [
      "YOLO-based object detection.",
      "FastAPI integration.",
      "PostgreSQL JSONB storage.",
      "MongoDB integration.",
      "Video analytics workflows.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "YOLO",
      "NVIDIA DeepStream",
      "PostgreSQL",
      "MongoDB",
    ],
    role: "AI and Backend Development",
    github: null,
  },

  {
    id: 6,
    image: "/projects/image-analyzer.png",
    title: "Image Dataset Analyzer",
    category: "Computer Vision",
    type: "IMAGE PROCESSING",
    icon: Camera,
    description:
      "A Python application for image dataset analysis, metadata extraction, image processing and report generation.",
    overview:
      "Built a modular image dataset analysis application that scans image folders, extracts metadata, performs image processing and generates reports.",
    features: [
      "Image dataset inspection.",
      "Metadata extraction.",
      "Grayscale conversion and resizing.",
      "Gaussian blur and Canny edge detection.",
      "Histogram generation.",
      "Automated CSV and text reports.",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "Pillow",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
    role: "Python and Image Processing Development",
    github:
      "https://github.com/Sunkara-Harshitha09/Image_Dataset_Analyzer",
  },

  {
    id: 7,
    image: "/projects/retail-analysis.png",
    title: "Retail Image Analysis Tool",
    category: "Computer Vision",
    type: "IMAGE QUALITY ANALYSIS",
    icon: ScanEye,
    description:
      "A Python and OpenCV tool for evaluating retail images before computer vision processing.",
    overview:
      "Developed an image quality analysis workflow to evaluate image brightness, exposure, blur, contrast, noise and resolution.",
    features: [
      "Image quality analysis.",
      "Brightness and exposure detection.",
      "Blur detection.",
      "Contrast and noise analysis.",
      "Resolution and histogram analysis.",
      "Quality scoring and recommendations.",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "NumPy",
    ],
    role: "Computer Vision Development",
    github:
      "https://github.com/Sunkara-Harshitha09/Retail_Image_Analysis",
  },

  {
    id: 8,
    image: "/projects/video-processing.png",
    title: "Video Processing Tool",
    category: "Computer Vision",
    type: "VIDEO PROCESSING",
    icon: Video,
    description:
      "A modular video processing application supporting RTSP recording, frame extraction and motion detection.",
    overview:
      "Developed a Python-based application for processing video files and RTSP streams with multiple video processing utilities.",
    features: [
      "RTSP video recording.",
      "Video frame cutting.",
      "Frame-by-frame processing.",
      "Frame difference motion detection.",
      "MOG2 background subtraction.",
      "Motion region visualization.",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "NumPy",
      "FFmpeg",
      "MediaMTX",
    ],
    role: "Python and Video Processing Development",
    github:
      "https://github.com/Sunkara-Harshitha09/Video_Processing_Tool",
  },

  {
    id: 9,
    image: "/projects/video-processing.png",
    title: "GStreamer Training & Video Pipelines",
    category: "Computer Vision",
    type: "MULTIMEDIA ENGINEERING",
    icon: Workflow,
    description:
      "Practical multimedia pipeline development covering video recording, RTSP streaming and frame extraction.",
    overview:
      "Hands-on GStreamer training covering video pipelines, webcam capture, recording, resizing, RTSP publishing and receiving.",
    features: [
      "GStreamer pipeline fundamentals.",
      "Webcam capture and recording.",
      "Video resizing and letterboxing.",
      "RTSP streaming with MediaMTX.",
      "Segmented recording.",
      "Frame extraction and FPS control.",
    ],
    technologies: [
      "GStreamer",
      "FFmpeg",
      "RTSP",
      "MediaMTX",
      "H.264",
    ],
    role: "Multimedia Pipeline Development",
    github:
      "https://github.com/Sunkara-Harshitha09/GStreamer_Training",
  },

  {
    id: 10,
    image: "/projects/campusconnect.png",
    title: "CampusConnect – University Portal",
    category: "UI/UX Design",
    type: "FEATURED UI/UX PROJECT",
    icon: GraduationCap,
    featured: true,
    status: "Live Website",
    description:
      "A university portal connecting students, faculty, departments and placement information.",
    overview:
      "Designed and developed a university-focused digital experience with dedicated pages for faculty, departments, placements, authentication and university information.",
    features: [
      "University homepage and navigation.",
      "Faculty and department pages.",
      "Placement information.",
      "Login, signup and forgot-password interfaces.",
      "Contact, FAQ and privacy pages.",
      "Responsive user interface.",
    ],
    technologies: [
      "Figma",
      "UI/UX Design",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    role: "UI/UX Design and Frontend Development",
    github: null,
    live: "https://campusconnect-au.netlify.app/",
  },

  {
    id: 11,
    image: "/projects/deutsch-jozsa.png",
    title: "Deutsch–Jozsa Quantum Algorithm",
    category: "Quantum Computing",
    type: "QUANTUM COMPUTING",
    icon: Network,
    description:
      "A quantum implementation of the Deutsch–Jozsa algorithm using Google Colab.",
    overview:
      "Implemented the Deutsch–Jozsa algorithm to identify constant and balanced Boolean functions using quantum circuit construction and measurement verification.",
    features: [
      "Quantum circuit construction.",
      "Constant function implementation.",
      "Balanced function implementation.",
      "Measurement counts.",
      "Algorithm result verification.",
    ],
    technologies: [
      "Python",
      "Qiskit",
      "Quantum Computing",
      "Google Colab",
    ],
    role: "Quantum Algorithm Implementation",
    github: null,
    colab:
      "https://colab.research.google.com/drive/1txaq5pZak2BbJcDRITjaBmEBRAfuFtPK?usp=sharing",
  },
];

const categories = [
  "All",
  "AI & ML",
  "Computer Vision",
  "UI/UX Design",
  "Quantum Computing",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

/* PROJECT CARD */

function ProjectCard({ project, index, onOpen }) {
  const Icon = project.icon;

  return (
    <motion.article
      className="project-card"
      variants={cardVariants}
      layout
      whileHover={{ y: -7 }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(project);
        }
      }}
    >
      <div className="project-card-top">
        <span className="project-card-number">
          {String(index + 1).padStart(2, "0")} /
        </span>
        <span className="project-card-type">
          {project.type}
        </span>
      </div>

      <div className="project-artwork">
        <motion.div
          className="project-artwork-circle"
          whileHover={{ rotate: 8, scale: 1.04 }}
        >
          {project.image ? (
            <img
              className="project-artwork-image"
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
            />
          ) : (
            <Icon size={45} strokeWidth={1.5} />
          )}
        </motion.div>
      </div>

      <div className="project-card-content">
        <span className="project-category">
          {project.category}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        {project.status && (
          <div className="project-showcase">
            <CheckCircle2 size={15} />
            {project.status}
          </div>
        )}

        <div className="project-card-footer">
          <span>VIEW PROJECT DETAILS</span>
          <ArrowUpRight size={19} />
        </div>
      </div>
    </motion.article>
  );
}

/* PROJECT DETAIL DASHBOARD */

function ProjectDashboard({ project, onClose }) {
  const Icon = project.icon;

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal"
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project"
        >
          <X size={20} />
        </button>

        <span className="project-modal-category">
          {project.category} / {project.type}
        </span>

        <div className="project-modal-icon">
          <Icon size={38} />
        </div>

        <h2>{project.title}</h2>

        {project.status && (
          <div className="project-showcase">
            <CheckCircle2 size={16} />
            {project.status}
          </div>
        )}

        <div className="project-modal-divider" />

        <div className="project-modal-block">
          <h3>
            <Sparkles size={19} />
            Project Overview
          </h3>
          <p>{project.overview}</p>
        </div>

        <div className="project-modal-divider" />

        <div className="project-modal-block">
          <h3>
            <Layers size={19} />
            Key Features
          </h3>

          <ul className="project-feature-list">
            {project.features.map((feature, index) => (
              <li key={index}>
                <span>
                  <CheckCircle2 size={16} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-modal-divider" />

        <div className="project-modal-block">
          <h3>
            <Code2 size={19} />
            Technologies Used
          </h3>

          <div className="project-modal-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="project-modal-divider" />

        <div className="project-modal-block">
          <h3>
            <GraduationCap size={19} />
            My Contribution
          </h3>
          <p>{project.role}</p>
        </div>

        <div className="project-modal-actions">

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-github-button"
            >
              <Github size={18} />
              Explore on GitHub
              <ExternalLink size={15} />
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-explore-button"
            >
              <Globe size={17} />
              View Live Website
              <ArrowUpRight size={16} />
            </a>
          )}

          {project.colab && (
            <a
              href={project.colab}
              target="_blank"
              rel="noreferrer"
              className="project-explore-button"
            >
              <BookOpen size={17} />
              Open Google Colab
              <ExternalLink size={15} />
            </a>
          )}

          {project.status === "Journal Research Published" && (
            <div className="project-research-note">
              <FileText size={17} />
              Published research project
            </div>
          )}

          {!project.github &&
            !project.live &&
            !project.colab &&
            project.status !== "Journal Research Published" && (
              <span className="project-research-note">
                Repository link not yet added.
              </span>
            )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* MAIN PROJECTS SECTION */

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  const campusProject = projects.find(
    (project) => project.id === 10
  );

  return (
    <>
      <section className="projects-section" id="projects">
        <div className="projects-container">

          <motion.div
            className="projects-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-eyebrow">
              MY PORTFOLIO / SELECTED WORK
            </span>

            <h2>
              Explore my <span>work.</span>
            </h2>

            <p>
              Exploring intelligent solutions through AI,
              Machine Learning, Computer Vision, UI/UX
              and emerging technologies.
            </p>
          </motion.div>

          {/* FEATURED CAMPUSCONNECT */}

          <motion.div
            className="featured-project"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="featured-content">
              <span className="featured-label">
                <Sparkles size={16} />
                FEATURED UI/UX PROJECT
              </span>

              <h3>CampusConnect.</h3>

              <p>
                A university-focused digital platform designed
                to connect students, faculty, departments and
                placement information through one experience.
              </p>

              <div className="featured-tags">
                <span>Figma</span>
                <span>UI/UX Design</span>
                <span>Frontend</span>
              </div>

              <div className="project-modal-actions">
                <button
                  className="project-explore-button"
                  onClick={() => setSelectedProject(campusProject)}
                >
                  Explore Project
                  <ArrowUpRight size={17} />
                </button>

                <a
                  href="https://campusconnect-au.netlify.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="project-github-button"
                >
                  <Globe size={17} />
                  Live Website
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="featured-visual">
              <motion.div
                className="featured-orbit"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                className="featured-icon-box featured-image-box"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              >
                <img
                  src="/projects/campusconnect.png"
                  alt="CampusConnect project preview"
                />
              </motion.div>

              <span className="featured-floating-tag">
                LIVE PROJECT
              </span>
            </div>
          </motion.div>

          {/* PROJECT FILTERS */}

          <div className="project-filter-area">
            <div className="project-filter-heading">
              <div>
                <span className="section-eyebrow">
                  DISCOVER MY PROJECTS
                </span>

                <h3>Things I've built.</h3>
              </div>

              <span className="project-count">
                {filteredProjects.length} PROJECTS
              </span>
            </div>

            <div className="project-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`project-filter ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* PROJECT GRID */}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="projects-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: 15 }}
            >
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={setSelectedProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ALL REPOSITORIES */}

          <motion.a
            href={`${GITHUB}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="all-projects-link"
            whileHover={{ y: -5 }}
          >
            <Github size={20} />
            Explore All Repositories
            <ExternalLink size={16} />
          </motion.a>

        </div>
      </section>

      {/* PROJECT DETAIL DASHBOARD */}

      <AnimatePresence>
        {selectedProject && (
          <ProjectDashboard
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default Projects;
