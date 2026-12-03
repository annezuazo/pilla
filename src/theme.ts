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
  accent: string;
  /** líneas y bordes */
  line: string;
  /** texto secundario */
  mid: string;
  /** relleno suave */
  soft: string;
}

export function makeTheme(accent: string): Theme {
  return { accent, line: rgba(accent, 0.22), mid: rgba(accent, 0.58), soft: rgba(accent, 0.08) };
}

export function btn(t: Theme, variant: "primary" | "outline" = "primary"): CSSProperties {
  return {
    width: "100%",
    padding: 17,
    background: variant === "primary" ? t.accent : "transparent",
    color: variant === "primary" ? S.paper : t.accent,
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
  color: t.accent,
  width: "100%",
});

export const screenCol: CSSProperties = { flex: 1, display: "flex", flexDirection: "column", minHeight: 0 };
