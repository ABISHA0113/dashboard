"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "var(--card)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        
        <span style={{ fontWeight: 700, fontSize: 18, color: "var(--accent)" }}>
          ⚡ Dashboard
        </span>

        <button onClick={toggle} style={{
          background: "var(--accent-soft)", border: "none", cursor: "pointer",
          borderRadius: 8, padding: "6px 14px", fontSize: 18
        }}>
          {mounted ? (dark ? "☀️" : "🌙") : "🌙"}
        </button>

      </div>
    </nav>
  );
}