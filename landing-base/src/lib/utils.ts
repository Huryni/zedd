import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classes condicionais (clsx) e resolve conflitos do Tailwind
 * (twMerge). Usar sempre que um componente aceitar `className` por fora.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
