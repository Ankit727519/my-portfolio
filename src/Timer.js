import React, { useState, useRef, useEffect } from "react";

export default function Timer() {
  const [h, setH] = useState(0);
  const [m, setM] = useState(5);
  const [s, setS] = useState(0);
  const [left, setLeft]     = useState(null);
  const [running, setRun]   = useState(false);
  const [done, setDone]     = useState(false);
  const ref = useRef(null);

  const total = h*3600 + m*60 + s;

  useEffect(() => {
    if (running && left > 0) {
      ref.current = setInterval(() => setLeft(p => { if (p <= 1) { clearInterval(ref.current); setRun(false); setDone(true); return 0; } return p-1; }), 1000);
    }
    return () => clearInterval(ref.current);
  }, [running]);

  const start = () => {
    if (total === 0) return;
    setDone(false);
    if (left === null) setLeft(total);
    setRun(true);
  };
  const pause = () => { clearInterval(ref.current); setRun(false); };
  const reset = () => { clearInterval(ref.current); setRun(false); setLeft(null); setDone(false); };

  const display = left !== null ? left : total;
  const dh = Math.floor(display/3600), dm = Math.floor((display%3600)/60), ds = display%60;
  const pad = n => String(n).padStart(2,"0");

  const pct = left !== null && total > 0 ? (left/total)*100 : 100;
  const circumference = 2 * Math.PI * 60;

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"16px", padding:"8px 0" }}>
      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>⏳ Timer</div>

      {/* Ring */}
      <div style={{ position:"relative", width:"150px", height:"150px" }}>
        <svg width="150" height="150" style={{ transform:"rotate(-90deg)" }}>
          <circle cx="75" cy="75" r="60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
          <circle cx="75" cy="75" r="60" fill="none" stroke={done ? "#22c55e" : "#3b82f6"} strokeWidth="8"
            strokeDasharray={circumference} strokeDashoffset={circumference * (1 - pct/100)}
            strokeLinecap="round" style={{ transition:"stroke-dashoffset 0.9s ease" }}/>
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
          {done
            ? <div style={{ fontSize:"32px" }}>✅</div>
            : <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"26px", letterSpacing:"-0.02em" }}>{pad(dh)}:{pad(dm)}:{pad(ds)}</div>
          }
          {done && <div style={{ fontSize:"12px", color:"#22c55e", fontWeight:700 }}>Done!</div>}
        </div>
      </div>

      {/* Set inputs (only when not running) */}
      {!running && left === null && (
        <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
          {[["H", h, setH, 23], ["M", m, setM, 59], ["S", s, setS, 59]].map(([lbl, val, fn, max]) => (
            <div key={lbl} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"4px" }}>
              <span style={{ fontSize:"10px", opacity:0.4, textTransform:"uppercase" }}>{lbl}</span>
              <input type="number" min="0" max={max} value={val}
                onChange={e => fn(Math.min(max, Math.max(0, +e.target.value)))}
                style={{ width:"52px", padding:"6px", borderRadius:"8px", border:"1px solid rgba(255,255,255,0.15)", background:"rgba(255,255,255,0.07)", color:"inherit", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"16px", textAlign:"center", outline:"none" }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Controls */}
      <div style={{ display:"flex", gap:"10px" }}>
        <button onClick={running ? pause : start} style={{ padding:"9px 22px", borderRadius:"10px", border:"none", background: running ? "#f59e0b" : "#22c55e", color:"#fff", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"13px", cursor:"pointer" }}>
          {running ? "⏸ Pause" : "▶ Start"}
        </button>
        <button onClick={reset} style={{ padding:"9px 18px", borderRadius:"10px", border:"none", background:"rgba(255,255,255,0.08)", color:"inherit", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"13px", cursor:"pointer" }}>
          ↺ Reset
        </button>
      </div>
    </div>
  );
}
