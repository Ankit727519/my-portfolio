import React, { useState } from "react";

export default function Toggle() {
  const [dark, setDark] = useState(false);
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"20px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🎛 Toggle Theme</div>

      {/* Room box */}
      <div style={{ width:"100%", borderRadius:"14px", padding:"28px 20px",
        background: dark ? "radial-gradient(circle at 50% 30%, #fef08a33, #0f0f0f)" : "#f8fafc",
        border:`1px solid ${dark ? "rgba(254,240,138,0.2)" : "rgba(0,0,0,0.08)"}`,
        transition:"all 0.5s ease", display:"flex", flexDirection:"column", alignItems:"center", gap:"14px" }}>
        <div style={{ width:"72px", height:"72px", borderRadius:"50%",
          background: dark ? "radial-gradient(circle,#fef08a,#facc15)" : "#e2e8f0",
          boxShadow: dark ? "0 0 60px #facc1599,0 0 120px #fef08a44" : "none",
          transition:"all 0.5s ease", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"32px" }}>
          {dark ? "💡" : "🔦"}
        </div>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"16px", color: dark ? "#fef08a" : "#64748b", transition:"color 0.4s" }}>
          {dark ? "Light is ON" : "Light is OFF"}
        </div>
        <div style={{ fontSize:"12px", opacity:0.45 }}>{dark ? "Room is bright ☀️" : "Room is dark 🌑"}</div>
      </div>

      {/* Switch */}
      <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
        <span style={{ fontSize:"13px", opacity:0.5 }}>OFF</span>
        <div onClick={() => setDark(d => !d)} style={{ position:"relative", width:"60px", height:"32px", borderRadius:"16px",
          background: dark ? "#facc15" : "#334155",
          cursor:"pointer", transition:"background 0.4s ease", flexShrink:0 }}>
          <div style={{ position:"absolute", top:"4px", left: dark ? "32px" : "4px", width:"24px", height:"24px",
            borderRadius:"50%", background:"#fff", boxShadow:"0 2px 6px rgba(0,0,0,0.3)",
            transition:"left 0.35s cubic-bezier(0.4,0,0.2,1)" }} />
        </div>
        <span style={{ fontSize:"13px", opacity:0.5 }}>ON</span>
      </div>
    </div>
  );
}
