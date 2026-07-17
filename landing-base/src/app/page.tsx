import Link from "next/link";
import { colors } from "@/config/colors";

const tiers = [
  {
    href: "/basic",
    name: "Basic",
    badge: "Tier 1",
    tagline: "Landing page limpa e direta.",
    desc: "Hero impactante + serviços + FAQ + CTA. A versão essencial da ZEDD, ideal para apresentações rápidas.",
    sections: ["Hero", "Serviços", "FAQ", "CTA", "Footer"],
    highlight: false,
  },
  {
    href: "/medium",
    name: "Medium",
    badge: "Tier 2",
    tagline: "Conteúdo completo + prova social.",
    desc: "Tudo do Basic com stats de credibilidade e seção sobre detalhada com diferenciais da ZEDD.",
    sections: ["Hero", "Serviços", "Stats", "Sobre", "FAQ", "CTA", "Footer"],
    highlight: true,
  },
  {
    href: "/hyper",
    name: "Hyper",
    badge: "Tier 3",
    tagline: "Experiência máxima, conversão total.",
    desc: "A landing completa: depoimentos de clientes, tabela de planos e todas as seções para fechar qualquer venda.",
    sections: ["Hero", "Serviços", "Stats", "Sobre", "Depoimentos", "FAQ", "Planos", "CTA", "Footer"],
    highlight: false,
  },
];

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(var(--purple-900-rgb),0.45) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 80%, rgba(var(--purple-500-rgb),0.25) 0%, transparent 55%),
            var(--ink)
          `,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(var(--purple-500-rgb),0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--purple-500-rgb),0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      <div className="relative z-[2] w-full" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 rounded-full mb-6"
            style={{
              padding: "6px 16px",
              background: "rgba(var(--purple-500-rgb),0.12)",
              border: "1px solid rgba(var(--purple-500-rgb),0.3)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--purple-300)",
            }}
          >
            <span
              style={{
                width: 18, height: 18,
                borderRadius: "50%",
                background: "var(--cream)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img
                src="/zedd-logo.png"
                alt="ZEDD"
                style={{ width: 11, height: 11, objectFit: "contain" }}
              />
            </span>
            ZEDD
          </div>
          <h1
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              lineHeight: 1.08,
              marginBottom: 16,
            }}
          >
            Escolha o nível da
            <br />
            <span
              style={{
                background: `linear-gradient(90deg, ${colors.purple300} 0%, ${colors.purple400} 40%, ${colors.purple500} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              sua landing page
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.45)",
              maxWidth: 500,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Visualize a landing da ZEDD em 3 níveis diferentes de complexidade e seções.
          </p>
        </div>

        {/* Tier cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="max-lg:!grid-cols-1 max-lg:!max-w-md mx-auto"
        >
          {tiers.map((tier) => (
            <div
              key={tier.href}
              style={{
                borderRadius: 24,
                padding: "36px 30px",
                position: "relative",
                overflow: "hidden",
                ...(tier.highlight
                  ? {
                      background: "linear-gradient(135deg, rgba(var(--purple-700-rgb),0.4) 0%, rgba(var(--purple-500-rgb),0.25) 100%)",
                      border: "1px solid rgba(var(--purple-500-rgb),0.5)",
                      boxShadow: "0 0 60px rgba(var(--purple-500-rgb),0.2)",
                    }
                  : {
                      background: "rgba(255,255,255,0.025)",
                      border: "1px solid rgba(var(--purple-500-rgb),0.15)",
                    }),
              }}
            >
              {tier.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: 1,
                    background: "linear-gradient(90deg, transparent, rgba(var(--purple-300-rgb),0.4), transparent)",
                  }}
                />
              )}

              <span
                style={{
                  display: "inline-block",
                  padding: "4px 12px",
                  borderRadius: 100,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--purple-300)",
                  background: "rgba(var(--purple-500-rgb),0.15)",
                  border: "1px solid rgba(var(--purple-500-rgb),0.25)",
                  marginBottom: 16,
                }}
              >
                {tier.badge}
              </span>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.8rem",
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: "-0.02em",
                  marginBottom: 8,
                }}
              >
                {tier.name}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "var(--purple-300)",
                  marginBottom: 12,
                }}
              >
                {tier.tagline}
              </p>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.65,
                  marginBottom: 24,
                }}
              >
                {tier.desc}
              </p>

              <div style={{ marginBottom: 28 }}>
                <p
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    marginBottom: 10,
                  }}
                >
                  Seções incluídas
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {tier.sections.map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: "3px 10px",
                        borderRadius: 100,
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        color: "rgba(255,255,255,0.55)",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(var(--purple-500-rgb),0.15)",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={tier.href}
                className="flex items-center justify-center gap-2 w-full rounded-full font-bold no-underline transition-all duration-200"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  padding: "14px 24px",
                  ...(tier.highlight
                    ? {
                        background: "var(--color-tertiary)",
                        color: "var(--ink)",
                        boxShadow: "0 4px 30px rgba(var(--tertiary-rgb),0.4)",
                      }
                    : {
                        background: "rgba(255,255,255,0.05)",
                        color: "rgba(255,255,255,0.8)",
                        border: "1px solid rgba(var(--purple-500-rgb),0.3)",
                      }),
                }}
              >
                Ver {tier.name} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
