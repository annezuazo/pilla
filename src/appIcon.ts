// Pinta el icono de PILLA en el color elegido y lo aplica a:
//  - la pestaña del navegador (favicon): el cuadrado torcido, sin fondo
//  - el icono de "Añadir a pantalla de inicio" del iPhone (apple-touch-icon)
// El móvil recorta los iconos en un cuadrado redondeado y no admite transparencia,
// así que el icono lleva fondo y el cuadrado torcido va dentro, como el logo de la web.
// Una vez instalada, el icono lo fija el sistema: para cambiarlo hay que volver a añadirla.

import type { Mode } from "./theme";

const PAPER = "#f7f3ec";
const NIGHT = "#17110f";
const CREAM = "#f4efe6";

/** SVG del cuadrado torcido con el %, fondo transparente */
export function logoSvg(accent: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="rotate(-7 32 32)"><rect x="6" y="6" width="52" height="52" rx="15" fill="${accent}"/><text x="32" y="44.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" fill="${PAPER}">%</text></g></svg>`;
}

/** Icono cuadrado: fondo del modo y el cuadrado torcido con brillo en el centro */
function touchIconPng(accent: string, mode: Mode, size = 180) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return null;
  g.fillStyle = mode === "dark" ? NIGHT : CREAM;
  g.fillRect(0, 0, size, size);
  const tile = size * 0.62, r = tile * 0.29;
  g.translate(size / 2, size / 2);
  g.rotate((-7 * Math.PI) / 180);
  if (mode === "dark") { g.shadowColor = accent; g.shadowBlur = size * 0.12; }
  g.fillStyle = accent;
  g.beginPath();
  g.roundRect(-tile / 2, -tile / 2, tile, tile, r);
  g.fill();
  g.shadowBlur = 0;
  g.fillStyle = PAPER;
  g.font = `700 ${Math.round(tile * 0.58)}px Arial, Helvetica, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("%", 0, tile * 0.04);
  return c.toDataURL("image/png");
}

function setLink(rel: string, href: string, type?: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  if (type) el.type = type;
  el.href = href;
}

export function applyAppIcon(accent: string, mode: Mode = "dark") {
  try {
    setLink("icon", "data:image/svg+xml," + encodeURIComponent(logoSvg(accent)), "image/svg+xml");
    const png = touchIconPng(accent, mode);
    if (png) setLink("apple-touch-icon", png);
  } catch {
    /* sin canvas: se quedan los iconos por defecto */
  }
}
