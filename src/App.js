import React, { useState } from "react";
import "./App.css";

import Portfolio from "./Portfolio";
import Home from "./Home";
import Clock from "./Clock";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";
import Alarm from "./Alarm";
import Counter from "./Counter";
import Palindrome from "./Palindrome";
import Login from "./Login";
import Light from "./Smartroomlight";
import Toggle from "./Toggle";
import Weather from "./Weather";
import ToDoList from "./ToDoList";

const NAV_ITEMS = [
  { id: "home",      label: "🏠 Home" },
  { id: "portfolio", label: "🗂 Portfolio" },
  { id: "clock",     label: "🕐 Clock" },
  { id: "stopwatch", label: "⏱ Stopwatch" },
  { id: "timer",     label: "⏳ Timer" },
  { id: "alarm",     label: "🔔 Alarm" },
  { id: "counter",   label: "🔢 Counter" },
  { id: "palindrome",label: "🔄 Palindrome" },
  { id: "login",     label: "🔐 Login" },
  { id: "light",     label: "💡 Light" },
  { id: "toggle",    label: "🎛 Toggle" },
  { id: "weather",   label: "🌤 Weather" },
  { id: "todo",      label: "✅ To-Do" },
];

const THEMES = [
  { id: "dark",   label: "🌙 Dark" },
  { id: "light",  label: "☀️ Light" },
  { id: "blue",   label: "💙 Blue" },
  { id: "purple", label: "💜 Purple" },
  { id: "custom", label: "🎨 Custom" },
];

const GRADIENT_PRESETS = [
  { from: "#f43f5e", to: "#f97316", dir: "135deg" },
  { from: "#6366f1", to: "#06b6d4", dir: "135deg" },
  { from: "#10b981", to: "#0ea5e9", dir: "135deg" },
  { from: "#f59e0b", to: "#ef4444", dir: "160deg" },
  { from: "#8b5cf6", to: "#ec4899", dir: "135deg" },
  { from: "#0f172a", to: "#1e293b", dir: "180deg" },
  { from: "#064e3b", to: "#0c4a6e", dir: "135deg" },
  { from: "#7c3aed", to: "#db2777", dir: "135deg" },
];

const DIRS = ["90deg", "135deg", "160deg", "180deg", "225deg"];

export default function App() {
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState("dark");
  const [showGradient, setShowGradient] = useState(false);
  const [gradFrom, setGradFrom]   = useState("#6366f1");
  const [gradTo, setGradTo]       = useState("#06b6d4");
  const [gradMid, setGradMid]     = useState("#0ea5e9");
  const [gradDir, setGradDir]     = useState("135deg");
  const [activePreset, setActivePreset] = useState(null);

  const customBg = `linear-gradient(${gradDir}, ${gradFrom}, ${gradMid}, ${gradTo})`;

  const applyPreset = (p, idx) => {
    setGradFrom(p.from); setGradTo(p.to);
    setGradMid(p.from + "aa");
    setGradDir(p.dir); setActivePreset(idx);
  };

  return (
    <div
      className={`app ${theme}`}
      style={theme === "custom" ? { background: customBg } : {}}
    >
      {/* HEADER */}
      <div className="dashboard-header">
        <h1 className="title">Ankit's Dashboard</h1>
        <p className="subtitle">React Learning Project</p>
      </div>

      {/* THEME STRIP */}
      <div className="theme-strip">
        {THEMES.map(t => (
          <button
            key={t.id}
            className={theme === t.id ? "active-theme" : ""}
            onClick={() => { setTheme(t.id); if (t.id === "custom") setShowGradient(true); }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* GRADIENT PICKER */}
      <div className="gradient-bar">
        <button className="gradient-toggle-btn" onClick={() => setShowGradient(v => !v)}>
          🌈 {showGradient ? "Hide" : "Gradient Builder"}
        </button>
      </div>

      {showGradient && (
        <div className="gradient-panel">
          <h4>Build Your Background</h4>

          {/* Preview strip */}
          <div style={{
            height: "40px", borderRadius: "10px", marginBottom: "16px",
            background: customBg, border: "1px solid rgba(255,255,255,0.15)",
            transition: "background 0.4s ease"
          }} />

          {/* Presets */}
          <div className="gradient-presets">
            {GRADIENT_PRESETS.map((p, i) => (
              <button
                key={i}
                title="Apply preset"
                className={activePreset === i ? "active-preset" : ""}
                style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
                onClick={() => { applyPreset(p, i); setTheme("custom"); }}
              />
            ))}
          </div>

          {/* Custom color pickers */}
          <div className="gradient-custom-row">
            <label>From <input type="color" value={gradFrom} onChange={e => { setGradFrom(e.target.value); setActivePreset(null); setTheme("custom"); }} /></label>
            <label>Mid  <input type="color" value={gradMid}  onChange={e => { setGradMid(e.target.value);  setActivePreset(null); setTheme("custom"); }} /></label>
            <label>To   <input type="color" value={gradTo}   onChange={e => { setGradTo(e.target.value);   setActivePreset(null); setTheme("custom"); }} /></label>
          </div>

          {/* Direction */}
          <div className="gradient-direction">
            <span style={{ fontSize: "11px", opacity: 0.5, alignSelf: "center", marginRight: 4 }}>Direction:</span>
            {DIRS.map(d => (
              <button key={d} className={gradDir === d ? "active-dir" : ""} onClick={() => { setGradDir(d); setTheme("custom"); }}>
                {d === "90deg" ? "→" : d === "135deg" ? "↘" : d === "160deg" ? "↓↘" : d === "180deg" ? "↓" : "↙"}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* NAV */}
      <nav className="nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => setPage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* CONTENT CARD */}
      <div className="card" key={page}>
        {page === "home"       && <Home onNavigate={setPage} />}
        {page === "portfolio"  && <Portfolio />}
        {page === "clock"      && <Clock />}
        {page === "stopwatch"  && <Stopwatch />}
        {page === "timer"      && <Timer />}
        {page === "alarm"      && <Alarm />}
        {page === "counter"    && <Counter />}
        {page === "palindrome" && <Palindrome />}
        {page === "login"      && <Login />}
        {page === "light"      && <Light />}
        {page === "toggle"     && <Toggle />}
        {page === "weather"    && <Weather />}
        {page === "todo"       && <ToDoList />}
      </div>
    </div>
  );
}
