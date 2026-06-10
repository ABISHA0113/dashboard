"use client";

export default function ProfileHero() {
  return (
    <div className="card" style={{ textAlign: "center", padding: "40px 24px" }}>

      {/* Avatar */}
      <div style={{
        width: 88, height: 88, borderRadius: "50%", margin: "0 auto 16px",
        background: "linear-gradient(135deg, var(--accent), #a855f7)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 36
      }}>
        👤
      </div>

      {/* Name */}
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6, color: "var(--text)" }}>
        Abisha Chaudhary
      </h1>

      {/* Title */}
      <p style={{ color: "var(--accent)", fontWeight: 600, fontSize: 14, marginBottom: 12 }}>
        Student · Sitapaila, Nepal
      </p>

      {/* Bio */}
      <p style={{ color: "var(--muted)", maxWidth: 400, margin: "0 auto 20px", fontSize: 14, lineHeight: 1.7 }}>
        Learning web development.I am a student and I am passionate about technology and programming. 
      </p>

      {/* Stats */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
        {[
          { label: "Projects", val: "1" },
          { label: "Commits", val: "50" },
          { label: "Coffee", val: "∞" }
        ].map(s => (
          <div key={s.label} style={{
            background: "var(--accent-soft)", borderRadius: 10, padding: "10px 20px"
          }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "var(--accent)" }}>{s.val}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{s.label}</div>
          </div>
        ))}
      </div>

    </div>
  );
}