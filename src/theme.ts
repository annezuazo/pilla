import type { CSSProperties } from "react";

export const S = {
  bg: "#f4efe6",
  card: "#faf7f1",
  paper: "#f7f3ec",
  font: "'Archivo', -apple-system, system-ui, sans-serif",
  grotesk: "'Space Grotesk', -apple-system, system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
} as const;

export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export interface Theme {
  /** color de marca: fondos, botones, logo, tarjetas */
  accent: string;
  /** versión legible del color para textos sobre el fondo crema */
  ink: string;
  /** texto encima de un fondo de color de marca */
  onAccent: string;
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
/** Oscurece el color hasta que se lea bien sobre el fondo (mínimo 4.6:1) */
function readableOn(color: string, bg: string) {
  const c = rgb(color);
  for (let k = 0; k <= 1; k += 0.04) {
    const hex = toHex(c.map(v => v * (1 - k)));
    if (contrast(hex, bg) >= 4.6) return hex;
  }
  return "#2a1a1a";
}

const DARK_ON = "#1c090d";

export function makeTheme(accent: string): Theme {
  const ink = readableOn(accent, S.bg);
  const onAccent = contrast(S.paper, accent) >= 4 ? S.paper : DARK_ON;
  return { accent, ink, onAccent, line: rgba(ink, 0.22), mid: rgba(ink, 0.62), soft: rgba(accent, 0.1) };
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
