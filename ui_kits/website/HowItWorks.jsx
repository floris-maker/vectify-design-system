/* global React, Icon */
const HowItWorks = () => {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "96px 24px" }}>
      <div aria-hidden style={{
        position: "absolute", left: "50%", top: "60%",
        width: 1100, height: 900, transform: "translate(-50%, -50%)",
        background: "radial-gradient(ellipse at center, rgba(255,77,0,0.30) 0%, rgba(255,77,0,0.10) 35%, transparent 60%)",
        filter: "blur(8px)",
        pointerEvents: "none", zIndex: 0,
      }}/>
      <div style={{ maxWidth: 980, margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center", display: "flex", flexDirection: "column", gap: 28, alignItems: "center" }}>
        <h2 style={{ fontSize: "clamp(44px, 5.5vw, 80px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: 0, textWrap: "balance" }}>
          Drive more revenue consistently
        </h2>
        <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--fg-2)", maxWidth: 640, margin: 0, textWrap: "pretty" }}>
          Consistency is what makes or breaks a company when it comes to revenue.
          You don't want to lie awake wondering when you'll find a new customer.
        </p>
        <p style={{ fontSize: 19, fontWeight: 600, color: "var(--fg-1)", margin: 0 }}>
          So get yourself a steady leadflow now
        </p>
        <button style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "6px 6px 6px 22px", borderRadius: 999,
          background: "#fff", color: "#0d0d0d",
          border: 0, fontWeight: 600, fontSize: 15, cursor: "pointer",
          marginTop: 8,
        }}>
          Get more info
          <span style={{ width: 32, height: 32, borderRadius: 999, background: "#0d0d0d", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="arrow-right" size={14}/>
          </span>
        </button>
      </div>
    </section>
  );
};
window.HowItWorks = HowItWorks;
