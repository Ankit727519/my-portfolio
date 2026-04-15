import React, { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(id); }, []);

  const h = time.getHours(), m = time.getMinutes(), s = time.getSeconds();
  const pad = n => String(n).padStart(2,"0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;

  // Clock hands
  const hDeg = (h % 12) * 30 + m * 0.5;
  const mDeg = m * 6 + s * 0.1;
  const sDeg = s * 6;

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateStr = `${days[time.getDay()]}, ${months[time.getMonth()]} ${time.getDate()}`;

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"18px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🕐 Clock</div>

      {/* Analog */}
      <div style={{ position:"relative", width:"160px", height:"160px" }}>
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="75" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
          {[...Array(12)].map((_,i) => {
            const a = (i*30 - 90) * Math.PI/180;
            const r1=62, r2=i%3===0?55:59;
            return <line key={i} x1={80+r2*Math.cos(a)} y1={80+r2*Math.sin(a)} x2={80+r1*Math.cos(a)} y2={80+r1*Math.sin(a)} stroke={i%3===0?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.2)"} strokeWidth={i%3===0?2:1}/>;
          })}
          {/* Hour hand */}
          <line x1="80" y1="80" x2={80+38*Math.cos((hDeg-90)*Math.PI/180)} y2={80+38*Math.sin((hDeg-90)*Math.PI/180)} stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round"/>
          {/* Min hand */}
          <line x1="80" y1="80" x2={80+52*Math.cos((mDeg-90)*Math.PI/180)} y2={80+52*Math.sin((mDeg-90)*Math.PI/180)} stroke="#60a5fa" strokeWidth="3" strokeLinecap="round"/>
          {/* Sec hand */}
          <line x1="80" y1="80" x2={80+56*Math.cos((sDeg-90)*Math.PI/180)} y2={80+56*Math.sin((sDeg-90)*Math.PI/180)} stroke="#f87171" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="80" cy="80" r="4" fill="#fff"/>
        </svg>
      </div>

      {/* Digital */}
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"36px", fontWeight:800, letterSpacing:"-0.02em", lineHeight:1 }}>
        {pad(h12)}:{pad(m)}:{pad(s)} <span style={{ fontSize:"16px", opacity:0.5 }}>{ampm}</span>
      </div>

      <div style={{ fontSize:"13px", opacity:0.5 }}>{dateStr}</div>
    </div>
  );
}
