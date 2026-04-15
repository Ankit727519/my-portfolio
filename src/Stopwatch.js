import React, { useState, useRef } from "react";

export default function Stopwatch() {
  const [ms, setMs]       = useState(0);
  const [running, setRun] = useState(false);
  const [laps, setLaps]   = useState([]);
  const ref = useRef(null);

  const start = () => { if (running) return; setRun(true); const s = Date.now() - ms; ref.current = setInterval(() => setMs(Date.now()-s), 30); };
  const pause = () => { clearInterval(ref.current); setRun(false); };
  const reset = () => { clearInterval(ref.current); setRun(false); setMs(0); setLaps([]); };
  const lap   = () => { if (running) setLaps(p => [ms, ...p].slice(0,5)); };

  const fmt = (v) => {
    const t = Math.floor(v);
    const min = Math.floor(t/60000), sec = Math.floor((t%60000)/1000), cs = Math.floor((t%1000)/10);
    return `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}.${String(cs).padStart(2,"0")}`;
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>⏱ Stopwatch</div>

      {/* Display */}
      <div style={{
        fontFamily:"'Syne',sans-serif", fontSize:"48px", fontWeight:800,
        letterSpacing:"-0.02em", lineHeight:1,
        background:"linear-gradient(135deg,#60a5fa,#a78bfa)",
        WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
      }}>{fmt(ms)}</div>

      {/* Buttons */}
      <div style={{ display:"flex", gap:"10px" }}>
        {[
          { label: running ? "⏸ Pause" : "▶ Start", fn: running ? pause : start, bg: running ? "#f59e0b" : "#22c55e" },
          { label: "↩ Lap",   fn: lap,   bg: "#3b82f6" },
          { label: "↺ Reset", fn: reset, bg: "#ef4444" },
        ].map(b => (
          <button key={b.label} onClick={b.fn} style={{
            padding:"9px 16px", borderRadius:"10px", border:"none",
            background:b.bg, color:"#fff", fontFamily:"'DM Sans',sans-serif",
            fontWeight:700, fontSize:"13px", cursor:"pointer",
            transition:"all 0.2s", opacity: b.label.includes("Lap") && !running ? 0.4 : 1,
          }}>{b.label}</button>
        ))}
      </div>

      {/* Laps */}
      {laps.length > 0 && (
        <div style={{ width:"100%", display:"flex", flexDirection:"column", gap:"6px" }}>
          <div style={{ fontSize:"11px", opacity:0.4, textTransform:"uppercase", letterSpacing:"0.08em" }}>Laps</div>
          {laps.map((l,i) => (
            <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"6px 10px", borderRadius:"8px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.07)", fontSize:"13px" }}>
              <span style={{ opacity:0.5 }}>Lap {laps.length - i}</span>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700 }}>{fmt(l)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
