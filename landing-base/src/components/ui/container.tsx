import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Wrapper de largura máxima + padding lateral responsivo.
 * Toda seção deve envolver seu conteúdo com <Container> para manter
 * o alinhamento consistente entre seções diferentes.
 */
export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-6 md:px-8", className)}
      {...props}
    />
  );
}
