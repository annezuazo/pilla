// Pinta el icono de PILLA en el color de acento elegido y lo aplica a:
//  - la pestaña del navegador (favicon): solo el cuadrado torcido, sin fondo
//  - el icono de "Añadir a pantalla de inicio" del iPhone (apple-touch-icon)
// Nota: una vez instalada, el icono de la pantalla de inicio lo fija el sistema
// y no puede cambiar solo. En iPhone se puede volver a añadir con el color nuevo.

const PAPER = "#f7f3ec";

/** SVG del cuadrado torcido con el %, fondo transparente */
export function logoSvg(accent: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="rotate(-7 32 32)"><rect x="6" y="6" width="52" height="52" rx="15" fill="${accent}"/><text x="32" y="44.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="34" fill="${PAPER}">%</text></g></svg>`;
}

/** PNG cuadrado lleno del color (iOS rellena de negro lo transparente) */
function touchIconPng(accent: string, size = 180) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return null;
  g.fillStyle = accent;
  g.fillRect(0, 0, size, size);
  g.translate(size / 2, size / 2);
  g.rotate((-7 * Math.PI) / 180);
  g.fillStyle = PAPER;
  g.font = `700 ${Math.round(size * 0.56)}px Arial, Helvetica, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("%", 0, size * 0.03);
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

export function applyAppIcon(accent: string) {
  try {
    setLink("icon", "data:image/svg+xml," + encodeURIComponent(logoSvg(accent)), "image/svg+xml");
    const png = touchIconPng(accent);
    if (png) setLink("apple-touch-icon", png);
  } catch {
    /* sin canvas: se quedan los iconos por defecto */
  }
}
