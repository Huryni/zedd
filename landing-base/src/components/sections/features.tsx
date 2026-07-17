import { colors } from "@/config/colors";

const services = [
  {
    color: colors.purple400,
    bgColor: "rgba(var(--purple-500-rgb),0.15)",
    borderColor: "rgba(var(--purple-500-rgb),0.25)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Landing Pages",
    desc: "Páginas de alta conversão para capturar leads, vender produtos e apresentar sua marca com impacto visual profissional.",
    featured: false,
  },
  {
    color: "#60A5FA",
    bgColor: "rgba(59,130,246,0.12)",
    borderColor: "rgba(59,130,246,0.2)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Sistemas Completos",
    desc: "Plataformas, dashboards e aplicações web sob medida — do backend ao front, do zero à produção.",
    featured: false,
  },
  {
    color: "#F472B6",
    bgColor: "rgba(236,72,153,0.12)",
    borderColor: "rgba(236,72,153,0.2)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "Design & UI",
    desc: "Interfaces bonitas, intuitivas e modernas que encantam usuários e convertem visitas em clientes reais.",
    featured: false,
  },
  {
    color: "#FBBF24",
    bgColor: "rgba(245,158,11,0.12)",
    borderColor: "rgba(245,158,11,0.2)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Identidade Visual",
    desc: "Logo, paletas, tipografia e brandbook completo para sua marca ter presença profissional e coesa em todos os canais.",
    featured: false,
  },
  {
    color: "#34D399",
    bgColor: "rgba(16,185,129,0.12)",
    borderColor: "rgba(16,185,129,0.2)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.845v6.31a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: "Edição de Vídeo",
    desc: "Reels, vídeos institucionais, motion e edições para redes sociais que geram engajamento real e alcance orgânico.",
    featured: false,
  },
  {
    color: colors.purple300,
    bgColor: "rgba(var(--purple-300-rgb),0.12)",
    borderColor: "rgba(var(--purple-300-rgb),0.2)",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24" style={{ width: 24, height: 24 }}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "E muito mais…",
    desc: "Social media, automações, SEO, criação de conteúdo e consultoria estratégica para seu negócio crescer no digital.",
    featured: true,
  },
];

export function Features() {
  return (
    <section
      id="servicos"
      style={{ padding: "120px 24px", background: "var(--ink)" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="text-center mb-[72px]">
          <span className="eyebrow reveal">Serviços</span>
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
            O que entregamos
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
            Soluções digitais completas para você conquistar mais clientes e crescer no online.
          </p>
        </div>

        <div className="services-grid-responsive" style={{ display: "grid", gap: 16 }}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`service-card reveal reveal-delay-${(i % 3) + 1} ${s.featured ? "service-card-featured" : ""}`}
            >
              <div
                className="service-icon-wrap"
                style={{
                  background: s.bgColor,
                  borderColor: s.borderColor,
                  color: s.color,
                }}
              >
                <span style={{ color: s.color }}>{s.icon}</span>
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: 10,
                  letterSpacing: "-0.01em",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: s.featured ? "rgba(var(--purple-300-rgb),0.65)" : "rgba(255,255,255,0.45)",
                  lineHeight: 1.7,
                }}
              >
                {s.desc}
              </p>
              {s.featured && (
                <a
                  href="#contato"
                  className="inline-flex items-center gap-1.5 no-underline transition-all duration-200"
                  style={{
                    marginTop: 20,
                    fontFamily: "var(--font-display)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--purple-300)",
                  }}
                >
                  Conversar sobre seu projeto <span>→</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
