import React, { useState } from "react";

const isPalin = s => { const c = s.toLowerCase().replace(/[^a-z0-9]/g,""); return c === c.split("").reverse().join(""); };

const EXAMPLES = ["racecar","hello","madam","level","React","noon","kayak","world"];

export default function Palindrome() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const check = (v = text) => {
    if (!v.trim()) return;
    setResult({ word: v, is: isPalin(v.trim()) });
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"16px", padding:"8px 0" }}>
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>🔄 Palindrome Checker</div>

      {/* Input */}
      <div style={{ display:"flex", gap:"8px" }}>
        <input
          value={text} onChange={e => { setText(e.target.value); setResult(null); }}
          onKeyDown={e => e.key === "Enter" && check()}
          placeholder='Try "racecar" or any word…'
          style={{ flex:1, padding:"10px 14px", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.15)", background:"rgba(255,255,255,0.07)", color:"inherit", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none" }}
        />
        <button onClick={() => check()} style={{ padding:"10px 16px", borderRadius:"10px", border:"none", background:"#3b82f6", color:"#fff", fontWeight:700, fontSize:"13px", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>Check</button>
      </div>

      {/* Result */}
      {result && (
        <div style={{ padding:"18px", borderRadius:"14px", textAlign:"center",
          background: result.is ? "rgba(34,197,94,0.1)" : "rgba(248,113,113,0.1)",
          border: `1px solid ${result.is ? "rgba(34,197,94,0.3)" : "rgba(248,113,113,0.3)"}`,
          animation:"popIn 0.35s ease" }}>
          <div style={{ fontSize:"36px", marginBottom:"8px" }}>{result.is ? "✅" : "❌"}</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"20px", marginBottom:"4px" }}>"{result.word}"</div>
          <div style={{ fontSize:"14px", color: result.is ? "#4ade80" : "#f87171", fontWeight:600 }}>
            {result.is ? "Yes, it's a palindrome!" : "Nope, not a palindrome."}
          </div>
          {/* Mirror viz */}
          <div style={{ marginTop:"12px", fontFamily:"monospace", fontSize:"13px", letterSpacing:"0.1em", display:"flex", justifyContent:"center", gap:"2px", flexWrap:"wrap" }}>
            {result.word.split("").map((c,i,a) => (
              <span key={i} style={{
                padding:"3px 5px", borderRadius:"5px",
                background: c.toLowerCase() === a[a.length-1-i].toLowerCase() ? "rgba(99,102,241,0.25)" : "rgba(248,113,113,0.2)",
                color: c.toLowerCase() === a[a.length-1-i].toLowerCase() ? "#a5b4fc" : "#fca5a5",
              }}>{c}</span>
            ))}
          </div>
        </div>
      )}

      {/* Quick examples */}
      <div>
        <div style={{ fontSize:"11px", opacity:0.4, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"8px" }}>Try these</div>
        <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
          {EXAMPLES.map(e => (
            <button key={e} onClick={() => { setText(e); check(e); }} style={{ padding:"5px 12px", borderRadius:"20px", border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.05)", color:"inherit", fontSize:"12px", cursor:"pointer", transition:"all 0.2s", fontFamily:"'DM Sans',sans-serif" }}>
              {e}
            </button>
          ))}
        </div>
      </div>

      <style>{`@keyframes popIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
}
