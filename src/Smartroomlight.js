import React, { useState } from "react";

const COLORS = [
  { name:"Warm White", hex:"#fef3c7", icon:"🌕" },
  { name:"Cool White",  hex:"#e0f2fe", icon:"💎" },
  { name:"Sunset",      hex:"#fed7aa", icon:"🌇" },
  { name:"Night Blue",  hex:"#bfdbfe", icon:"🌙" },
  { name:"Party Red",   hex:"#fecaca", icon:"🎉" },
  { name:"Nature",      hex:"#bbf7d0", icon:"🌿" },
];

export default function Light() {
  const [on, setOn]           = useState(false);
  const [color, setColor]     = useState(COLORS[0]);
  const [brightness, setBri]  = useState(100);

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>💡 Smart Room Light</div>

      {/* Room */}
      <div style={{ width:"100%", borderRadius:"14px", padding:"20px",
        background: on ? `radial-gradient(circle at 50% 30%, ${color.hex}55, #111 70%)` : "#0f0f0f",
        border:`1px solid ${on ? color.hex+"44" : "rgba(255,255,255,0.06)"}`,
        transition:"all 0.6s ease", display:"flex", flexDirection:"column", alignItems:"center", gap:"10px" }}>
        <div style={{ width:"64px", height:"64px", borderRadius:"50%",
          background: on ? color.hex : "#1e1e1e",
          opacity: on ? brightness/100 : 1,
          boxShadow: on ? `0 0 60px ${color.hex}88,0 0 120px ${color.hex}44` : "none",
          transition:"all 0.5s ease", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"26px" }}>
          {on ? color.icon : "💤"}
        </div>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"13px", color: on ? color.hex : "#64748b", transition:"color 0.4s" }}>
          {on ? `${color.name} · ${brightness}%` : "Light OFF"}
        </div>
      </div>

      {/* Power */}
      <button onClick={() => setOn(v=>!v)} style={{ padding:"9px 28px", borderRadius:"30px", border:"none", cursor:"pointer",
        background: on ? "#ef4444" : "#22c55e", color:"#fff",
        fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"14px",
        boxShadow: on ? "0 0 16px #ef444466" : "0 0 16px #22c55e66", transition:"all 0.3s" }}>
        {on ? "⚫ Turn OFF" : "💡 Turn ON"}
      </button>

      {on && <>
        {/* Color */}
        <div style={{ width:"100%" }}>
          <div style={{ fontSize:"10px", opacity:0.4, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"8px", textAlign:"center" }}>Color</div>
          <div style={{ display:"flex", gap:"8px", justifyContent:"center" }}>
            {COLORS.map(c => (
              <button key={c.name} onClick={() => setColor(c)} title={c.name} style={{ width:"36px", height:"36px", borderRadius:"50%",
                background:c.hex, border:`3px solid ${color.hex===c.hex?"white":"transparent"}`,
                cursor:"pointer", fontSize:"14px",
                transform:color.hex===c.hex?"scale(1.15)":"scale(1)", transition:"all 0.2s" }}>{c.icon}</button>
            ))}
          </div>
        </div>
        {/* Brightness */}
        <div style={{ width:"100%" }}>
          <div style={{ fontSize:"10px", opacity:0.4, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"8px", textAlign:"center" }}>Brightness</div>
          <div style={{ display:"flex", gap:"6px", justifyContent:"center" }}>
            {[25,50,75,100].map(b => (
              <button key={b} onClick={() => setBri(b)} style={{ padding:"6px 12px", borderRadius:"8px", border:"none", cursor:"pointer",
                background:brightness===b?color.hex:"rgba(255,255,255,0.08)",
                color:brightness===b?"#000":"#fff",
                fontWeight:700, fontSize:"12px", transition:"all 0.2s", fontFamily:"'DM Sans',sans-serif" }}>{b}%</button>
            ))}
          </div>
        </div>
      </>}
    </div>
  );
}
