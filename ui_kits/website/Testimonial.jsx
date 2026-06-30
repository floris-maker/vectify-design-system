/* global React */
const Testimonial = () => {
  const cards = [
    { tag: "Customer Case", co: "Ecommerce brand",
      body: "How we turned a full-time manual sales grind into a 30-minute-a-day system, without hiring anyone new.",
      kind: "case" },
    { name: "John", co: "Apparel Redefined",
      body: "Vectify helped us to understand how one of the most complex tools could optimize our full operations.",
      kind: "quote" },
    { tag: "Customer Case", co: "Marketing Agency",
      body: "From a noisy SDR motion to predictable, qualified pipeline — repeatable across two new markets.",
      kind: "case" },
    { name: "Marcel", co: "Pentroy",
      body: "They supported us effectively in our B2B acquisition by identifying the right decision-makers and setting up automated outreach campaigns.",
      kind: "quote" },
    { tag: "Customer Case", co: "Telecom",
      body: "From zero leads in four months to a qualified prospect in just one week.",
      kind: "case" },
    { name: "Marco", co: "Optima Clima",
      body: "Working with Vectify was smooth and professional. All meetings were high quality with decision-makers. Highly recommended!",
      kind: "quote" },
  ];

  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <h2 style={{ fontSize: "clamp(44px, 5.5vw, 80px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: 0 }}>
          You're in good hands
        </h2>
        <p style={{ fontSize: 18, color: "var(--fg-3)", margin: "16px 0 0", maxWidth: 540, marginLeft: "auto", marginRight: "auto" }}>
          Look through our reviews and customer cases and see what's possible.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {cards.map((c, i) => (
          <div key={i} style={{
            position: "relative",
            padding: 28, borderRadius: 20,
            background: c.kind === "case"
              ? "linear-gradient(180deg, #1a1310 0%, #0d0907 100%)"
              : "linear-gradient(180deg, #141414 0%, #0a0a0a 100%)",
            border: c.kind === "case" ? "1px solid rgba(255,77,0,0.22)" : "1px solid var(--border-2)",
            display: "flex", flexDirection: "column", gap: 18, minHeight: 220,
            overflow: "hidden",
          }}>
            {c.kind === "case" && (
              <div aria-hidden style={{
                position: "absolute", right: -120, bottom: -120,
                width: 320, height: 320,
                background: "radial-gradient(circle, rgba(255,77,0,0.18) 0%, transparent 65%)",
                pointerEvents: "none",
              }}/>
            )}
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 4 }}>
              {c.kind === "case" ? (
                <>
                  <span style={{ fontSize: 13, color: "#ff8a4d", fontWeight: 500 }}>{c.tag}</span>
                  <span style={{ fontSize: 22, fontWeight: 600, color: "var(--fg-1)", letterSpacing: "-0.01em" }}>{c.co}</span>
                </>
              ) : (
                <>
                  <span style={{ fontSize: 22, fontWeight: 600, color: "var(--fg-1)", letterSpacing: "-0.01em" }}>{c.name}</span>
                  <span style={{ fontSize: 13, color: "var(--fg-3)" }}>{c.co}</span>
                </>
              )}
            </div>
            <p style={{ position: "relative", fontSize: 15, lineHeight: 1.55, color: "var(--fg-2)", margin: 0 }}>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
window.Testimonial = Testimonial;
