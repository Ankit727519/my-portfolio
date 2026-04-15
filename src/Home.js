import React from "react";

const FEATURES = [
  { icon: "🗂", label: "Portfolio",  id: "portfolio" },
  { icon: "🕐", label: "Clock",      id: "clock" },
  { icon: "⏱", label: "Stopwatch",  id: "stopwatch" },
  { icon: "⏳", label: "Timer",      id: "timer" },
  { icon: "🔔", label: "Alarm",      id: "alarm" },
  { icon: "🔢", label: "Counter",    id: "counter" },
  { icon: "🔄", label: "Palindrome", id: "palindrome" },
  { icon: "🔐", label: "Login",      id: "login" },
  { icon: "💡", label: "Light",      id: "light" },
  { icon: "🎛", label: "Toggle",     id: "toggle" },
  { icon: "🌤", label: "Weather",    id: "weather" },
  { icon: "✅", label: "To-Do",      id: "todo" },
];

export default function Home({ onNavigate }) {
  return (
    <>
      <style>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes popIn  { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }

        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 18px;
          width: 100%;
        }

        .feat-item {
          padding: 14px 8px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: all 0.22s cubic-bezier(0.4,0,0.2,1);
          animation: popIn 0.4s ease both;
          user-select: none;
        }

        .feat-item:hover {
          background: rgba(59,130,246,0.18);
          border-color: rgba(59,130,246,0.4);
          transform: translateY(-4px) scale(1.04);
          box-shadow: 0 8px 24px rgba(59,130,246,0.2);
        }

        .feat-item:active {
          transform: scale(0.96);
        }

        .feat-item .feat-emoji {
          font-size: 26px;
          line-height: 1;
        }

        .feat-item .feat-label {
          font-size: 11px;
          font-weight: 600;
          opacity: 0.75;
          letter-spacing: 0.02em;
          text-align: center;
        }

        .feat-item:hover .feat-label {
          opacity: 1;
          color: #93c5fd;
        }
      `}</style>

      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: "12px", animation: "fadeUp 0.5s ease",
      }}>
        <div style={{ fontSize: "44px" }}>🚀</div>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          padding: "5px 14px", borderRadius: "30px", fontSize: "11px", fontWeight: 700,
          background: "rgba(59,130,246,0.15)", color: "#60a5fa",
          border: "1px solid rgba(59,130,246,0.25)",
          letterSpacing: "0.06em", textTransform: "uppercase",
        }}>⚡ React Learning Dashboard</div>

        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontSize: "20px",
          fontWeight: 800, letterSpacing: "-0.02em", margin: 0,
        }}>Welcome, Ankit! 👋</h2>

        <div style={{
          width: "36px", height: "3px", borderRadius: "2px",
          background: "linear-gradient(90deg, #3b82f6, #6366f1)",
        }} />

        <p style={{
          fontSize: "12px", opacity: 0.55, lineHeight: 1.7,
          maxWidth: "280px", textAlign: "center", margin: 0,
        }}>
          Tap any card below to open that section instantly.
        </p>

        {/* Clickable feature grid */}
        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <div
              key={f.id}
              className="feat-item"
              style={{ animationDelay: `${i * 40}ms` }}
              onClick={() => onNavigate && onNavigate(f.id)}
              title={`Go to ${f.label}`}
            >
              <span className="feat-emoji">{f.icon}</span>
              <span className="feat-label">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
