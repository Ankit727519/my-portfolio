import { useState } from "react";

export default function SchedulePage() {
  const [tasks, setTasks] = useState([]);
  const [val, setVal] = useState("");

  const add = () => {
    if (!val.trim()) return;
    setTasks(t => [{ text: val.trim(), done: false, id: Date.now() }, ...t]);
    setVal("");
  };

  const toggle = (id) => {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const remove = (id) => {
    setTasks(ts => ts.filter(t => t.id !== id));
  };

  const pending = tasks.filter(t => !t.done).length;

  return (
    <div className="page">
      <div className="page-title">📋 Schedule</div>

      <div className="task-row">
        <input
          type="text"
          placeholder="Add a task..."
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
        />
        <button className="btn btn-accent" onClick={add}>Add</button>
      </div>

      {tasks.length > 0 && (
        <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "1rem" }}>
          {pending} task{pending !== 1 ? "s" : ""} remaining
        </div>
      )}

      <ul className="task-list">
        {tasks.map(t => (
          <li key={t.id} className="task-item" style={{ opacity: t.done ? 0.5 : 1 }}>
            <span
              className="dot"
              style={{
                background: t.done ? "var(--muted)" : "var(--accent2)",
                cursor: "pointer",
                width: 14,
                height: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                color: "#fff",
              }}
              onClick={() => toggle(t.id)}
              title="Mark done"
            >
              {t.done ? "✓" : ""}
            </span>
            <span style={{ textDecoration: t.done ? "line-through" : "none", flex: 1 }}>
              {t.text}
            </span>
            <button className="del" onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>

      {tasks.length > 0 && (
        <button
          className="btn"
          style={{ marginTop: "1rem" }}
          onClick={() => setTasks(ts => ts.filter(t => !t.done))}
        >
          Clear completed
        </button>
      )}
    </div>
  );
}