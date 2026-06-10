"use client";
import { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn Next.js", done: true },
    { id: 2, text: "Build a dashboard", done: false },
    { id: 3, text: "Deploy to Vercel", done: false },
  ]);
  const [input, setInput] = useState("");

  const add = () => {
    const t = input.trim();
    if (!t) return;
    setTasks(prev => [...prev, { id: Date.now(), text: t, done: false }]);
    setInput("");
  };

  const toggle = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const remove = (id) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const done = tasks.filter(t => t.done).length;

  return (
    <div className="card">

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600,
          textTransform: "uppercase", letterSpacing: 2 }}>
          ✅ To-Do List
        </div>
        <span style={{
          background: "var(--accent-soft)", color: "var(--accent)",
          fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 20
        }}>
          {done}/{tasks.length} done
        </span>
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
          placeholder="Add a new task…"
          style={{
            flex: 1, background: "var(--bg)", border: "1px solid var(--border)",
            borderRadius: 8, padding: "8px 12px", color: "var(--text)",
            fontSize: 14, outline: "none"
          }}
        />
        <button onClick={add} style={{
          background: "var(--accent)", color: "#fff", border: "none",
          borderRadius: 8, padding: "8px 16px", cursor: "pointer",
          fontSize: 14, fontWeight: 600
        }}>
          + Add
        </button>
      </div>

      {/* Tasks */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {tasks.map(task => (
          <div key={task.id} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "10px 12px", borderRadius: 10,
            background: task.done ? "var(--accent-soft)" : "var(--bg)",
            border: "1px solid var(--border)"
          }}>
            <input type="checkbox" checked={task.done}
              onChange={() => toggle(task.id)}
              style={{ accentColor: "var(--accent)", width: 16, height: 16, cursor: "pointer" }} />
            <span style={{
              flex: 1, fontSize: 14,
              color: task.done ? "var(--muted)" : "var(--text)",
              textDecoration: task.done ? "line-through" : "none"
            }}>
              {task.text}
            </span>
            <button onClick={() => remove(task.id)} style={{
              background: "none", border: "none", cursor: "pointer",
              color: "var(--muted)", fontSize: 16
            }}>
              ✕
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}