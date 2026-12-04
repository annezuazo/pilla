import type { CSSProperties } from "react";

export const S = {
  /** crema: texto claro y fondo del modo claro */
  paper: "#f7f3ec",
  font: "'Archivo', -apple-system, system-ui, sans-serif",
  grotesk: "'Space Grotesk', -apple-system, system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
} as const;

export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export type Mode = "dark" | "light";

const MODES = {
  dark: { bg: "#17110f", card: "#221a17", raised: "#2b221e", skel1: "#251d1a", skel2: "#332924", map: "#1f1815", mapLine: "rgba(247,243,236,.05)" },
  light: { bg: "#f4efe6", card: "#faf7f1", raised: "#ffffff", skel1: "#ede8df", skel2: "#f7f3ec", map: "#e8e3da", mapLine: "rgba(20,19,15,.055)" },
} as const;

export interface Theme {
  mode: Mode;
  /** fondo de la app */
  bg: string;
  /** campos y tarjetas */
  card: string;
  /** hojas y paneles que flotan por encima */
  raised: string;
  skel1: string;
  skel2: string;
  map: string;
  mapLine: string;
  /** color de marca: fondos, botones, logo, tarjetas */
  accent: string;
  /** color para textos sobre el fondo */
  ink: string;
  /** texto encima de un fondo de color de marca */
  onAccent: string;
  /** texto encima de una etiqueta crema */
  onPaper: string;
  /** líneas y bordes */
  line: string;
  /** texto secundario */
  mid: string;
  /** relleno suave */
  soft: string;
}

// ─── Contraste (WCAG) ───────────────────────────────────────────────────────
const rgb = (hex: string) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (c: number[]) => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
function lum(hex: string) {
  const [r, g, b] = rgb(hex).map(v => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
/** Oscurece (o aclara) el color hasta que se lea bien sobre el fondo */
function adjust(color: string, bg: string, min: number, toward: "black" | "white") {
  const c = rgb(color);
  for (let k = 0; k <= 1; k += 0.04) {
    const hex = toHex(c.map(v => (toward === "black" ? v * (1 - k) : v + (255 - v) * k)));
    if (contrast(hex, bg) >= min) return hex;
  }
  return toward === "black" ? "#2a1a1a" : "#f7f3ec";
}

const DARK_ON = "#1c090d";

export function makeTheme(accent: string, mode: Mode = "dark"): Theme {
  const m = MODES[mode];
  // En oscuro, los colores muy apagados se aclaran un poco para que se vean los botones
  const fill = mode === "dark" ? adjust(accent, m.bg, 3, "white") : accent;
  // Texto: crema en oscuro; en claro, el color de marca oscurecido hasta leerse bien
  const ink = mode === "dark" ? S.paper : adjust(accent, m.bg, 4.6, "black");
  const onAccent = contrast(S.paper, fill) >= 4 ? S.paper : DARK_ON;
  return {
    mode, ...m, accent: fill, ink, onAccent, onPaper: mode === "dark" ? adjust(fill, S.paper, 4.6, "black") : ink,
    line: rgba(ink, mode === "dark" ? 0.13 : 0.22),
    mid: rgba(ink, mode === "dark" ? 0.6 : 0.62),
    soft: rgba(fill, mode === "dark" ? 0.16 : 0.1),
  };
}

export function btn(t: Theme, variant: "primary" | "outline" = "primary"): CSSProperties {
  return {
    width: "100%",
    padding: 17,
    background: variant === "primary" ? t.accent : "transparent",
    color: variant === "primary" ? t.onAccent : t.ink,
    border: variant === "primary" ? "none" : `1px solid ${t.line}`,
    borderRadius: 14,
    font: `700 15px ${S.grotesk}`,
    letterSpacing: ".01em",
    textAlign: "center",
    cursor: "pointer",
  };
}

export const label = (t: Theme): CSSProperties => ({
  font: `600 10px ${S.mono}`,
  letterSpacing: ".14em",
  color: t.mid,
});

export const inputStyle = (t: Theme): CSSProperties => ({
  flex: 1,
  minWidth: 0,
  background: "transparent",
  border: "none",
  outline: "none",
  font: `400 16px ${S.font}`,
  color: t.ink,
  width: "100%",
});

export const screenCol: CSSProperties = { flex: 1, display: "flex", flexDirection: "column", minHeight: 0 };
