import React, { useState } from "react";

const FILTERS = ["All","Active","Done"];

export default function ToDoList() {
  const [tasks, setTasks] = useState([
    { id:1, text:"Learn React Hooks",       done:true  },
    { id:2, text:"Build a Dashboard",       done:false },
    { id:3, text:"Style with CSS variables",done:false },
  ]);
  const [input, setInput]   = useState("");
  const [filter, setFilter] = useState("All");

  const add      = () => { const t=input.trim(); if(!t) return; setTasks(p=>[...p,{id:Date.now(),text:t,done:false}]); setInput(""); };
  const toggle   = id => setTasks(p=>p.map(t=>t.id===id?{...t,done:!t.done}:t));
  const remove   = id => setTasks(p=>p.filter(t=>t.id!==id));
  const clearDone= ()  => setTasks(p=>p.filter(t=>!t.done));

  const visible = tasks.filter(t => filter==="All" ? true : filter==="Active" ? !t.done : t.done);
  const doneCount = tasks.filter(t=>t.done).length;

  const iStyle = { flex:1, padding:"9px 12px", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.15)", background:"rgba(255,255,255,0.07)", color:"inherit", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none" };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
      <div style={{ textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"14px", opacity:0.5, textTransform:"uppercase", letterSpacing:"0.1em" }}>✅ To-Do List</div>

      {/* Input */}
      <div style={{ display:"flex", gap:"8px" }}>
        <input style={iStyle} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Add a task…" />
        <button onClick={add} style={{ padding:"9px 14px", borderRadius:"10px", border:"none", background:"#3b82f6", color:"#fff", fontWeight:700, fontSize:"13px", cursor:"pointer" }}>+ Add</button>
      </div>

      {/* Filters + stats */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ display:"flex", gap:"5px" }}>
          {FILTERS.map(f=>(
            <button key={f} onClick={()=>setFilter(f)} style={{ padding:"4px 12px", borderRadius:"20px", border:"none", cursor:"pointer", background:filter===f?"#3b82f6":"rgba(255,255,255,0.07)", color:filter===f?"#fff":"inherit", fontWeight:600, fontSize:"11px", fontFamily:"'DM Sans',sans-serif", transition:"all 0.2s" }}>{f}</button>
          ))}
        </div>
        <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
          <span style={{ fontSize:"11px", opacity:0.4 }}>{doneCount}/{tasks.length}</span>
          {doneCount>0 && <button onClick={clearDone} style={{ background:"none", border:"none", color:"#f87171", cursor:"pointer", fontSize:"11px", fontWeight:600 }}>Clear done</button>}
        </div>
      </div>

      {/* List */}
      <div style={{ display:"flex", flexDirection:"column", gap:"6px", maxHeight:"220px", overflowY:"auto" }}>
        {visible.length===0
          ? <div style={{ textAlign:"center", opacity:0.35, fontSize:"13px", padding:"16px 0" }}>No tasks here 🎉</div>
          : visible.map(t=>(
            <div key={t.id} style={{ display:"flex", alignItems:"center", gap:"8px", padding:"9px 10px", borderRadius:"10px",
              background: t.done ? "rgba(34,197,94,0.07)" : "rgba(255,255,255,0.04)",
              border:`1px solid ${t.done ? "rgba(34,197,94,0.18)" : "rgba(255,255,255,0.06)"}`, transition:"all 0.2s" }}>
              <div onClick={()=>toggle(t.id)} style={{ width:"19px", height:"19px", borderRadius:"5px", flexShrink:0,
                border:`2px solid ${t.done?"#22c55e":"rgba(255,255,255,0.2)"}`,
                background:t.done?"#22c55e":"transparent",
                display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all 0.2s" }}>
                {t.done && <span style={{ color:"#fff", fontSize:"11px", fontWeight:700 }}>✓</span>}
              </div>
              <span style={{ flex:1, fontSize:"13px", textDecoration:t.done?"line-through":"none", opacity:t.done?0.5:1, transition:"all 0.2s" }}>{t.text}</span>
              <button onClick={()=>remove(t.id)} style={{ background:"none", border:"none", color:"#f87171", cursor:"pointer", fontSize:"16px", lineHeight:1, opacity:0.6 }}>×</button>
            </div>
          ))
        }
      </div>
    </div>
  );
}
