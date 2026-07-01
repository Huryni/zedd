const faqs = [
  {
    q: "Quanto tempo leva para entregar uma landing page?",
    a: "Em média de 3 a 7 dias úteis dependendo da complexidade. Após o briefing você recebe uma previsão exata de entrega antes de começarmos.",
  },
  {
    q: "Vocês entregam o código-fonte do projeto?",
    a: "Sim! Todos os arquivos, código e assets são entregues a você ao final. Você fica com propriedade total de tudo o que foi criado.",
  },
  {
    q: "Como funciona o processo de criação?",
    a: "Briefing → proposta → aprovação → desenvolvimento → revisões → entrega. Você participa de cada etapa e aprova antes do próximo passo.",
  },
  {
    q: "Posso pedir alterações após a entrega?",
    a: "Sim, incluímos rodadas de revisão no escopo de cada projeto. Ajustes maiores fora do escopo acordado são orçados separadamente.",
  },
  {
    q: "Trabalham com clientes de qualquer segmento?",
    a: "Sim! Atendemos de freelancers e pequenos negócios a empresas de médio porte que querem crescer no digital com design e tecnologia de qualidade.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      style={{ padding: "120px 24px", background: "var(--ink)" }}
    >
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="text-center">
          <span className="eyebrow reveal">Dúvidas</span>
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
            Perguntas frequentes
          </h2>
        </div>

        <div style={{ maxWidth: 720, margin: "60px auto 0" }}>
          {faqs.map((item, i) => (
            <details
              key={item.q}
              className={`faq-item reveal ${i > 0 ? `reveal-delay-${i}` : ""}`}
            >
              <summary>
                {item.q}
                <span className="faq-toggle">+</span>
              </summary>
              <p
                style={{
                  padding: "0 0 24px",
                  fontSize: "0.95rem",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.75,
                  maxWidth: 600,
                }}
              >
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
