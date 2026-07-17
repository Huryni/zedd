"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const closeMobile = () => setMenuOpen(false);

  const navLinks: [string, string][] = [
    ["#servicos", "Serviços"],
    ["#sobre", "Sobre"],
    ["#faq", "FAQ"],
    ["#contato", "Contato"],
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] flex items-center px-6 transition-all duration-300"
        style={{
          height: 68,
          ...(scrolled
            ? {
                background: "rgba(var(--ink-rgb), 0.85)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                borderBottom: "1px solid rgba(var(--purple-500-rgb), 0.18)",
              }
            : {}),
        }}
      >
        <div className="flex items-center justify-between w-full max-w-[1160px] mx-auto">
          <a href="#" className="flex items-center gap-2.5 no-underline">
            <span
              style={{
                height: 34,
                width: 34,
                borderRadius: "50%",
                background: "var(--cream)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow:
                  "0 0 0 1px rgba(var(--purple-300-rgb),0.3), 0 0 16px rgba(var(--purple-500-rgb),0.35)",
              }}
            >
              <img
                src="/zedd-logo.png"
                alt="ZEDD"
                style={{ height: 20, width: 20, objectFit: "contain" }}
              />
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "#ffffff",
                letterSpacing: "0.02em",
              }}
            >
              ZEDD
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-9 list-none m-0 p-0">
            {navLinks.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative no-underline transition-colors duration-200 group"
                  style={{ fontSize: "0.875rem", fontWeight: 500, color: "rgba(255,255,255,0.6)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                >
                  {label}
                  <span
                    className="absolute left-0 w-0 group-hover:w-full transition-all duration-200"
                    style={{
                      bottom: -3,
                      height: "1.5px",
                      background: "var(--purple-400)",
                      borderRadius: 2,
                    }}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contato"
            className="hidden md:inline-flex items-center gap-2 no-underline transition-colors duration-500 relative overflow-hidden group"
            style={{
              padding: "10px 22px",
              borderRadius: 100,
              fontFamily: "var(--font-display)",
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.7)",
            }}
          >
            <span
              className="absolute inset-y-0 left-0 w-0 group-hover:w-full transition-all duration-500"
              style={{ background: "var(--color-tertiary)" }}
            />
            <span className="relative z-[1] transition-colors duration-500 group-hover:text-[var(--ink)]">
              Solicitar orçamento
            </span>
          </a>

          <button
            className="flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block transition-all duration-300"
                style={{
                  width: 22,
                  height: 2,
                  background: "#ffffff",
                  borderRadius: 2,
                  ...(menuOpen && i === 0
                    ? { transform: "translateY(7px) rotate(45deg)" }
                    : menuOpen && i === 1
                    ? { opacity: 0 }
                    : menuOpen && i === 2
                    ? { transform: "translateY(-7px) rotate(-45deg)" }
                    : {}),
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          className="fixed left-0 right-0 z-[99] flex flex-col gap-1 px-6"
          style={{
            top: 68,
            paddingTop: 20,
            paddingBottom: 28,
            background: "rgba(var(--ink-rgb), 0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(var(--purple-500-rgb), 0.2)",
          }}
        >
          {navLinks.slice(0, 3).map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={closeMobile}
              className="py-3 no-underline transition-colors duration-200"
              style={{
                borderBottom: "1px solid rgba(var(--purple-500-rgb),0.1)",
                fontFamily: "var(--font-display)",
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={closeMobile}
            className="py-3 no-underline"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.05rem",
              fontWeight: 600,
              color: "var(--purple-300)",
            }}
          >
            Solicitar orçamento →
          </a>
        </div>
      )}
    </>
  );
}
