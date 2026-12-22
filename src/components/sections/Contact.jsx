
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Phone,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingMessages = JSON.parse(
      localStorage.getItem("portfolioMessages") || "[]"
    );

    const newMessage = {
      ...form,
      date: new Date().toISOString(),
    };

    localStorage.setItem(
      "portfolioMessages",
      JSON.stringify([...existingMessages, newMessage])
    );

    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="contact-eyebrow">05 / GET IN TOUCH</span>
          <h2>
            Have an idea? <span>Let's connect.</span>
          </h2>
          <p>
            I'm always open to discussing new opportunities,
            innovative ideas, collaborations and interesting projects.
          </p>
        </motion.div>

        <div className="contact-grid">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's start a conversation.</h3>
            <p>
              Whether you have an opportunity, a project idea or
              simply want to connect, feel free to reach out.
            </p>

            <a
              href="mailto:harshithasunkara09@gmail.com"
              className="contact-detail"
            >
              <span className="contact-detail-icon"><Mail /></span>
              <span>
                <small>EMAIL ME</small>
                <strong>harshithasunkara09@gmail.com</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>

            <a
              href="tel:+917893519690"
              className="contact-detail"
            >
              <span className="contact-detail-icon"><Phone /></span>
              <span>
                <small>CALL ME</small>
                <strong>+91 78935 19690</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin /></span>
              <span>
                <small>LOCATION</small>
                <strong>Bengaluru, India</strong>
              </span>
            </div>

            <div className="contact-socials">
              <span>FIND ME ON</span>

              <a
                href="https://github.com/Sunkara-Harshitha09"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>

              <a
                href="https://www.linkedin.com/in/harshithasunkara09"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact-form-heading">
              <h3>Send me a message</h3>
              <p>I'll be happy to hear from you.</p>
            </div>

            {submitted && (
              <div className="contact-success">
                <CheckCircle2 size={19} />
                Message saved successfully in this browser!
              </div>
            )}

            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What would you like to discuss?"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="5"
              required
            />

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
