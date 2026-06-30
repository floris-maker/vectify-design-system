/* global React */
const CaseStudyTable = () => {
  const lefts = [
    "Long Ramp-Up",
    "Hard to Find Real Talent",
    "Expensive Hire",
    "High Skill Barrier",
    "Constant Education",
    "No Guaranteed Outcomes",
  ];
  const rights = [
    "Up and running in just 14 days",
    "Guaranteed results",
    "Lower cost than hiring",
    "Team of professionals",
    "Newest technology adoption",
    "Proven Track Record",
  ];
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <h2 style={{ fontSize: "clamp(44px, 5.5vw, 80px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: 0, textWrap: "balance" }}>
          Why work with us?
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Hire someone column */}
        <div style={{
          padding: "40px 36px",
          borderRadius: 24,
          background: "linear-gradient(180deg, #141414 0%, #0a0a0a 100%)",
          border: "1px solid var(--border-2)",
        }}>
          <h3 style={{ fontSize: 26, fontWeight: 600, color: "var(--fg-1)", margin: "0 0 28px", letterSpacing: "-0.01em" }}>
            Hire someone
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            {lefts.map((t, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 17, color: "var(--fg-2)" }}>
                <span style={{
                  width: 32, height: 32, borderRadius: 999,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border-2)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  color: "var(--fg-3)", flexShrink: 0,
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="2" y1="2" x2="12" y2="12"/>
                    <line x1="12" y1="2" x2="2" y2="12"/>
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        {/* Vectify column */}
        <div style={{
          position: "relative",
          padding: "40px 36px",
          borderRadius: 24,
          background: "linear-gradient(180deg, #1a1310 0%, #0d0907 100%)",
          border: "1px solid rgba(255,77,0,0.30)",
          overflow: "hidden",
        }}>
          <div aria-hidden style={{
            position: "absolute", right: -160, bottom: -160,
            width: 460, height: 460,
            background: "radial-gradient(circle, rgba(255,77,0,0.30) 0%, rgba(255,77,0,0.10) 35%, transparent 65%)",
            filter: "blur(4px)",
            pointerEvents: "none",
          }}/>
          <h3 style={{ position: "relative", fontSize: 26, fontWeight: 600, color: "var(--fg-1)", margin: "0 0 28px", letterSpacing: "-0.01em" }}>
            Work with Vectify
          </h3>
          <ul style={{ position: "relative", listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            {rights.map((t, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 17, color: "var(--fg-1)" }}>
                <span style={{
                  width: 32, height: 32, borderRadius: 999,
                  background: "rgba(255,77,0,0.15)",
                  border: "1px solid rgba(255,77,0,0.45)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  color: "#ff5311", flexShrink: 0,
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2,7.5 6,11 12,3.5"/>
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
window.CaseStudyTable = CaseStudyTable;
