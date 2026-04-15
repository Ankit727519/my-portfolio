import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep]   = useState(1);
  const [history, setHis] = useState([]);

  const change = (delta) => {
    const next = count + delta;
    setCount(next);
    setHis(p => [`${delta > 0 ? "+" : ""}${delta} → ${next}`, ...p].slice(0,5));
  };
  const reset = () => { setCount(0); setHis([]); };

  const color = count > 0 ? "#4ade80" : count < 0 ? "#f87171" : "#94a3b8";
  const bg    = count > 0 ? "rgba(74,222,128,0.1)" : count < 0 ? "rgba(248,113,113,0.1)" : "rgba(255,255,255,0.05)";

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"18px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🔢 Counter</div>

      {/* Big count */}
      <div style={{ padding:"24px 40px", borderRadius:"16px", background:bg, border:`1px solid ${color}44`, transition:"all 0.3s ease", textAlign:"center" }}>
        <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"64px", fontWeight:800, color, lineHeight:1, transition:"color 0.3s" }}>
          {count}
        </div>
      </div>

      {/* Step */}
      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
        <span style={{ fontSize:"12px", opacity:0.5 }}>Step:</span>
        {[1,5,10,100].map(n => (
          <button key={n} onClick={() => setStep(n)} style={{ padding:"5px 12px", borderRadius:"8px", border:"none", background: step===n ? "#3b82f6" : "rgba(255,255,255,0.08)", color: step===n ? "#fff" : "inherit", fontWeight:700, fontSize:"12px", cursor:"pointer", transition:"all 0.2s" }}>{n}</button>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display:"flex", gap:"12px" }}>
        <button onClick={() => change(-step)} style={{ width:"52px", height:"52px", borderRadius:"14px", border:"none", background:"rgba(248,113,113,0.15)", color:"#f87171", fontSize:"26px", fontWeight:700, cursor:"pointer", transition:"all 0.2s", lineHeight:1 }}>−</button>
        <button onClick={reset} style={{ padding:"0 20px", height:"52px", borderRadius:"14px", border:"1px solid rgba(255,255,255,0.1)", background:"transparent", color:"inherit", fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:"13px", cursor:"pointer" }}>Reset</button>
        <button onClick={() => change(+step)} style={{ width:"52px", height:"52px", borderRadius:"14px", border:"none", background:"rgba(74,222,128,0.15)", color:"#4ade80", fontSize:"26px", fontWeight:700, cursor:"pointer", transition:"all 0.2s", lineHeight:1 }}>+</button>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:"4px" }}>
          <div style={{ fontSize:"10px", opacity:0.35, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"2px" }}>Recent</div>
          {history.map((h,i) => (
            <div key={i} style={{ fontSize:"12px", padding:"4px 10px", borderRadius:"6px", background:"rgba(255,255,255,0.04)", opacity: 1 - i*0.18 }}>{h}</div>
          ))}
        </div>
      )}
    </div>
  );
}
