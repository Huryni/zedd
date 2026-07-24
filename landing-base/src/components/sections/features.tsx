import { cloneElement } from "react";
import { colors } from "@/config/colors";
import { CanvasRevealEffect } from "@/components/canvas-reveal-effect";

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
];

export function Features() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden"
      style={{ padding: "120px 24px", background: "var(--ink)" }}
    >
      {/* Fundo de partículas */}
      <div className="absolute inset-0">
        <CanvasRevealEffect
          animationSpeed={2}
          dotSize={3}
          opacities={[0.06, 0.06, 0.08, 0.08, 0.1, 0.1, 0.12, 0.14, 0.16, 0.2]}
        />
      </div>

      <div className="relative z-[2]" style={{ maxWidth: 1160, margin: "0 auto" }}>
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
              className={`service-card group relative flex overflow-hidden rounded-[22px] reveal reveal-delay-${(i % 3) + 1}`}
              style={{
                padding: "1.5px",
                background:
                  "linear-gradient(135deg, rgba(223,194,255,0.55), rgba(176,99,255,0.12) 35%, rgba(42,16,80,0.7) 65%, rgba(13,10,23,0.9))",
                ["--accent" as string]: s.color,
                ["--accent-tint" as string]: `color-mix(in srgb, ${s.color} 35%, #170F2A 65%)`,
              }}
            >
              {/* reflexo especular no canto, simula o brilho de vidro */}
              <div
                className="pointer-events-none absolute -top-2.5 -left-2.5 z-[2] h-8 w-8 rounded-full blur-[1px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, #ffffff, rgba(255,255,255,0.3), rgba(255,255,255,0.1), rgba(255,255,255,0) 70%)",
                }}
              />
              {/* brilho de cor que vaza através do vidro desfocado — muda para a cor do ícone no hover */}
              <div className="service-blob absolute z-0 -left-1/2 -top-1/2 h-48 w-56 opacity-40 blur-[50px]" />
              <div
                className="service-panel relative z-[1] flex w-full items-center justify-center rounded-[20.5px] p-6 backdrop-blur-xl overflow-hidden"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 0 30px rgba(255,255,255,0.02)",
                }}
              >
                {/* ícone gigante do serviço, atrás do título (embaçado + opacidade baixa) */}
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.28] blur-[2px] transition-opacity duration-500 ease-out group-hover:opacity-0"
                  style={{ color: s.color }}
                >
                  {cloneElement(s.icon, { style: { width: 168, height: 168 } })}
                </div>
                <h3
                  className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 text-center transition-all duration-500 ease-out group-hover:opacity-0 group-hover:blur-md"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  className="pointer-events-none absolute inset-0 flex items-center justify-center px-2 text-center opacity-0 blur-md transition-all duration-500 ease-out group-hover:opacity-100 group-hover:blur-none"
                  style={{
                    fontSize: "1rem",
                    color: "rgba(255,255,255,0.75)",
                    lineHeight: 1.6,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
