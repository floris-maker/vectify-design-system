/* global React */
const Footer = () => {
  return (
    <footer style={{ background: "var(--bg-0)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
        <a href="#" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <img src="../../assets/vectify-logo-white.png" alt="Vectify" style={{ height: 26 }}/>
        </a>
        <nav style={{ display: "flex", gap: 32 }}>
          {["What", "Why", "Who", "Testimonials"].map(l => (
            <a key={l} href="#" style={{ color: "var(--fg-3)", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>{l}</a>
          ))}
        </nav>
        <div style={{ fontSize: 13, color: "var(--fg-4)", textAlign: "right" }}>
          2026 Copyright © Vectify.<br/>
          All rights reserved.
        </div>
      </div>
    </footer>
  );
};
window.Footer = Footer;
