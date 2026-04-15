import React, { useState, useEffect } from "react";

export default function Alarm() {
  const [alarms, setAlarms] = useState([]);
  const [input, setInput]   = useState("");
  const [now, setNow]       = useState(new Date());
  const [fired, setFired]   = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      const n = new Date(); setNow(n);
      const t = `${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;
      setAlarms(prev => prev.map(a => {
        if (a.active && a.time === t && !a.fired) { setFired(a.time); return { ...a, fired: true }; }
        return a;
      }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const add = () => {
    if (!input) return;
    setAlarms(p => [...p, { id: Date.now(), time: input, active: true, fired: false }]);
    setInput("");
  };

  const toggle  = id => setAlarms(p => p.map(a => a.id === id ? { ...a, active: !a.active, fired: false } : a));
  const remove  = id => setAlarms(p => p.filter(a => a.id !== id));
  const dismiss = ()  => setFired(null);

  const pad = n => String(n).padStart(2,"0");
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"16px", padding:"8px 0" }}>
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🔔 Alarm</div>

      {/* Current time */}
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontSize:"34px", fontWeight:800, letterSpacing:"-0.02em" }}>{timeStr}</div>

      {/* Fired banner */}
      {fired && (
        <div style={{ padding:"12px 16px", borderRadius:"12px", background:"rgba(34,197,94,0.15)", border:"1px solid rgba(34,197,94,0.4)", display:"flex", justifyContent:"space-between", alignItems:"center", animation:"pulse 0.5s ease" }}>
          <span style={{ fontSize:"14px", fontWeight:700, color:"#4ade80" }}>🔔 Alarm at {fired}!</span>
          <button onClick={dismiss} style={{ background:"#22c55e", border:"none", color:"#fff", padding:"5px 12px", borderRadius:"8px", cursor:"pointer", fontWeight:700, fontSize:"12px" }}>Dismiss</button>
        </div>
      )}

      {/* Add */}
      <div style={{ display:"flex", gap:"8px" }}>
        <input type="time" value={input} onChange={e => setInput(e.target.value)}
          style={{ flex:1, padding:"9px 12px", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.15)", background:"rgba(255,255,255,0.07)", color:"inherit", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"15px", outline:"none" }}
        />
        <button onClick={add} style={{ padding:"9px 18px", borderRadius:"10px", border:"none", background:"#3b82f6", color:"#fff", fontWeight:700, fontSize:"13px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>+ Add</button>
      </div>

      {/* List */}
      {alarms.length === 0
        ? <div style={{ textAlign:"center", opacity:0.35, fontSize:"13px", padding:"10px 0" }}>No alarms set</div>
        : alarms.map(a => (
          <div key={a.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"10px 12px", borderRadius:"10px", background: a.active ? "rgba(59,130,246,0.1)" : "rgba(255,255,255,0.04)", border:`1px solid ${a.active ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.07)"}` }}>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"18px", flex:1 }}>{a.time}</span>
            {a.fired && <span style={{ fontSize:"11px", color:"#4ade80" }}>✓ Fired</span>}
            <button onClick={() => toggle(a.id)} style={{ padding:"4px 12px", borderRadius:"20px", border:"none", background: a.active ? "#22c55e" : "rgba(255,255,255,0.1)", color:a.active ? "#fff" : "inherit", fontWeight:700, fontSize:"11px", cursor:"pointer" }}>
              {a.active ? "ON" : "OFF"}
            </button>
            <button onClick={() => remove(a.id)} style={{ background:"none", border:"none", color:"#f87171", cursor:"pointer", fontSize:"18px", lineHeight:1 }}>×</button>
          </div>
        ))
      }
      <style>{`@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.02)}100%{transform:scale(1)}}`}</style>
    </div>
  );
}
