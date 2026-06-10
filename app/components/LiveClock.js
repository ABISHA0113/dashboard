"use client";
import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return (
    <div className="card" style={{ textAlign: "center" }}>
      <div style={{ color: "var(--muted)", fontSize: 14 }}>Loading clock…</div>
    </div>
  );

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");
  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  return (
    <div className="card" style={{ textAlign: "center" }}>

      <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600,
        textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>
        🕐 Live Clock
      </div>

      <div style={{ fontSize: 52, fontWeight: 700, color: "var(--accent)", lineHeight: 1 }}>
        {hh}:{mm}
        <span style={{ fontSize: 32, opacity: 0.6 }}>:{ss}</span>
      </div>

      <div style={{ color: "var(--muted)", marginTop: 10, fontSize: 13 }}>
        {dateStr}
      </div>

    </div>
  );
}