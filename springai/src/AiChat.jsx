import { useState, useRef, useEffect } from "react";

const API_URL = "http://localhost:8080/ai/chat";

const CHIPS = [
  { icon: "🧠", label: "Quantum computing", prompt: "Explain quantum computing simply" },
  { icon: "🌸", label: "Java haiku", prompt: "Write a haiku about Java Spring" },
  { icon: "🤖", label: "Learn AI", prompt: "What is the best way to learn AI?" },
  { icon: "⚡", label: "Fun fact", prompt: "Give me a fun fact" },
];

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 5, padding: "4px 2px", alignItems: "center" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 7, height: 7, borderRadius: "50%",
            background: "#7c6aff",
            animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Avatar({ role }) {
  return (
    <div style={{
      width: 34, height: 34, borderRadius: 10, flexShrink: 0, marginTop: 2,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 15,
      background: role === "user"
        ? "linear-gradient(135deg, #7c6aff, #ff6a9e)"
        : "#16161f",
      border: role === "ai" ? "1px solid rgba(255,255,255,0.06)" : "none",
      boxShadow: role === "user" ? "0 0 15px rgba(124,106,255,0.3)" : "none",
    }}>
      {role === "user" ? "👤" : "✦"}
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex", gap: 10, flexDirection: isUser ? "row-reverse" : "row",
      animation: "msgIn 0.35s cubic-bezier(0.16,1,0.3,1) both",
    }}>
      <Avatar role={msg.role} />
      <div style={{ maxWidth: "75%" }}>
        <div style={{
          padding: "12px 16px",
          borderRadius: 16,
          borderBottomRightRadius: isUser ? 4 : 16,
          borderBottomLeftRadius: isUser ? 16 : 4,
          fontSize: 13.5,
          lineHeight: 1.7,
          wordBreak: "break-word",
          whiteSpace: "pre-wrap",
          fontFamily: "'DM Mono', monospace",
          background: isUser
            ? "linear-gradient(135deg, #7c6aff, #a855f7)"
            : "#16161f",
          color: isUser ? "#fff" : "#e8e8f0",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.06)",
          boxShadow: isUser ? "0 4px 20px rgba(124,106,255,0.2)" : "none",
        }}>
          {msg.typing ? <TypingDots /> : msg.text}
        </div>
        <div style={{
          fontSize: 10, color: "#5a5a72", marginTop: 4,
          textAlign: isUser ? "right" : "left",
          fontFamily: "'DM Mono', monospace",
        }}>
          {msg.time}
        </div>
      </div>
    </div>
  );
}

function Welcome({ onChip }) {
  return (
    <div style={{
      flex: 1, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", gap: 16, padding: 40,
      animation: "fadeIn 0.8s ease both",
    }}>
      <div style={{ fontSize: 52, filter: "drop-shadow(0 0 20px rgba(124,106,255,0.5))" }}>✦</div>
      <div>
        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26,
          background: "linear-gradient(135deg, #e8e8f0, #7c6aff)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: 10,
        }}>Ask me anything</h2>
        <p style={{ fontSize: 13, color: "#5a5a72", maxWidth: 300, lineHeight: 1.7, fontFamily: "'DM Mono', monospace" }}>
          Powered by your Spring AI backend. Fast, smart, and ready to help.
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8 }}>
        {CHIPS.map((c) => (
          <button key={c.label} onClick={() => onChip(c.prompt)} style={{
            fontSize: 12, padding: "7px 14px", borderRadius: 30,
            border: "1px solid rgba(255,255,255,0.06)",
            background: "#16161f", color: "#5a5a72",
            cursor: "pointer", fontFamily: "'DM Mono', monospace",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "#7c6aff";
              e.currentTarget.style.color = "#7c6aff";
              e.currentTarget.style.background = "rgba(124,106,255,0.08)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
              e.currentTarget.style.color = "#5a5a72";
              e.currentTarget.style.background = "#16161f";
            }}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Toast({ message }) {
  return (
    <div style={{
      position: "fixed", bottom: 20, left: "50%",
      transform: `translateX(-50%) translateY(${message ? 0 : 80}px)`,
      background: "#2a1520", border: "1px solid rgba(255,80,80,0.3)",
      color: "#ff6b6b", padding: "10px 18px", borderRadius: 10,
      fontSize: 12, zIndex: 100, transition: "transform 0.3s",
      fontFamily: "'DM Mono', monospace",
      pointerEvents: "none",
    }}>
      {message}
    </div>
  );
}

export default function SpringAIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }

  function handleChip(prompt) {
    setInput(prompt);
    textareaRef.current?.focus();
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !loading) sendMessage();
    }
  }

  async function sendMessage() {
    const question = input.trim();
    if (!question || loading) return;

    const userMsg = { id: Date.now(), role: "user", text: question, time: getTime() };
    const typingId = Date.now() + 1;

    setMessages(prev => [...prev, userMsg, { id: typingId, role: "ai", typing: true, time: "" }]);
    setInput("");
    setLoading(true);
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMessages(prev => prev
        .filter(m => m.id !== typingId)
        .concat({ id: Date.now(), role: "ai", text: data.answer || "No response.", time: getTime() })
      );
    } catch (err) {
      setMessages(prev => prev.filter(m => m.id !== typingId));
      setToast(`⚠ Could not reach backend: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  const canSend = input.trim() && !loading;

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; }
        body {
          background: #0a0a0f;
          display: flex; align-items: center; justify-content: center;
          min-height: 100vh; overflow: hidden;
        }
        body::before {
          content: '';
          position: fixed; inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 20% 20%, rgba(124,106,255,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255,106,158,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 60% 10%, rgba(106,255,219,0.04) 0%, transparent 50%);
          pointer-events: none; z-index: 0;
        }
        body::after {
          content: '';
          position: fixed; inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none; z-index: 0;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes msgIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
        textarea { outline: none; }
        textarea::placeholder { color: #5a5a72; }
        textarea::-webkit-scrollbar { display: none; }
        .messages-scroll::-webkit-scrollbar { width: 4px; }
        .messages-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.06); border-radius: 2px; }
        button { outline: none; }
      `}</style>

      {/* App Shell */}
      <div style={{
        position: "relative", zIndex: 1,
        width: "100%", maxWidth: 720, height: "100vh", maxHeight: 820,
        display: "flex", flexDirection: "column",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 20,
        background: "rgba(10,10,15,0.85)",
        backdropFilter: "blur(20px)",
        overflow: "hidden",
        boxShadow: "0 0 0 1px rgba(124,106,255,0.1), 0 40px 80px rgba(0,0,0,0.6)",
        animation: "slideUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
      }}>

        {/* Header */}
        <div style={{
          padding: "18px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", alignItems: "center", gap: 14,
          background: "rgba(22,22,31,0.6)", flexShrink: 0,
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10, flexShrink: 0,
            background: "linear-gradient(135deg, #7c6aff, #ff6a9e)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 20px rgba(124,106,255,0.4)",
          }}>✦</div>

          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16, color: "#e8e8f0", letterSpacing: -0.3 }}>
              Spring AI Assistant
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#6affdb", boxShadow: "0 0 8px #6affdb",
                animation: "pulse 2s ease-in-out infinite",
              }} />
              <span style={{ fontSize: 11, color: "#5a5a72", fontFamily: "'DM Mono', monospace" }}>
                Connected · Ready
              </span>
            </div>
          </div>

          <div style={{
            fontSize: 10, fontFamily: "'Syne', sans-serif", fontWeight: 600,
            padding: "3px 10px", borderRadius: 20,
            border: "1px solid rgba(124,106,255,0.3)", color: "#7c6aff",
            letterSpacing: 0.5,
          }}>GPT-4o</div>
        </div>

        {/* Messages */}
        <div className="messages-scroll" style={{
          flex: 1, overflowY: "auto", padding: 24,
          display: "flex", flexDirection: "column", gap: 20,
          scrollBehavior: "smooth",
        }}>
          {messages.length === 0
            ? <Welcome onChip={handleChip} />
            : messages.map(msg => <Message key={msg.id} msg={msg} />)
          }
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "14px 20px 18px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(22,22,31,0.6)", flexShrink: 0,
        }}>
          <div style={{
            display: "flex", gap: 10, alignItems: "flex-end",
            background: "#16161f",
            border: `1px solid ${canSend ? "rgba(124,106,255,0.4)" : "rgba(255,255,255,0.06)"}`,
            borderRadius: 14, padding: "10px 12px 10px 16px",
            transition: "border-color 0.2s, box-shadow 0.2s",
            boxShadow: canSend ? "0 0 0 3px rgba(124,106,255,0.08)" : "none",
          }}>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => { setInput(e.target.value); autoResize(); }}
              onKeyDown={handleKey}
              placeholder="Send a message..."
              rows={1}
              style={{
                flex: 1, background: "none", border: "none",
                color: "#e8e8f0", fontFamily: "'DM Mono', monospace",
                fontSize: 13.5, lineHeight: 1.6, resize: "none",
                maxHeight: 140, minHeight: 22,
              }}
            />
            <button
              onClick={sendMessage}
              disabled={!canSend}
              style={{
                width: 36, height: 36, borderRadius: 10, border: "none",
                background: canSend
                  ? "linear-gradient(135deg, #7c6aff, #ff6a9e)"
                  : "rgba(124,106,255,0.25)",
                color: "#fff", cursor: canSend ? "pointer" : "not-allowed",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0, transition: "all 0.2s",
                boxShadow: canSend ? "0 4px 15px rgba(124,106,255,0.35)" : "none",
              }}
            >
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <div style={{
            textAlign: "center", fontSize: 10, color: "#5a5a72",
            marginTop: 8, fontFamily: "'DM Mono', monospace", letterSpacing: 0.3,
          }}>
            ⏎ Enter to send &nbsp;·&nbsp; Shift+⏎ for new line
          </div>
        </div>
      </div>

      <Toast message={toast} />
    </>
  );
}
