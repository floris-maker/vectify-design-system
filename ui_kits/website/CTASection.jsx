/* global React, Icon */
const CTASection = () => {
  return (
    <section style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      {/* signature horizon glow */}
      <div aria-hidden style={{
        position: "absolute", left: "50%", top: "75%",
        width: 1400, height: 1000, transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle at center, rgba(255,77,0,0.45) 0%, rgba(255,77,0,0.18) 30%, rgba(255,77,0,0.04) 50%, transparent 65%)",
        filter: "blur(8px)",
        pointerEvents: "none", zIndex: 0,
      }}/>
      <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center", display: "flex", flexDirection: "column", gap: 28, alignItems: "center" }}>
        <h2 style={{
          fontSize: "clamp(48px, 6.5vw, 96px)",
          fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.0,
          margin: 0, maxWidth: 880, textWrap: "balance",
        }}>
          Let's engineer your growth
        </h2>
        <p style={{ fontSize: 22, color: "var(--fg-2)", maxWidth: 620, margin: 0, lineHeight: 1.45 }}>
          And grow your revenue, not your{" "}
          <em style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--fg-1)" }}>payroll</em>.
        </p>
        <button style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "6px 6px 6px 24px", borderRadius: 999,
          background: "#fff", color: "#0d0d0d",
          border: 0, fontWeight: 600, fontSize: 15, cursor: "pointer",
          marginTop: 8,
          boxShadow: "0 8px 28px -10px rgba(0,0,0,0.4)",
        }}>
          Get Started
          <span style={{ width: 34, height: 34, borderRadius: 999, background: "#0d0d0d", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="arrow-right" size={14}/>
          </span>
        </button>
      </div>
    </section>
  );
};
window.CTASection = CTASection;
