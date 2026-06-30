/* global React, Icon */
const Nav = () => {
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(5,5,5,0.55)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        height: 72, padding: "0 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src="../../assets/vectify-logo-white.png" alt="Vectify" style={{ height: 28 }}/>
        </a>
        <nav style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {["What", "Why", "Who", "Testimonials"].map(l => (
            <a key={l} href="#" style={{
              color: "var(--fg-2)", textDecoration: "none",
              fontSize: 14, fontWeight: 500,
            }}>{l}</a>
          ))}
        </nav>
        <button style={{
          padding: "10px 22px", borderRadius: 999,
          background: "#ffd9c4", color: "#3d1a08",
          border: 0, fontWeight: 600, fontSize: 14, cursor: "pointer",
        }}>
          Get Started
        </button>
      </div>
    </header>
  );
};
window.Nav = Nav;
