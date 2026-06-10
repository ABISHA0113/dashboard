import Navbar from "./components/Navbar";
import ProfileHero from "./components/ProfileHero";
import LiveClock from "./components/LiveClock";
import TodoList from "./components/TodoList";
import FunFact from "./components/FunFact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 20px 60px" }}>

        {/* Profile */}
        <ProfileHero />

        {/* Clock + Fact side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
          <LiveClock />
          <FunFact />
        </div>

        {/* Todo */}
        <div style={{ marginTop: 20 }}>
          <TodoList />
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 12, marginTop: 40 }}>
          Built by Abisha · Next.js
        </p>

      </main>
    </>
  );
}