import { colors } from "@/config/colors";

const perks = [
  {
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ width: 16, height: 16, color: "var(--purple-500)" }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    text: "Entrega rápida sem perder qualidade",
  },
  {
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ width: 16, height: 16, color: "var(--purple-500)" }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    text: "Qualidade premium com custo justo",
  },
  {
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ width: 16, height: 16, color: "var(--purple-500)" }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    text: "Suporte direto e comunicação próxima",
  },
  {
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ width: 16, height: 16, color: "var(--purple-500)" }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    text: "Projetos 100% personalizados",
  },
];

const palette = [
  { hex: colors.purple900, label: "Deep" },
  { hex: colors.purple500, label: "Core" },
  { hex: colors.purple300, label: "Light" },
  { hex: colors.cream, label: "Soft" },
];

export function About() {
  return (
    <section id="sobre" className="about-section">
      <div className="about-grid-responsive">
        {/* Design artifacts grid — mostra craft em vez de uma logo recortada */}
        <div className="relative reveal">
          <div
            className="absolute"
            style={{ width: 100, height: 100, borderRadius: 20, background: "var(--grad-main)", top: -20, left: -20, zIndex: -1, opacity: 0.5 }}
          />
          <div
            className="absolute"
            style={{ width: 56, height: 56, borderRadius: 14, background: "var(--purple-300)", bottom: 40, left: -28, zIndex: -1, opacity: 0.4 }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: 10,
              borderRadius: 28,
              overflow: "hidden",
              aspectRatio: "1",
              boxShadow: "0 32px 80px rgba(var(--purple-900-rgb),0.3), 0 0 0 1px rgba(var(--purple-500-rgb),0.15)",
            }}
          >
            {/* Tile 1: mini UI mockup */}
            <div
              style={{
                background: `linear-gradient(145deg, ${colors.ink3} 0%, ${colors.purple900} 100%)`,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 7,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: 12, left: 14, display: "flex", gap: 5 }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} style={{ width: 7, height: 7, borderRadius: "50%", background: c, display: "block", opacity: 0.85 }} />
                ))}
              </div>
              <div style={{ height: 5, width: "72%", borderRadius: 3, background: "rgba(255,255,255,0.75)" }} />
              <div style={{ height: 4, width: "50%", borderRadius: 2, background: "rgba(255,255,255,0.3)" }} />
              <div
                style={{
                  height: 26, width: "78%", borderRadius: 7,
                  background: "rgba(var(--purple-500-rgb),0.55)",
                  border: "1px solid rgba(var(--purple-300-rgb),0.35)",
                  marginTop: 3,
                }}
              />
              <div style={{ height: 3, width: "90%", borderRadius: 2, background: "rgba(255,255,255,0.08)" }} />
              <div style={{ height: 3, width: "65%", borderRadius: 2, background: "rgba(255,255,255,0.08)" }} />
            </div>

            {/* Tile 2: typography specimen */}
            <div
              style={{
                background: "var(--cream)",
                padding: 20,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "0.55rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(var(--ink-rgb),0.3)" }}>
                  Display
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "3.2rem", fontWeight: 900, color: "var(--ink)", lineHeight: 1, letterSpacing: "-0.04em" }}>
                  Aa
                </p>
              </div>
              <div style={{ borderTop: "1px solid rgba(var(--ink-rgb),0.1)", paddingTop: 12 }}>
                <p style={{ fontSize: "0.55rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(var(--ink-rgb),0.3)" }}>
                  Body
                </p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.5, marginTop: 5 }}>
                  Sora × Inter
                </p>
                <p style={{ fontSize: "0.68rem", color: "rgba(var(--ink-rgb),0.45)", lineHeight: 1.5 }}>
                  tipografia que comunica.
                </p>
              </div>
            </div>

            {/* Tile 3: code art */}
            <div
              style={{
                background: "#0B0813",
                padding: 16,
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: "0.68rem",
                lineHeight: 1.85,
                overflow: "hidden",
              }}
            >
              <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.56rem", letterSpacing: "0.1em", marginBottom: 6 }}>
                // zedd.config.ts
              </p>
              <p>
                <span style={{ color: colors.purple400 }}>const </span>
                <span style={{ color: "#fff" }}>brand </span>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>= {"{"}</span>
              </p>
              <p>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>{"  "}craft: </span>
                <span style={{ color: colors.purple300 }}>"pixel-perfect"</span>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>,</span>
              </p>
              <p>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>{"  "}prazo: </span>
                <span style={{ color: colors.purple300 }}>"3–7 dias"</span>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>,</span>
              </p>
              <p>
                <span style={{ color: "rgba(255,255,255,0.35)" }}>{"  "}result: </span>
                <span style={{ color: colors.purple500 }}>✓</span>
              </p>
              <p style={{ color: "rgba(255,255,255,0.35)" }}>{"}"}</p>
            </div>

            {/* Tile 4: color palette swatches */}
            <div
              style={{
                background: "var(--ink-2)",
                padding: 18,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 9,
              }}
            >
              {palette.map(({ hex, label }) => (
                <div key={hex} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 7, background: hex, flexShrink: 0, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
                  <div>
                    <p style={{ fontFamily: "monospace", fontSize: "0.58rem", color: "rgba(255,255,255,0.28)", letterSpacing: "0.05em" }}>{hex}</p>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "0.68rem", fontWeight: 600, color: "rgba(255,255,255,0.55)" }}>{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badge flutuante */}
          <div
            className="absolute"
            style={{
              bottom: -16, right: -16,
              background: "#ffffff",
              border: "1px solid rgba(var(--purple-500-rgb),0.15)",
              borderRadius: 16,
              padding: "14px 20px",
              boxShadow: "0 8px 32px rgba(var(--purple-900-rgb),0.15)",
            }}
          >
            <strong
              style={{
                display: "block",
                fontFamily: "var(--font-display)",
                fontSize: "1.4rem",
                fontWeight: 900,
                background: "var(--grad-main)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Est. 2026
            </strong>
            <span style={{ fontSize: "0.72rem", color: "rgba(var(--ink-rgb),0.45)" }}>ZEDD</span>
          </div>
        </div>

        {/* Text */}
        <div>
          <span className="eyebrow eyebrow-dark reveal">Sobre a ZEDD</span>
          <h2
            className="reveal reveal-delay-1"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--ink)",
              marginTop: 16,
              lineHeight: 1.1,
            }}
          >
            Inovação que
            <br />
            <span
              style={{
                background: "var(--grad-main)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              impulsiona negócios
            </span>
          </h2>
          <p className="reveal reveal-delay-2" style={{ fontSize: "1.05rem", color: "rgba(var(--ink-rgb),0.6)", lineHeight: 1.8, marginTop: 20 }}>
            A ZEDD atua em tecnologia e inovação digital, oferecendo soluções inteligentes para negócios que buscam crescimento, escalabilidade e destaque no cenário nacional. Unimos estratégia, automação, análise de dados e desenvolvimento digital para gerar avanços ágeis, seguros e eficientes.
          </p>
          <p className="reveal reveal-delay-3" style={{ fontSize: "1.05rem", color: "rgba(var(--ink-rgb),0.6)", lineHeight: 1.8, marginTop: 14 }}>
            Criamos sistemas, plataformas e automações que impulsionam empresas para níveis superiores — ajudando organizações a operar com mais inteligência, produtividade e preparo para os desafios da economia atual.
          </p>

          <div
            className="reveal reveal-delay-4"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 36 }}
          >
            {perks.map((p) => (
              <div
                key={p.text}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: 16,
                  borderRadius: 12,
                  background: "rgba(var(--purple-500-rgb),0.06)",
                  border: "1px solid rgba(var(--purple-500-rgb),0.12)",
                }}
              >
                <div
                  style={{
                    width: 32, height: 32,
                    borderRadius: 8,
                    background: "rgba(var(--purple-500-rgb),0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {p.icon}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--ink)",
                    lineHeight: 1.4,
                  }}
                >
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
