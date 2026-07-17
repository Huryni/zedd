const plans = [
  {
    name: "Essencial",
    tagline: "Presença digital profissional do zero.",
    price: "R$ 997",
    suffix: "– R$ 1.997",
    note: "pagamento único · entrega em até 7 dias",
    highlight: false,
    features: [
      "Landing page até 6 seções",
      "Design exclusivo responsivo (mobile + desktop)",
      "Formulário de contato (WhatsApp ou e-mail)",
      "SEO básico incluso (meta tags, performance)",
      "3 rodadas de revisão",
    ],
  },
  {
    name: "Profissional",
    tagline: "A landing completa que converte e vende.",
    price: "R$ 2.997",
    suffix: "– R$ 4.997",
    note: "pagamento único · entrega em até 14 dias",
    highlight: true,
    features: [
      "Tudo do plano Essencial",
      "Painel administrativo (login protegido)",
      "Blog, catálogo ou área de produtos",
      "Integração de pagamento (Stripe ou Mercado Pago)",
      "Funil multi-etapas ou formulário avançado",
      "Suporte técnico por 30 dias após entrega",
    ],
  },
  {
    name: "Studio",
    tagline: "Sistema ou projeto de grande escala.",
    price: "Sob consulta",
    suffix: "",
    note: "escopo definido após briefing detalhado",
    highlight: false,
    features: [
      "Tudo do plano Profissional",
      "Sistema web completo sob medida",
      "Identidade visual incluída (logo + brandbook)",
      "Automações e integrações personalizadas",
      "Multilíngue e internacionalização",
      "Suporte dedicado e roadmap contínuo",
    ],
  },
];

const CheckIcon = () => (
  <svg
    width="16" height="16"
    fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
    style={{ color: "var(--purple-300)", flexShrink: 0, marginTop: 2 }}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export function Pricing() {
  return (
    <section id="pricing" style={{ padding: "120px 24px", background: "var(--ink)" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="text-center mb-16">
          <span className="eyebrow reveal">Planos</span>
          <h2
            className="reveal reveal-delay-1"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginTop: 16,
            }}
          >
            Investimento transparente
          </h2>
          <p
            className="reveal reveal-delay-2 mx-auto"
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.45)",
              maxWidth: 480,
              margin: "14px auto 0",
              lineHeight: 1.7,
            }}
          >
            Preço fixo, escopo claro, entrega garantida. Sem surpresas.
          </p>
        </div>

        <div className="pricing-grid-responsive" style={{ display: "grid", gap: 20 }}>
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`pricing-dark-card reveal reveal-delay-${i + 1} ${plan.highlight ? "pricing-dark-card-highlight" : ""}`}
            >
              {plan.highlight && (
                <div
                  className="inline-flex items-center gap-1.5 rounded-full mb-4"
                  style={{
                    padding: "4px 12px",
                    background: "rgba(var(--purple-300-rgb),0.15)",
                    border: "1px solid rgba(var(--purple-300-rgb),0.25)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--purple-200)",
                  }}
                >
                  ★ Mais escolhido
                </div>
              )}

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.3rem",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: 6,
                }}
              >
                {plan.name}
              </h3>
              <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>
                {plan.tagline}
              </p>

              <div style={{ marginTop: 24 }}>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 900,
                    lineHeight: 1,
                    ...(plan.highlight
                      ? {
                          fontSize: "2rem",
                          background: "var(--grad-main)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : { fontSize: "1.8rem", color: "#ffffff" }),
                  }}
                >
                  {plan.price}
                  {plan.suffix && (
                    <span style={{ fontSize: "1rem", fontWeight: 600, opacity: 0.5 }}>
                      {" "}{plan.suffix}
                    </span>
                  )}
                </p>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.28)", marginTop: 6 }}>
                  {plan.note}
                </p>
              </div>

              <ul style={{ marginTop: 24, flex: 1, display: "flex", flexDirection: "column", gap: 11 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.875rem", color: "rgba(255,255,255,0.6)" }}>
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full font-bold no-underline transition-all duration-200 mt-8"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  padding: "14px 24px",
                  width: "100%",
                  ...(plan.highlight
                    ? {
                        background: "var(--color-tertiary)",
                        color: "var(--ink)",
                        border: "none",
                        boxShadow: "0 4px 30px rgba(var(--tertiary-rgb),0.4)",
                      }
                    : {
                        background: "rgba(255,255,255,0.05)",
                        color: "rgba(255,255,255,0.75)",
                        border: "1px solid rgba(var(--purple-500-rgb),0.3)",
                      }),
                }}
              >
                {plan.price === "Sob consulta" ? "Solicitar briefing" : `Quero o ${plan.name}`}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
