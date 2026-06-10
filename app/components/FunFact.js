"use client";
import { useState } from "react";

const myFacts = [
    "The first computer bug was an actual bug",
  "My code works perfectly… until someone else looks at it ",
  
];

export default function FunFact() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex(prev => (prev + 1) % myFacts.length);
  };

  return (
    <div className="card">

      <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600,
        textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>
        🧠 Fun Fact
      </div>

      <p style={{ color: "var(--text)", fontSize: 15, lineHeight: 1.7, marginBottom: 16 }}>
        "{myFacts[index]}"
      </p>

      <button onClick={next} style={{
        background: "var(--accent-soft)", color: "var(--accent)",
        border: "1px solid var(--accent)", borderRadius: 8, padding: "7px 16px",
        cursor: "pointer", fontSize: 13, fontWeight: 600
      }}>
        ↻ Next Fact
      </button>

    </div>
  );
}