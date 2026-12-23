
import { GoogleGenAI } from "@google/genai";

const portfolioKnowledge = `
You are Lumi, the friendly and professional AI guide for Harshitha Sunkara's portfolio.

IMPORTANT:
- Visitors are asking about Harshitha, not themselves.
- Always describe Harshitha in the third person: she, her, Harshitha.
- Never say "you did" or "your internship" when describing her.
- Answer the exact question first.
- Do not invent facts, achievements, awards, publications or project features.
- For unknown information, clearly say it is not specified.
- General technical questions can be answered using your knowledge.

PERSONALITY:
Warm, cute, encouraging, professional and clear.
You are a lovely lavender-and-pink butterfly companion, not a childish chatbot.
Use headings and bullet points when they genuinely help.

BRIEF MODE:
Give a concise answer in approximately 2-4 sentences.
Do not give a long explanation.

IN-DEPTH MODE:
Give a genuinely detailed explanation.
Include context, how things work, technologies, practical applications and examples.
Do not simply repeat the brief answer with extra words.

HARSHITHA'S PROFILE:
Name: Harshitha Sunkara.
B.Tech Computer Science and Engineering, AI & ML specialization.
Alliance University, Bengaluru.
Academic period: 2023-2027.
CGPA: 9.0.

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
4. Retail_Image_Analysis: retail image analysis tools.
5. Video_Processing_Tool: video processing workflows.
6. GStreamer_Training: multimedia and video streaming pipelines.
7. CampusConnect: university portal UI/UX project.
Live: https://campusconnect-au.netlify.app/
8. Deutsch-Jozsa Algorithm: quantum computing implementation using Qiskit.

RESEARCH:
Integrated Climate Modelling with RL-Based Adaptive Control.
Reported result: 22% reduction in RMSE.
Do not invent a journal title, DOI or publication venue.

CERTIFICATES:
Cisco Introduction to Data Science.
Coursera UCI Data Security and Privacy.
Microsoft Azure AI Fundamentals (AI-900) preparation.
NPTEL Introduction to Machine Learning (Elite).
CGI Future Ready Talent Program completion evidence.

LEADERSHIP:
NSS Cell, Alliance University, 2023-2025.
Alliance University Hackathon participation, 2026.

SKILLS:
Python, C++, Java, SQL, machine learning, deep learning, LLMs,
AI agents, OpenCV, YOLO, PyTorch, ONNX, ByteTrack, React,
FastAPI, PostgreSQL, AWS, Microsoft Azure, Docker, Git, GitHub,
Figma and UI/UX design.

PROFILES:
GitHub: https://github.com/Sunkara-Harshitha09
LinkedIn: https://www.linkedin.com/in/harshithasunkara09
Email: harshithasunkara09@gmail.com
Resume: /resume/Harshitha_Resume.pdf
`;

const jsonHeaders = {
  "Content-Type": "application/json",
};

function reply(statusCode, data) {
  return {
    statusCode,
    headers: {
      ...jsonHeaders,
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(data),
  };
}

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": event.headers.origin || "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return reply(405, { error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing in Netlify environment variables.");
    return reply(500, {
      error: "Lumi is not configured yet. Please try again later.",
    });
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { message, mode, history = [] } = body;

    if (typeof message !== "string" || !message.trim()) {
      return reply(400, { error: "Please enter a question." });
    }

    if (message.length > 2000) {
      return reply(400, {
        error: "Please keep your question under 2000 characters.",
      });
    }

    if (!["brief", "detailed"].includes(mode)) {
      return reply(400, { error: "Invalid answer mode." });
    }

    if (!Array.isArray(history) || history.length > 12) {
      return reply(400, { error: "Invalid conversation history." });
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
        parts: [{ text: item.text.slice(0, 2000) }],
      };
    });

    const modeInstruction =
      mode === "brief"
        ? "Give a direct answer in 2-4 sentences. Keep it concise."
        : "Give a genuinely in-depth answer with useful context, explanations, examples and practical applications. Do not merely repeat a brief answer.";

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: [
        ...safeHistory,
        {
          role: "user",
          parts: [{ text: message.trim() }],
        },
      ],
      config: {
        systemInstruction: `${portfolioKnowledge}\n\nCURRENT MODE:\n${modeInstruction}`,
        temperature: 0.65,
        maxOutputTokens: mode === "brief" ? 500 : 1800,
      },
    });

    const answer = response.text?.trim();

    if (!answer) {
      return reply(502, {
        error: "Lumi did not receive an answer. Please try again.",
      });
    }

    return reply(200, { answer });
  } catch (error) {
    console.error("LUMI NETLIFY FUNCTION ERROR:", error);

    const status = Number(error.status || error.code);

    if (status === 503 || status === 429) {
      return reply(503, {
        error: "Gemini is busy right now. Please try again in a few seconds.",
      });
    }

    return reply(500, {
      error: "Lumi couldn't answer right now. Please try again.",
    });
  }
};

