const stats = [
  { number: "100%", label: "Código-fonte entregue" },
  { number: "48h",  label: "Resposta garantida" },
  { number: "7",      label: "Dias de prazo médio" },
  { number: "∞",    label: "Revisões até aprovar" },
];

export function Stats() {
  return (
    <section className="stats-band">
      <div
        style={{
          display: "grid",
          gap: 24,
          maxWidth: 900,
          margin: "0 auto",
          textAlign: "center",
        }}
        className="stats-grid-responsive"
      >
        {stats.map((s, i) => (
          <div key={s.label} className={`reveal ${i > 0 ? `reveal-delay-${i}` : ""}`}>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                background: "var(--grad-main)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1,
              }}
            >
              {s.number}
            </p>
            <p
              style={{
                fontSize: "0.82rem",
                color: "rgba(255,255,255,0.4)",
                marginTop: 8,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
