import { useEffect, useState } from "react";
import { SNIPER_EXAMPLES } from "../data";
import { usePilla } from "../store";
import { S, btn, inputStyle, screenCol } from "../theme";
import { Icon, Label, SubHeader } from "../components/ui";

// Sin backend no podemos leer la web de la tienda: deducimos nombre y tienda del enlace
// y usamos un precio de ejemplo. El servidor real haría esto descargando la página.
const KNOWN: Record<string, { name: string; store: string; cat: string; price: number }> = {
  "picsil.com/calleras-condor-2": { name: "Calleras Condor 2.0", store: "Picsil", cat: "CrossFit", price: 39.9 },
  "nike.com/air-zoom-pegasus": { name: "Air Zoom Pegasus", store: "Nike", cat: "Running", price: 119 },
  "gymshark.com/speed-trainers": { name: "Speed Trainers", store: "Gymshark", cat: "Calzado", price: 88 },
};

function parseProduct(raw: string) {
  const clean = raw.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[?#].*$/, "").replace(/\/$/, "");
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+\/?/i.test(clean)) return null;
  if (KNOWN[clean]) return { ...KNOWN[clean], url: clean };
  const [host, ...path] = clean.split("/");
  const slug = path.filter(Boolean).pop() ?? "";
  const name = slug ? slug.replace(/[-_]+/g, " ").replace(/\.\w+$/, "").replace(/\b\w/g, c => c.toUpperCase()) : "Producto";
  const storeRaw = host.split(".").slice(-2, -1)[0] ?? host;
  const store = storeRaw.charAt(0).toUpperCase() + storeRaw.slice(1);
  let h = 0;
  for (const c of clean) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { name, store, cat: "Producto", price: 25 + (h % 120), url: clean };
}

const euro = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";

export function Francotirador() {
  const { theme: t, trackers, setTrackers, showToast, go } = usePilla();
  const [url, setUrl] = useState("");
  const product = url.trim() ? parseProduct(url) : null;
  const max = product ? Math.floor(product.price) : 80;
  const min = product ? Math.max(1, Math.round(product.price * 0.3)) : 10;
  const [target, setTarget] = useState(35);

  // Al cambiar de producto, objetivo por defecto: −25 %
  useEffect(() => {
    if (product) setTarget(Math.round(product.price * 0.75));
  }, [product?.url]); // eslint-disable-line react-hooks/exhaustive-deps

  const already = product && trackers.some(x => x.url === product.url);

  const save = () => {
    if (!product) return;
    setTrackers(p => [{ url: product.url, name: product.name, price: product.price, target }, ...p.filter(x => x.url !== product.url)]);
    showToast("Rastreo guardado · te avisaremos cuando baje de precio");
    setUrl("");
  };

  const step = { width: 48, height: 48, borderRadius: 14, border: `1px solid ${t.line}`, font: `400 26px ${S.grotesk}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" };

  return (
    <div style={screenCol}>
      <SubHeader>El Francotirador</SubHeader>
      <div className="scroll" style={{ padding: "6px 22px 0", flex: 1 }}>
        <div style={{ font: `400 13px/1.45 ${S.font}`, color: t.mid }}>Rastrea un <strong style={{ color: t.accent }}>producto concreto</strong>, no toda la marca. Pega el enlace y te avisamos cuando baje del precio que quieras.</div>
        <Label style={{ padding: "20px 0 8px" }}>URL DEL PRODUCTO</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: S.card, border: `1px solid ${url && !product ? t.accent : t.line}`, borderRadius: 12, padding: "12px 14px" }}>
          <span style={{ opacity: 0.6, display: "flex" }}>{Icon.link}</span>
          <input type="url" inputMode="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://tienda.com/producto…" aria-label="Enlace del producto" style={{ ...inputStyle(t), fontFamily: S.mono, fontSize: 14 }} />
          {url && <button className="tap" onClick={() => setUrl("")} aria-label="Borrar enlace" style={{ color: t.mid, padding: 2 }}>✕</button>}
        </div>
        {url && !product && <div style={{ font: `500 11px ${S.font}`, marginTop: 6 }}>Ese enlace no parece válido. Cópialo entero desde la web de la tienda.</div>}

        {!product ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "30px 8px 10px" }}>
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" style={{ opacity: 0.22, marginBottom: 18 }} aria-hidden>
              <circle cx="28" cy="28" r="20" stroke="currentColor" strokeWidth="2" />
              <circle cx="28" cy="28" r="11" stroke="currentColor" strokeWidth="2" />
              <circle cx="28" cy="28" r="4" fill="currentColor" />
              <line x1="28" y1="2" x2="28" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="28" y1="44" x2="28" y2="54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="2" y1="28" x2="12" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="44" y1="28" x2="54" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div style={{ font: `700 18px/1.2 ${S.grotesk}` }}>{trackers.length ? "Pega otro enlace." : "Aún no has rastreado nada."}</div>
            <div style={{ font: `400 13px/1.6 ${S.font}`, color: t.mid, marginTop: 10 }}>Pega el link de esas calleras o zapatillas que tienes en mente y nosotros vigilamos el precio.</div>
            <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
              {SNIPER_EXAMPLES.map(u => (
                <button key={u} className="tap" onClick={() => setUrl("https://" + u)} style={{ font: `500 10px ${S.mono}`, padding: "8px 11px", border: `1px solid ${t.line}`, borderRadius: 6, color: t.mid }}>{u}</button>
              ))}
            </div>
            {trackers.length > 0 && (
              <button className="tap" onClick={() => go("avisos")} style={{ marginTop: 22, font: `600 13px ${S.grotesk}`, textDecoration: "underline" }}>
                Ver tus {trackers.length} rastreo{trackers.length === 1 ? "" : "s"}
              </button>
            )}
          </div>
        ) : (
          <>
            <div style={{ display: "flex", gap: 14, alignItems: "center", border: `1px solid ${t.line}`, borderRadius: 16, padding: 14, marginTop: 14, animation: "pilla-up .2s ease-out" }}>
              <div style={{ width: 62, height: 62, borderRadius: 12, background: t.soft, border: `1px solid ${t.line}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", font: `700 22px ${S.grotesk}` }}>{product.store[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Label style={{ fontSize: 9 }}>{product.store.toUpperCase()} · {product.cat.toUpperCase()}</Label>
                <div style={{ font: `600 16px ${S.grotesk}`, marginTop: 5, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{product.name}</div>
                <div style={{ font: `700 18px ${S.grotesk}`, marginTop: 5 }}>{euro(product.price)}</div>
              </div>
            </div>
            <Label style={{ padding: "22px 0 10px" }}>AVISARME CUANDO BAJE DE</Label>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
              <button className="tap" aria-label="Bajar 1 €" onClick={() => setTarget(v => Math.max(min, v - 1))} style={step}>−</button>
              <div style={{ font: `700 44px/1 ${S.grotesk}`, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>{target} €</div>
              <button className="tap" aria-label="Subir 1 €" onClick={() => setTarget(v => Math.min(max, v + 1))} style={step}>+</button>
            </div>
            <input type="range" min={min} max={max} value={target} onChange={e => setTarget(Number(e.target.value))} aria-label="Precio objetivo"
              style={{ width: "100%", height: 28, margin: "14px 0 4px", accentColor: t.accent }} />
            <div style={{ display: "flex", justifyContent: "space-between", font: `500 10px ${S.mono}`, color: t.mid }}>
              <span>{min} €</span>
              <span>−{Math.round((1 - target / product.price) * 100)}% sobre el precio actual</span>
              <span>{max} €</span>
            </div>
          </>
        )}
      </div>
      <div style={{ padding: "12px 22px calc(22px + env(safe-area-inset-bottom))", flexShrink: 0 }}>
        <button className="tap" onClick={save} disabled={!product} style={{ ...btn(t), padding: 18, opacity: product ? 1 : 0.4 }}>
          {already ? "ACTUALIZAR RASTREO" : "GUARDAR RASTREO"}
        </button>
      </div>
    </div>
  );
}
