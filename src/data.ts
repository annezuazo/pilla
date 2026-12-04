// Datos de ejemplo. Cuando haya backend, todo esto vendrá de la API.

export type Screen =
  | "login" | "registro"
  | "bienvenida" | "onboarding2" | "onboarding"
  | "inicio" | "chollazos" | "detalle"
  | "tiendas" | "buscador" | "avisos"
  | "ajustes" | "francotirador" | "mapa";

export interface Deal {
  id: string;
  store: string;
  cat: string;
  head: string;
  off: number;
  ends: string;
  window: string;
  score: number;
  from: string | null;
  now: string | null;
  start: string;
  end: string;
  progress: number;
  hasPrice: boolean;
  tags?: string;
  usual?: string;
  histMin?: string;
  near?: boolean;
  nearLabel?: string;
}

export interface Store {
  name: string;
  cat: string;
  info: string;
  off: string;
  follow: boolean;
}

export interface MapStore {
  name: string;
  initial: string;
  top: string;
  left: string;
  off: string;
  desc: string;
  addr: string;
}

export const PALETTE = [
  { name: "Rosa", hex: "#ff3d57" },
  { name: "Granate", hex: "#6a1f2b" },
  { name: "Azul", hex: "#23436e" },
  { name: "Verde", hex: "#235a3a" },
  { name: "Morado", hex: "#4a2a6a" },
  { name: "Teja", hex: "#9a4521" },
  { name: "Grafito", hex: "#2c2c2a" },
];

const HIST_DATA: Record<string, { usual: string; histMin: string; near: boolean; lbl: string }> = {
  Prozis: { usual: "39,90 €", histMin: "15,96 €", near: true, lbl: "✓ EN SU MÍNIMO HISTÓRICO" },
  Gymshark: { usual: "45,00 €", histMin: "21,00 €", near: true, lbl: "A 1,50 € DEL MÍNIMO" },
  Nike: { usual: "110 €", histMin: "68 €", near: false, lbl: "POR ENCIMA DEL MÍNIMO (mín. 68 €)" },
  Myprotein: { usual: "27,99 €", histMin: "15,49 €", near: true, lbl: "A 1 € DEL MÍNIMO" },
  "Under Armour": { usual: "115 €", histMin: "66 €", near: false, lbl: "POR ENCIMA DEL MÍNIMO (mín. 66 €)" },
};

function enrich(d: Deal): Deal {
  const h = HIST_DATA[d.store] ?? { usual: d.from ?? "—", histMin: d.now ?? "—", near: true, lbl: "✓ MUY CERCA DEL MÍNIMO" };
  return { ...d, usual: h.usual, histMin: h.histMin, near: h.near, nearLabel: h.lbl };
}

export const DEALS: Deal[] = ([
  { id: "prozis", store: "Prozis", cat: "Nutrición", head: "Liquidación de stock", off: 60, ends: "Acaba en 1 día", window: "18–24 jun", score: 95, from: "39,90 €", now: "15,96 €", start: "18 jun", end: "24 jun", progress: 84, hasPrice: true, tags: "suplementos proteína" },
  { id: "gymshark", store: "Gymshark", cat: "Deporte", head: "Summer Sale", off: 50, ends: "Quedan 7 días", window: "20–30 jun", score: 92, from: "45,00 €", now: "22,50 €", start: "20 jun", end: "30 jun", progress: 30, hasPrice: true, tags: "ropa gimnasio" },
  { id: "nike", store: "Nike", cat: "Calzado", head: "Outlet running", off: 40, ends: "Quedan 5 días", window: "15–28 jun", score: 88, from: "119 €", now: "71 €", start: "15 jun", end: "28 jun", progress: 62, hasPrice: true, tags: "zapatillas running" },
  { id: "myprotein", store: "Myprotein", cat: "Nutrición", head: "Mega rebajas + código", off: 45, ends: "Quedan 7 días", window: "todo junio", score: 80, from: "29,99 €", now: "16,49 €", start: "1 jun", end: "30 jun", progress: 75, hasPrice: true, tags: "suplementos proteína" },
  { id: "zara", store: "Zara", cat: "Moda", head: "Rebajas de verano", off: 50, ends: "Empieza en 3 días", window: "26 jun", score: 85, from: null, now: null, start: "26 jun", end: "19 jul", progress: 0, hasPrice: false, tags: "ropa vestidos" },
  { id: "sephora", store: "Sephora", cat: "Belleza", head: "Hot Days −25%", off: 25, ends: "Acaba mañana", window: "todo junio", score: 78, from: "45,00 €", now: "33,75 €", start: "1 jun", end: "30 jun", progress: 90, hasPrice: true, tags: "maquillaje perfume" },
] as Deal[]).map(enrich);

export const PRODUCTS: Deal[] = ([
  { id: "nike-pegasus", store: "Nike", head: "Air Zoom Pegasus", off: 40, now: "71 €", cat: "Calzado", score: 88, ends: "Quedan 5 días", window: "15–28 jun", start: "15 jun", end: "28 jun", progress: 62, from: "119 €", hasPrice: true, tags: "zapatillas running" },
  { id: "ua-hovr", store: "Under Armour", head: "HOVR Sonic", off: 40, now: "69 €", cat: "Calzado", score: 78, ends: "Quedan 9 días", window: "jun", start: "14 jun", end: "2 jul", progress: 48, from: "115 €", hasPrice: true, tags: "zapatillas running" },
  { id: "gs-speed", store: "Gymshark", head: "Speed Trainers", off: 50, now: "44 €", cat: "Deporte", score: 90, ends: "Quedan 7 días", window: "20–30 jun", start: "20 jun", end: "30 jun", progress: 30, from: "88 €", hasPrice: true, tags: "zapatillas running entrenamiento" },
] as Deal[]).map(enrich);

/** Todo lo que se puede encontrar en el buscador */
export const SEARCH_POOL: Deal[] = [...PRODUCTS, ...DEALS];

export const CATEGORIES: Record<string, string[]> = {
  TODO: [],
  MODA: ["Moda"],
  DEPORTE: ["Deporte", "Calzado"],
  BELLEZA: ["Belleza"],
  NUTRICIÓN: ["Nutrición"],
};

export const STORES: Store[] = [
  { name: "Zara", cat: "Moda", info: "Empieza 26 jun", off: "−50%", follow: true },
  { name: "Nike", cat: "Calzado", info: "Acaba en 5 días", off: "−40%", follow: true },
  { name: "Gymshark", cat: "Deporte", info: "Acaba en 7 días", off: "−50%", follow: true },
  { name: "Prozis", cat: "Nutrición", info: "Acaba mañana", off: "−60%", follow: true },
  { name: "Bershka", cat: "Moda", info: "Acaba en 12 días", off: "−30%", follow: false },
  { name: "Pull&Bear", cat: "Moda", info: "Empieza 26 jun", off: "−40%", follow: false },
  { name: "Sephora", cat: "Belleza", info: "Acaba mañana", off: "−25%", follow: true },
  { name: "Myprotein", cat: "Nutrición", info: "Todo junio", off: "−45%", follow: false },
  { name: "Under Armour", cat: "Deporte", info: "Acaba en 9 días", off: "−40%", follow: false },
  { name: "Stradivarius", cat: "Moda", info: "Sin rebajas activas", off: "—", follow: false },
];

export const ALERTS = [
  { tag: "CHOLLAZO", store: "Prozis", text: "−60% en suplementos, precio mínimo histórico. Acaba en 1 día.", time: "ahora" },
  { tag: "EMPIEZA", store: "Zara", text: "Las Rebajas de verano empiezan mañana, 26 jun.", time: "9:02" },
  { tag: "ACABA", store: "Sephora", text: "Hot Days acaba mañana — última oportunidad −25%.", time: "ayer" },
  { tag: "BAJADA", store: "Nike", text: "Las Air Zoom que sigues han bajado otro 10% (ahora −40%).", time: "ayer" },
  { tag: "EMPIEZA", store: "Gymshark", text: "Summer Sale activa: hasta −50% en toda la web.", time: "lun" },
];

export const MAP_STORES: MapStore[] = [
  { name: "Zara", initial: "Z", top: "27%", left: "52%", off: "−50%", desc: "−50% en la colección de verano, válido solo en tienda física.", addr: "Gran Vía 24, Bilbao" },
  { name: "Bershka", initial: "B", top: "45%", left: "30%", off: "−30%", desc: "Hasta −30% en prendas seleccionadas de temporada.", addr: "Calle Ercilla 18, Bilbao" },
  { name: "Nike", initial: "N", top: "59%", left: "69%", off: "−40%", desc: "Outlet en tienda: −40% en calzado y ropa de running.", addr: "Alameda Urquijo 9, Bilbao" },
  { name: "Sephora", initial: "S", top: "71%", left: "45%", off: "−25%", desc: "Hot Days: −25% en una selección de marcas premium.", addr: "Gran Vía 30, Bilbao" },
];

export const MAP_DIST: Record<string, string> = { Zara: "450 m", Bershka: "600 m", Nike: "800 m", Sephora: "500 m" };

export const ONB_BRANDS = ["Nike", "Zara", "Gymshark", "Prozis", "Myprotein", "Sephora", "Adidas", "Bershka", "Pull&Bear", "Under Armour", "Stradivarius", "Druni", "Decathlon", "H&M", "Mango", "New Balance"];

export const ONB_CATALOG = ["Zara", "Nike", "Gymshark", "Prozis", "Bershka", "Pull&Bear", "Sephora", "Myprotein", "Under Armour", "Stradivarius", "Adidas", "Druni"];

export const SEARCH_FILTERS = ["−40% o más", "Solo chollazos", "Calzado", "Deporte"];

export const SNIPER_EXAMPLES = ["picsil.com/calleras-condor-2", "nike.com/air-zoom-pegasus", "gymshark.com/speed-trainers"];
