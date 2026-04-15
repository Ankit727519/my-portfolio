import React, { useState } from "react";

const COLORS = [
  { label: "Red",     value: "#ef4444", text: "#fff" },
  { label: "Green",   value: "#22c55e", text: "#fff" },
  { label: "Blue",    value: "#3b82f6", text: "#fff" },
  { label: "Yellow",  value: "#facc15", text: "#000" },
  { label: "Purple",  value: "#a855f7", text: "#fff" },
  { label: "White",   value: "#f8fafc", text: "#000" },
];

export default function BackgroundColor() {
  const [active, setActive] = useState(COLORS[5]);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: active.value,
        transition: "background 0.5s cubic-bezier(0.4,0,0.2,1)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <h2
        style={{
          color: active.text,
          fontSize: "28px",
          fontWeight: 700,
          marginBottom: "8px",
          transition: "color 0.4s",
        }}
      >
        Background Color
      </h2>
      <p style={{ color: active.text, opacity: 0.6, marginBottom: "32px", fontSize: "14px" }}>
        Active: {active.label}
      </p>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
        {COLORS.map(c => (
          <button
            key={c.label}
            onClick={() => setActive(c)}
            style={{
              padding: "10px 20px",
              background: c.value,
              color: c.text,
              border: active.value === c.value ? "3px solid rgba(0,0,0,0.3)" : "3px solid transparent",
              borderRadius: "30px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              transform: active.value === c.value ? "scale(1.1)" : "scale(1)",
              transition: "all 0.25s ease",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
}
