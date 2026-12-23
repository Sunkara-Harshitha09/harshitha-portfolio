import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  Eye,
  FileText,
  X,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import "./Certifications.css";

const certificates = [
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "November 2025",
    category: "Technical",
    type: "image",
    file: "/Certificates/Technical_Certifications/Cisco_Introduction_to_Data_Science.png",
  },
  {
    title: "Data, Security, and Privacy",
    issuer: "University of California, Irvine · Coursera",
    date: "October 2025",
    category: "Technical",
    type: "image",
    file: "/Certificates/Technical_Certifications/Coursera_UCI_Data_Security_and_Privacy.png",
  },
  {
    title: "Preparing for AI-900: Microsoft Azure AI Fundamentals",
    issuer: "Microsoft · Coursera",
    date: "June 2025",
    category: "Technical",
    type: "image",
    file: "/Certificates/Technical_Certifications/Microsoft_Azure_AI_Fundamentals_AI900_Preparation.png",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL · IIT Kharagpur",
    date: "July – September 2025",
    category: "Technical",
    type: "pdf",
    file: "/Certificates/Technical_Certifications/NPTEL_Introduction_to_Machine_Learning_Elite.pdf",
    highlight: "Elite",
  },
  {
    title: "5-Day Future Ready Talent Program",
    issuer: "CGI",
    date: "June 2026",
    category: "Programs",
    type: "image",
    file: "/Certificates/Programs_and_Internships/CGI_Future_Ready_Talent_Program_Completion_Evidence.png",
    highlight: "Program Completion",
  },
];

const categories = ["All", "Technical", "Programs"];

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = certificates.filter(
    (item) =>
      activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">
        <motion.div
          className="certifications-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="certifications-eyebrow">
            MY LEARNING JOURNEY
          </span>
          <h2>Certifications & Achievements<span>.</span></h2>
          <p>
            Continuous learning, technical knowledge, and professional
            development through courses and programs.
          </p>
        </motion.div>

        <div className="certifications-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "cert-filter active"
                  : "cert-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="certifications-grid">
          {filtered.map((item, index) => (
            <motion.article
              key={item.title}
              className="certification-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -7 }}
              layout
            >
              <div className="certification-card-top">
                <div className="certification-icon">
                  {item.category === "Programs" ? (
                    <BriefcaseBusiness />
                  ) : (
                    <Award />
                  )}
                </div>
                {item.highlight && (
                  <span className="certification-highlight">
                    {item.highlight}
                  </span>
                )}
              </div>

              <div className="certification-card-content">
                <span className="certification-category">
                  {item.category}
                </span>
                <h3>{item.title}</h3>
                <p className="certification-issuer">{item.issuer}</p>
                <span className="certification-date">{item.date}</span>
              </div>

              <div className="certification-actions">
                <button
                  className="cert-view-button"
                  onClick={() => setSelected(item)}
                >
                  <Eye size={17} /> View Certificate
                </button>

                <a
                  className="cert-download-button"
                  href={item.file}
                  download
                  aria-label="Download certificate"
                >
                  <FileText size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="certifications-note">
          <GraduationCap size={20} />
          <p>
            Always learning, exploring new technologies, and building
            practical skills.
          </p>
        </div>
      </div>

      {selected && (
        <div
          className="cert-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="cert-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="cert-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close certificate"
            >
              <X />
            </button>

            <h3>{selected.title}</h3>
            <p>{selected.issuer}</p>

            {selected.type === "pdf" ? (
              <iframe
                src={selected.file}
                title={selected.title}
                className="cert-pdf-preview"
              />
            ) : (
              <img
                src={selected.file}
                alt={selected.title}
                className="cert-image-preview"
              />
            )}

            <a
              href={selected.file}
              target="_blank"
              rel="noreferrer"
              className="cert-open-original"
            >
              Open Original <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
