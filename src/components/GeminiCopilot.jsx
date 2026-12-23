const CHAT_ENDPOINT = "/.netlify/functions/chat";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  BookOpen,
  Eye,
  Download,
  Bot,
  LoaderCircle,
  Heart,
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_COPILOT_API_URL || "http://localhost:3001";

const suggestions = [
  "Who is Harshitha?",
  "What did Harshitha do at Proglint?",
  "What projects has Harshitha developed?",
  "What are Harshitha's technical skills?",
  "Tell me about Harshitha's research.",
  "What certifications has Harshitha earned?"
];

export default function GeminiCopilot() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openCopilot = () => setOpen(true);
    window.addEventListener("portfolio:open-copilot", openCopilot);

    return () => {
      window.removeEventListener("portfolio:open-copilot", openCopilot);
    };
  }, []);
  const [mode, setMode] = useState("brief");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hiii! I am Lumi, Harshitha's little AI guide. Ask me about her education, skills, projects, internships, research and achievements. I can help you explore her journey!" }
  ]);

  async function sendQuestion(value) {
    const text = value.trim();

    if (!text || loading) return;

    setQuestion("");
    setError("");

    const previousMessages = messages;
    const updatedMessages = [
      ...previousMessages,
      { role: "user", text }
    ];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const history = previousMessages
        .filter((item) => item.role === "user" || item.role === "assistant")
        .slice(-10)
        .map((item) => ({
          role: item.role === "assistant" ? "model" : "user",
          text: item.text
        }));

      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: text,
          mode,
          history
        })
      });

      const rawResponse = await response.text();

let data;
try {
  data = JSON.parse(rawResponse);
} catch {
  throw new Error(`Backend error (${response.status}): ${rawResponse.slice(0, 250)}`);
}

if (!response.ok) {
  throw new Error(data.error || data.message || "Gemini request failed");
}

      if (!response.ok) {
        throw new Error(data.error || "Unable to get an answer.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", text: data.answer }
      ]);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "I can't reach Gemini right now. Please check that the backend server is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="gemini-copilot">
      <AnimatePresence>
        {open && (
          <motion.section
            className="gemini-copilot-panel"
            initial={{ opacity: 0, y: 25, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            aria-label="Harshitha's Gemini Copilot"
          >
            <header className="gemini-copilot-header">
              <div className="gemini-copilot-avatar">
                <Sparkles size={22} />
                <span><span className="lumi-logo-mark"><Heart size={25} fill="currentColor" strokeWidth={1.8} /></span></span>
              </div>

              <div className="gemini-copilot-title">
                <h3>Lumi - Harshitha's AI Guide</h3>
                <p><span /> Gemini is ready to help</p>
              </div>

              <button
                type="button"
                className="gemini-close"
                onClick={() => setOpen(false)}
                aria-label="Close Copilot"
              >
                <X size={20} />
              </button>
            </header>

            <div className="gemini-copilot-welcome">
              <span><span className="lumi-logo-mark"><Heart size={25} fill="currentColor" strokeWidth={1.8} /></span></span>
              <div>
                <strong>Hey there, welcome!</strong>
                <p>What would you like to explore today?</p>
              </div>
            </div>

            <div className="gemini-mode-switch">
              <button
                type="button"
                className={mode === "brief" ? "active" : ""}
                onClick={() => setMode("brief")}
              >
                <Sparkles size={15} />
                Brief
              </button>

              <button
                type="button"
                className={mode === "detailed" ? "active" : ""}
                onClick={() => setMode("detailed")}
              >
                <BookOpen size={15} />
                In-depth
              </button>
            </div>

            <div className="gemini-chat-messages" aria-live="polite">
              {messages.map((item, index) => (
                <motion.div
                  key={`${item.role}-${index}`}
                  className={`gemini-message ${item.role}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {item.role === "assistant" && (
                    <span className="gemini-message-icon">
                      <Bot size={15} />
                    </span>
                  )}
                  <div className="gemini-message-text">{item.text}</div>
                </motion.div>
              ))}

              {loading && (
                <div className="gemini-typing">
                  <LoaderCircle size={17} className="gemini-spinner" />
                  Lumi is thinking...
                </div>
              )}
            </div>

            {error && (
              <div className="gemini-error" role="alert">
                {error}
              </div>
            )}

            <div className="gemini-suggestions">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={loading}
                  onClick={() => sendQuestion(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <form
              className="gemini-chat-form"
              onSubmit={(event) => {
                event.preventDefault();
                sendQuestion(question);
              }}
            >
              <input
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask Lumi about Harshitha..."
                aria-label="Ask Copilot a question"
                maxLength={2000}
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>

            <p className="gemini-copilot-footer"><span className="lumi-logo-mark"><Heart size={25} fill="currentColor" strokeWidth={1.8} /></span></p>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="gemini-copilot-launcher"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ y: -4, scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? "Close Copilot" : "Open Copilot"}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
        {!open && <span><span className="lumi-logo-mark"><Heart size={25} fill="currentColor" strokeWidth={1.8} /></span></span>}
      </motion.button>
    </div>
  );
}


