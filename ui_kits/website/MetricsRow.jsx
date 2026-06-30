/* global React */
const MetricsRow = () => {
  const logos = Array.from({ length: 10 }, (_, i) => `../../assets/customers/logo-${String(i + 1).padStart(2, "0")}.png`);
  return (
    <section style={{ padding: "32px 24px 96px", maxWidth: 1280, margin: "0 auto" }}>
      <p style={{
        textAlign: "center", color: "var(--fg-3)", fontSize: 13,
        letterSpacing: "0.18em", textTransform: "uppercase", margin: "0 0 36px",
      }}>
        Trusted by teams across Europe
      </p>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "32px 56px",
        alignItems: "center",
        justifyItems: "center",
        opacity: 0.85,
      }}>
        {logos.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            style={{
              maxHeight: 28,
              maxWidth: 160,
              width: "auto",
              height: "auto",
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
              opacity: 0.7,
            }}
          />
        ))}
      </div>
    </section>
  );
};
window.MetricsRow = MetricsRow;
