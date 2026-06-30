/* global React, Icon */
const Hero = () => {
  return (
    <section style={{
      maxWidth: 1280, margin: "0 auto",
      padding: "112px 24px 80px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* the real V-arc artwork from production, used as ambient background */}
      <img aria-hidden src="../../assets/hero-pipeline-arc.png" style={{
        position: "absolute", left: "50%", top: "55%",
        width: 1400, height: "auto",
        transform: "translate(-50%, -50%)",
        opacity: 0.85,
        pointerEvents: "none", zIndex: 0,
        userSelect: "none",
      }}/>
      {/* extra warm bottom haze */}
      <div aria-hidden style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: 320,
        background: "linear-gradient(180deg, transparent, rgba(255,77,0,0.10) 70%, rgba(255,77,0,0.16) 100%)",
        pointerEvents: "none", zIndex: 0,
      }}/>

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 28, alignItems: "center", textAlign: "center", maxWidth: 1080, margin: "0 auto" }}>
        <span style={{
          padding: "6px 16px", borderRadius: 999,
          background: "linear-gradient(180deg, rgba(255,77,0,0.18), rgba(255,77,0,0.06))",
          border: "1px solid rgba(255,77,0,0.35)",
          color: "#ffd0b8", fontSize: 13, fontWeight: 500,
          letterSpacing: "0.02em",
        }}>Sales Enablement</span>

        <h1 style={{
          fontSize: "clamp(56px, 7.8vw, 116px)",
          fontWeight: 700,
          letterSpacing: "-0.035em",
          lineHeight: 1.0,
          color: "var(--fg-1)",
          textWrap: "balance",
          margin: 0,
        }}>
          We build the <em style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--fg-1)" }}>pipeline</em>,<br/>
          you close the <em style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400, color: "var(--fg-1)" }}>deals</em>.
        </h1>

        <p style={{
          fontSize: 19, lineHeight: 1.5,
          color: "var(--fg-2)", maxWidth: 580,
          margin: 0, textWrap: "pretty",
        }}>
          Get 10–30 meeting-ready ideal prospects each month
          without any cold calling, or waiting for intros.
        </p>

        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "6px 6px 6px 22px", borderRadius: 999,
            background: "#fff", color: "#0d0d0d",
            border: 0, fontWeight: 600, fontSize: 15, cursor: "pointer",
            boxShadow: "0 8px 28px -10px rgba(0,0,0,0.35)",
          }}>
            Talk to us
            <span style={{ width: 34, height: 34, borderRadius: 999, background: "#0d0d0d", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="arrow-right" size={14}/>
            </span>
          </button>
          <button style={{
            padding: "13px 22px", borderRadius: 999,
            background: "transparent", color: "var(--fg-1)",
            border: "1px solid var(--border-2)",
            fontWeight: 500, fontSize: 14, cursor: "pointer",
          }}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};
window.Hero = Hero;
