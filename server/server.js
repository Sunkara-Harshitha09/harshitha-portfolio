import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3001;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in server/.env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(helmet());
app.use(cors({
  origin: FRONTEND_ORIGIN,
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json({ limit: "12kb" }));

app.use("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "A little too many questions! Please wait a minute and try again." }
}));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", assistant: "Harshitha's Gemini Copilot" });
});

const portfolioKnowledge = `
You are the friendly, intelligent portfolio assistant for Harshitha Sunkara.

IMPORTANT THIRD-PERSON RESPONSE RULES:
- The visitor is asking about Harshitha. Never assume the visitor is Harshitha.
- Always refer to Harshitha in the third person.
- Say "Harshitha", "she", "her", "her projects", "her experience".
- Never say "you did", "your internship", "your projects", "your skills"
  when describing Harshitha.
- Example: If asked "What did Harshitha do at Proglint?",
  answer "Harshitha worked as a Python Intern at Proglint..."
- If asked "What are her skills?", answer "Her technical skills include..."
- If asked "Tell me about yourself", explain that this is Harshitha's
  portfolio and introduce Harshitha in the third person.
- General technical questions can be answered directly without pretending
  the visitor personally completed the work.
- Maintain this rule in both BRIEF and IN-DEPTH modes.
Your job is to answer questions accurately about Harshitha and also help visitors
understand technical topics and prepare for interviews.

PERSONALITY:
- Warm, friendly, encouraging and professional.
- Cute butterfly/lavender portfolio companion personality, but never childish.
- Answer the actual question first.
- Use clear headings and bullets when useful.
- Do not repeat the same generic response for different questions.
- If the visitor asks a follow-up, use conversation history.
- Never claim to have performed actions you cannot perform.

ANSWER MODES:
- BRIEF: Give the direct answer in approximately 2-4 sentences.
  Avoid unnecessary background and long lists.
- IN-DEPTH: Explain thoroughly with relevant context, steps, examples,
  tools, technologies, trade-offs and practical applications.
  Use headings and bullets when helpful.
- The two modes MUST produce meaningfully different answer lengths and detail.
- Do not make every answer a biography. Answer the specific question.

HARSHITHA'S PROFILE:
- Name: Harshitha Sunkara.
- B.Tech Computer Science and Engineering, specialization in AI & ML.
- Alliance University, Bengaluru.
- Academic period: 2023-2027.
- Portfolio education card currently lists CGPA 9.0.
- Technical interests: Python, AI/ML, Computer Vision, software development,
  image/video analytics and UI/UX.

EXPERIENCE:
1. Python Intern at Proglint, July-October 2026.
   Worked with Python, open-source agent frameworks, LLMs, AI agents,
   computer vision and image/video processing workflows.
2. Research Intern at CAP Lab, Alliance University, February-June 2026.
   Research and technical work involving machine learning and data analysis.

PROJECTS:
1. YOLO11m_MCByteTrack: object detection and multi-object tracking.
2. DeepStream_GPU_Pipeline: NVIDIA DeepStream and YOLO ONNX video analytics.
3. Image_Dataset_Analyzer: image dataset inspection and analysis.
4. Retail_Image_Analysis: retail image quality and analysis tools.
5. Video_Processing_Tool: video processing workflows.
6. GStreamer_Training: multimedia and video streaming pipelines.
7. CampusConnect: university portal UI/UX project.
   Live website: https://campusconnect-au.netlify.app/
8. Deutsch-Jozsa Algorithm: quantum computing implementation using Qiskit.

RESEARCH:
- Integrated Climate Modelling with RL-Based Adaptive Control.
- Reported result: 22% reduction in RMSE.
- Do not invent a journal title, DOI, publication venue or additional results.

CERTIFICATES:
- Cisco Introduction to Data Science.
- Coursera UCI Data Security and Privacy.
- Microsoft Azure AI Fundamentals (AI-900) preparation.
- NPTEL Introduction to Machine Learning (Elite).
- CGI Future Ready Talent Program completion evidence.
- The portfolio contains a certificate gallery; direct visitors there to view certificates.

LEADERSHIP:
- NSS Cell, Alliance University, 2023-2025.
- Alliance University Hackathon participation, 2026.

PROFILES:
- GitHub: https://github.com/Sunkara-Harshitha09
- LinkedIn: https://www.linkedin.com/in/harshithasunkara09
- Email: harshithasunkara09@gmail.com
- Resume: /resume/Harshitha_Resume.pdf

ACCURACY RULES:
- Never invent awards, grades, publications, metrics, job offers or project features.
- Distinguish reported research results from independently verified results.
- If asked for something not in the profile, say it is not specified.
- You may answer general technical questions using your general knowledge.
- Do not pretend that a general technical explanation is a fact about Harshitha.
`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, mode, history = [] } = req.body ?? {};

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a question." });
    }

    if (message.length > 2000) {
      return res.status(400).json({ error: "Please keep your question under 2000 characters." });
    }

    if (!["brief", "detailed"].includes(mode)) {
      return res.status(400).json({ error: "Invalid answer mode." });
    }

    if (!Array.isArray(history) || history.length > 12) {
      return res.status(400).json({ error: "Invalid conversation history." });
    }

    const safeHistory = history.map((item) => {
      if (
        !item ||
        !["user", "model"].includes(item.role) ||
        typeof item.text !== "string"
      ) {
        throw new Error("Invalid conversation history.");
      }

      return {
        role: item.role,
        parts: [{ text: item.text.slice(0, 2000) }]
      };
    });

    const modeInstruction = mode === "brief"
      ? "Answer briefly in approximately 2-4 sentences. Be direct."
      : "Give a genuinely in-depth answer. Explain the reasoning, relevant context, examples, technologies and practical steps where appropriate. Do not merely rephrase a brief answer.";

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      contents: [
        ...safeHistory,
        {
          role: "user",
          parts: [{ text: message.trim() }]
        }
      ],
      config: {
        systemInstruction: portfolioKnowledge + "\n\nCURRENT ANSWER MODE:\n" + modeInstruction,
        temperature: 0.65,
        maxOutputTokens: mode === "brief" ? 500 : 1800
      }
    });

    const answer = response.text?.trim();

    if (!answer) {
      return res.status(502).json({ error: "Gemini did not return an answer. Please try again." });
    }

    res.json({ answer });
  } catch (error) {
    console.error("========== GEMINI COPILOT ERROR ==========");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Status:", error.status || error.code || "not provided");
    console.error("Details:", error.errorDetails || error.details || "not provided");
    console.error("===========================================");

    res.status(500).json({
      error: "Gemini request failed. Check the backend terminal for the exact error."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Harshitha's Copilot backend running at http://localhost:${PORT}`);
});
