import React, { useState, useEffect } from "react";

const TIME_SLOTS = [
  { label: "Morning 🌅", range: [6, 12],  color: "#FFD580", bg: "#7c4d00" },
  { label: "Afternoon ☀️", range: [12, 18], color: "#FFF176", bg: "#7c6d00" },
  { label: "Evening 🌇", range: [18, 21], color: "#FFB74D", bg: "#7c3d00" },
  { label: "Night 🌙",   range: [21, 6],  color: "#90CAF9", bg: "#003366" },
];

function getAutoSlot() {
  const h = new Date().getHours();
  if (h >= 6  && h < 12) return TIME_SLOTS[0];
  if (h >= 12 && h < 18) return TIME_SLOTS[1];
  if (h >= 18 && h < 21) return TIME_SLOTS[2];
  return TIME_SLOTS[3];
}

export default function SmartLight() {
  const [mode, setMode] = useState("auto");
  const [slot, setSlot] = useState(getAutoSlot());

  // Auto update every minute
  useEffect(() => {
    if (mode !== "auto") return;
    setSlot(getAutoSlot());
    const id = setInterval(() => setSlot(getAutoSlot()), 60_000);
    return () => clearInterval(id);
  }, [mode]);

  const off = mode === "off";
  const color = off ? "#222" : slot.color;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: off
          ? "#000"
          : `radial-gradient(ellipse 70% 50% at 50% 0%, ${color}44, #0a0a0a 70%)`,
        transition: "background 0.6s ease",
        fontFamily: "'DM Sans', sans-serif",
        padding: "20px",
        gap: "20px",
      }}
    >
      {/* Title */}
      <div style={{ textAlign: "center", color: "#fff" }}>
        <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 700 }}>
          Smart Hall Light
        </h2>
        <p style={{ margin: "4px 0 0", fontSize: "13px", opacity: 0.5, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Mode: {mode.toUpperCase()} {!off && `— ${slot.label}`}
        </p>
      </div>

      {/* Room Visualizer */}
      <div
        style={{
          width: "320px",
          height: "200px",
          borderRadius: "16px",
          background: "#1a1a1a",
          position: "relative",
          overflow: "hidden",
          boxShadow: off ? "none" : `0 0 80px ${color}55, 0 0 30px ${color}33`,
          transition: "box-shadow 0.6s ease",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Ceiling light strip */}
        <div style={{
          height: "8px",
          background: off ? "#222" : color,
          boxShadow: off ? "none" : `0 0 40px ${color}, 0 0 80px ${color}88`,
          transition: "all 0.6s ease",
        }} />
        {/* Lamp bulb */}
        <div style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "56px", height: "56px",
          borderRadius: "50%",
          background: off ? "#2a2a2a" : color,
          boxShadow: off ? "none" : `0 0 50px ${color}, 0 0 100px ${color}66`,
          transition: "all 0.6s ease",
        }} />
        {/* Floor */}
        <div style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0,
          height: "6px",
          background: off ? "#222" : `${color}44`,
          transition: "all 0.6s ease",
        }} />
      </div>

      {/* Mode Buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        {["auto", "manual", "off"].map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); if (m === "auto") setSlot(getAutoSlot()); }}
            style={{
              padding: "10px 20px",
              borderRadius: "30px",
              border: mode === m ? `2px solid ${color}` : "2px solid rgba(255,255,255,0.1)",
              background: mode === m ? `${color}22` : "rgba(255,255,255,0.04)",
              color: mode === m ? color : "rgba(255,255,255,0.6)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              textTransform: "capitalize",
              transition: "all 0.25s ease",
              letterSpacing: "0.03em",
            }}
          >
            {m === "auto" ? "⏱ Auto" : m === "manual" ? "🎛 Manual" : "⚫ Off"}
          </button>
        ))}
      </div>

      {/* Manual Presets */}
      {mode === "manual" && (
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            justifyContent: "center",
            animation: "fadeIn 0.3s ease",
          }}
        >
          {TIME_SLOTS.map(ts => (
            <button
              key={ts.label}
              onClick={() => setSlot(ts)}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                background: slot.color === ts.color ? ts.color : `${ts.color}22`,
                color: slot.color === ts.color ? "#000" : ts.color,
                border: `1px solid ${ts.color}55`,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {ts.label}
            </button>
          ))}
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}
