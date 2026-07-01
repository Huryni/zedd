import { siteConfig } from "@/config/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "28px 24px",
        borderTop: "1px solid rgba(124,58,237,0.12)",
        background: "var(--ink)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-4 mx-auto"
        style={{ maxWidth: 1160 }}
      >
        <a
          href="#"
          className="flex items-center gap-2.5 no-underline"
        >
          <img
            src="/mutari-logo.jpg"
            alt="Mutare"
            style={{
              height: 26,
              width: 26,
              borderRadius: "50%",
              objectFit: "cover",
              opacity: 0.8,
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            mutare design studio
          </span>
        </a>

        <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.25)" }}>
          © {year} {siteConfig.client.name}. Todos os direitos reservados.
        </p>

        <div className="flex gap-5">
          {[
            ["#", "Privacidade"],
            ["#", "Termos"],
            ["#contato", "Contato"],
          ].map(([href, label]) => (
            <a
              key={label}
              href={href}
              className="footer-link no-underline transition-colors duration-200"
              style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
