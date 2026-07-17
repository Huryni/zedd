import { colors } from "@/config/colors";

export function Cta() {
  return (
    <section
      id="contato"
      style={{ padding: "120px 24px", background: "var(--ink)", position: "relative", overflow: "hidden" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div
          className="reveal"
          style={{
            position: "relative",
            borderRadius: 32,
            overflow: "hidden",
            padding: "80px 60px",
            textAlign: "center",
            background: `linear-gradient(135deg, ${colors.ink3} 0%, ${colors.purple900} 40%, ${colors.purple700} 70%, ${colors.purple500} 100%)`,
            border: "1px solid rgba(var(--purple-300-rgb),0.2)",
            boxShadow: "0 0 120px rgba(var(--purple-500-rgb),0.3), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        >
          {/* Deco orbs */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 300, height: 300,
              background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
              top: -80, right: -60,
            }}
          />
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 200, height: 200,
              background: "radial-gradient(circle, rgba(var(--purple-300-rgb),0.08) 0%, transparent 70%)",
              bottom: -60, left: -40,
            }}
          />
          {/* Top sheen */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: "-50%", left: "-50%",
              width: "200%", height: "200%",
              background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,255,255,0.07) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-[1]">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full mb-7"
              style={{
                padding: "6px 16px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--purple-200)",
              }}
            >
              <span
                style={{
                  width: 6, height: 6,
                  borderRadius: "50%",
                  background: colors.purple300,
                  flexShrink: 0,
                  display: "inline-block",
                }}
              />
              Entre em contato
            </div>

            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: 16,
                lineHeight: 1.08,
              }}
            >
              Pronto para acelerar
              <br />
              o seu negócio?
            </h2>

            <p
              className="mx-auto"
              style={{
                fontSize: "1.1rem",
                color: "rgba(var(--purple-300-rgb),0.7)",
                maxWidth: 460,
                marginBottom: 44,
                lineHeight: 1.65,
              }}
            >
              Entre em contato agora e vamos conversar sobre o seu projeto.
              Respondo em até 24h.
            </p>

            <div className="flex flex-wrap gap-3.5 justify-center mb-9">
              <a
                href="https://wa.me/5500000000000"
                className="inline-flex items-center gap-2.5 rounded-full font-bold no-underline transition-all duration-200"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1rem",
                  padding: "16px 32px",
                  color: "var(--ink)",
                  background: "var(--color-tertiary)",
                  boxShadow: "0 4px 30px rgba(var(--tertiary-rgb),0.35), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href="mailto:contato@zedd.com.br"
                className="inline-flex items-center gap-2.5 rounded-full font-semibold no-underline transition-all duration-200"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1rem",
                  padding: "15px 30px",
                  color: "rgba(255,255,255,0.8)",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                E-mail
              </a>
            </div>

            <div className="flex items-center justify-center gap-2" style={{ fontSize: "0.85rem" }}>
              {["Instagram", "LinkedIn", "GitHub"].map((label, i) => (
                <span key={label} className="flex items-center gap-2">
                  {i > 0 && <span style={{ color: "rgba(var(--purple-500-rgb),0.4)" }}>·</span>}
                  <a
                    href="#"
                    className="no-underline transition-all duration-200"
                    style={{
                      color: "rgba(var(--purple-300-rgb),0.55)",
                      padding: "4px 10px",
                      borderRadius: 100,
                    }}
                  >
                    {label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
