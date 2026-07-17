const testimonials = [
  {
    quote:
      "A ZEDD transformou completamente nossa operação digital. O sistema entregue foi muito além do que esperávamos — nossa produtividade cresceu de verdade.",
    author: "Rafael Mendes",
    role: "CEO, Startify",
  },
  {
    quote:
      "Profissionalismo do início ao fim. Entregaram antes do prazo, comunicação impecável e o resultado é visualmente incrível.",
    author: "Ana Beatriz",
    role: "Fundadora, Studio AB",
  },
  {
    quote:
      "Investimos no plano completo e foi a melhor decisão do ano. O sistema integrado com pagamentos mudou o nosso negócio.",
    author: "Carlos Eduardo",
    role: "Diretor, EduTech Brasil",
  },
  {
    quote:
      "Tecnologia sólida, comunicação clara e entrega impecável. A ZEDD entende que estratégia e execução andam juntas.",
    author: "Larissa Fonseca",
    role: "Head de Marketing, Nubia",
  },
];

const StarIcon = () => (
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ color: "var(--purple-400)" }}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export function Testimonials() {
  return (
    <section
      style={{ padding: "120px 24px", background: "var(--ink-2)" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="text-center mb-16">
          <span className="eyebrow reveal">Depoimentos</span>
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
            O que dizem os clientes
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 20,
          }}
          className="max-md:!grid-cols-1"
        >
          {testimonials.map((t, i) => (
            <blockquote
              key={t.author}
              className={`testimonial-card reveal ${i > 0 ? `reveal-delay-${i}` : ""}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} />
                ))}
              </div>
              <p
                style={{
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5">
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    color: "#ffffff",
                  }}
                >
                  {t.author}
                </p>
                <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", marginTop: 2 }}>
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
