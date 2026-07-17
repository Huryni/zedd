/**
 * Cores globais da ZEDD — espelha src/app/colors.css.
 *
 * Este arquivo existe para os poucos lugares em JS/TS que precisam do
 * valor bruto (arrays de paleta, cores de ícones, cálculo de rgba em
 * runtime). Para estilos CSS normais, prefira as variáveis definidas
 * em colors.css (`var(--purple-500)`, `var(--purple-500-rgb)` etc.) —
 * elas já respondem a mudanças de tema em runtime, este arquivo não.
 *
 * Ao trocar uma cor da marca, atualize os dois arquivos juntos.
 */

export const colors = {
  ink: "#0D0A17",
  ink2: "#170F2A",
  ink3: "#2A1050",

  purple900: "#390067",
  purple700: "#5C1C96",
  purple500: "#B063FF",
  purple400: "#C081FF",
  purple300: "#D0A3FF",
  purple200: "#DFC2FF",
  purple100: "#EDDDFF",
  purple50: "#F7F1FF",

  cream: "#F1F0EC",
  white: "#FFFFFF",

  tertiary: "#3ECF8E",
} as const;

export const gradients = {
  main: `linear-gradient(135deg, ${colors.purple900} 0%, ${colors.purple500} 55%, ${colors.purple300} 100%)`,
  dark: `linear-gradient(135deg, ${colors.ink} 0%, ${colors.ink3} 50%, ${colors.purple900} 100%)`,
} as const;

/** "#RRGGBB" -> "R,G,B" */
function hexToRgbTriplet(hex: string): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

/** Ex: withAlpha(colors.purple500, 0.4) -> "rgba(176,99,255,0.4)" */
export function withAlpha(hex: string, alpha: number): string {
  return `rgba(${hexToRgbTriplet(hex)},${alpha})`;
}
