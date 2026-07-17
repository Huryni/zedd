"use client";

import { useRef } from "react";
import { CanvasRevealEffect } from "@/components/canvas-reveal-effect";

export function Hero() {
  const mouseRef = useRef({ x: -1, y: -1 });

  return (
    <section
      id="hero"
      className="relative overflow-hidden flex flex-col items-center justify-center text-center"
      style={{ minHeight: "100svh", padding: "120px 24px 80px" }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current.x = (e.clientX - rect.left) / rect.width;
        mouseRef.current.y = (e.clientY - rect.top) / rect.height;
      }}
      onPointerLeave={() => {
        mouseRef.current.x = -1;
        mouseRef.current.y = -1;
      }}
    >
      {/* Animated dot-matrix bg */}
      <div className="absolute inset-0">
        <CanvasRevealEffect
          animationSpeed={3}
          dotSize={4}
          opacities={[0.35, 0.35, 0.4, 0.45, 0.55, 0.6, 0.7, 0.75, 0.85, 1]}
          mouseRef={mouseRef}
          words={["Estratégia", "Automação", "Dados"]}
          wordDuration={3.5}
        />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(var(--purple-500-rgb),0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--purple-500-rgb),0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-[2]" style={{ width: "100%", textAlign: "center" }}>
        {/* Logo */}
        <div className="flex justify-center items-center gap-3 mb-8 reveal">
          <img
            src="/zedd-logo.png"
            alt="ZEDD"
            style={{
              width: 120, height: 120,
              objectFit: "contain",
              filter: "brightness(0) invert(1)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "4rem",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            ZEDD
          </span>
        </div>

      </div>

      {/* Scroll cue */}
      <div
        className="absolute left-1/2 flex flex-col items-center gap-1.5 z-[2]"
        style={{
          bottom: 32,
          color: "rgba(255,255,255,0.7)",
          fontSize: "0.7rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          animation: "scroll-bounce 2.5s ease-in-out infinite",
        }}
      >
        <div style={{ position: "relative", width: 32, height: 22 }}>
          {[
            [6.7, 12], [9.8, 15.1], [12.9, 18.2], [16, 21.3],
            [19.1, 18.2], [22.2, 15.1], [25.3, 12],
          ].map(([x, y], i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                left: x - 2.5,
                top: y - 2.5,
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "rgba(var(--purple-300-rgb),0.9)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
