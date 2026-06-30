/* global React */
const MarketsBento = () => {
  const items = [
    {
      title: "Consistent Pipeline",
      copy: "Need 10 new opportunities per month? Or 20? We turn it into a system.",
      img: "../../assets/illustration-pipeline.png",
    },
    {
      title: "Tailored to you",
      copy: "We design outbound around your offering, ideal buyer, and how your team actually sells.",
      img: "../../assets/illustration-tailored.png",
    },
    {
      title: "Built for B2B",
      copy: "From local SaaS to global industry — we deliver qualified conversations that fit your market.",
      img: "../../assets/illustration-team.png",
    },
  ];
  return (
    <section style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 24px" }}>
      <div style={{ textAlign: "center", marginBottom: 64, display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ fontSize: 14, color: "var(--fg-3)", letterSpacing: "0.02em" }}>What you get</span>
        <h2 style={{ fontSize: "clamp(40px, 5.2vw, 72px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.02, margin: 0, textWrap: "balance" }}>
          With us you get
        </h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {items.map((m, i) => (
          <div key={i} style={{
            position: "relative",
            padding: "40px 32px 32px",
            borderRadius: 24,
            background: "#0d0d0f",
            border: "1px solid rgba(255,255,255,0.06)",
            overflow: "hidden",
            display: "flex", flexDirection: "column", gap: 24, minHeight: 380,
          }}>
            {/* warm bottom edge — matches the live site treatment */}
            <div aria-hidden style={{
              position: "absolute", left: 0, right: 0, bottom: 0, height: "55%",
              background: "linear-gradient(180deg, transparent 0%, rgba(255,77,0,0.07) 100%)",
              pointerEvents: "none",
            }}/>
            <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", height: 180 }}>
              <img src={m.img} alt="" style={{ width: 200, height: 200, objectFit: "contain", display: "block" }}/>
            </div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10, marginTop: "auto" }}>
              <h3 style={{ fontSize: 22, fontWeight: 600, color: "var(--fg-1)", margin: 0, letterSpacing: "-0.01em" }}>
                {m.title}
              </h3>
              <p style={{ fontSize: 15, lineHeight: 1.5, color: "var(--fg-3)", margin: 0 }}>{m.copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

window.MarketsBento = MarketsBento;
