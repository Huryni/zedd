export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden flex flex-col items-center justify-center text-center"
      style={{ minHeight: "100svh", padding: "120px 24px 80px" }}
    >
      {/* Gradient mesh bg */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(45,27,142,0.55) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 20%, rgba(124,58,237,0.35) 0%, transparent 55%),
            radial-gradient(ellipse 70% 60% at 50% 90%, rgba(45,27,142,0.4) 0%, transparent 60%),
            var(--ink)
          `,
        }}
      />

      {/* Animated orbs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)",
          filter: "blur(80px)",
          top: "-10%", left: "-10%",
          animation: "float1 12s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(196,181,253,0.14) 0%, transparent 70%)",
          filter: "blur(80px)",
          top: "20%", right: "-8%",
          animation: "float2 15s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(74,39,176,0.25) 0%, transparent 70%)",
          filter: "blur(80px)",
          bottom: "5%", left: "30%",
          animation: "float3 10s ease-in-out infinite",
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[2]" style={{ width: "100%", textAlign: "center" }}>
        {/* Logo */}
        <div className="flex justify-center mb-8 reveal">
          <div className="relative" style={{ width: 96, height: 96 }}>
            <div
              className="absolute rounded-full"
              style={{
                inset: -20,
                background: "radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)",
                animation: "pulse-glow 3s ease-in-out infinite",
              }}
            />
            <img
              src="/mutari-logo.jpg"
              alt="Mutare Design Studio"
              className="relative z-[1] rounded-full object-cover"
              style={{
                width: 96, height: 96,
                border: "2px solid rgba(196,181,253,0.4)",
                boxShadow:
                  "0 0 0 8px rgba(124,58,237,0.1), 0 0 60px rgba(124,58,237,0.5), 0 0 120px rgba(124,58,237,0.25)",
              }}
            />
          </div>
        </div>

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full text-xs font-semibold uppercase mb-7 reveal reveal-delay-1"
          style={{
            padding: "6px 16px",
            letterSpacing: "0.12em",
            color: "var(--purple-300)",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.3)",
          }}
        >
          <span
            className="rounded-full flex-shrink-0"
            style={{
              width: 6, height: 6,
              background: "var(--purple-400)",
              animation: "blink 2s ease-in-out infinite",
              display: "inline-block",
            }}
          />
          Design Studio &nbsp;·&nbsp; Est. 2026
        </div>

        {/* H1 */}
        <h1
          className="reveal reveal-delay-2 mx-auto mb-6"
          style={{
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            color: "#ffffff",
            lineHeight: 1.04,
            maxWidth: 900,
          }}
        >
          Presença digital que
          <br />
          <span
            style={{
              display: "block",
              background: "linear-gradient(90deg, #C4B5FD 0%, #9B6EF7 40%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            gera resultado
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="reveal reveal-delay-3 mx-auto mb-11"
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            color: "rgba(255,255,255,0.5)",
            maxWidth: 520,
            lineHeight: 1.7,
            fontWeight: 400,
          }}
        >
          Do design à entrega: landing pages, sistemas completos, identidade
          visual e muito mais para sua marca dominar o digital.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3.5 justify-center items-center reveal reveal-delay-4">
          <a
            href="#contato"
            className="inline-flex items-center gap-2.5 rounded-full font-bold no-underline transition-all duration-300 relative overflow-hidden"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1rem",
              padding: "16px 32px",
              color: "#ffffff",
              background: "var(--grad-main)",
              border: "1px solid rgba(196,181,253,0.2)",
              boxShadow: "0 4px 60px rgba(124,58,237,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Solicitar orçamento
          </a>
          <a
            href="#servicos"
            className="inline-flex items-center gap-2.5 rounded-full font-semibold no-underline transition-all duration-200"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1rem",
              padding: "15px 30px",
              color: "rgba(255,255,255,0.75)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Ver serviços
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute left-1/2 flex flex-col items-center gap-1.5"
        style={{
          bottom: 32,
          color: "rgba(255,255,255,0.25)",
          fontSize: "0.7rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          animation: "scroll-bounce 2.5s ease-in-out infinite",
        }}
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ opacity: 0.4 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
