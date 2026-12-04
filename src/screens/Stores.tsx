import { useState } from "react";
import { MAP_DIST, MAP_STORES, STORES, type MapStore } from "../data";
import { usePilla } from "../store";
import { S, screenCol } from "../theme";
import { Row, Title } from "../components/ui";

function ListMapSwitch({ value }: { value: "lista" | "mapa" }) {
  const { theme: t, tab } = usePilla();
  const opt = (key: "lista" | "mapa", text: string) => {
    const on = value === key;
    return (
      <button className="tap" aria-pressed={on} onClick={() => !on && tab(key === "lista" ? "tiendas" : "mapa")}
        style={{ font: `700 11px ${S.grotesk}`, letterSpacing: ".04em", padding: "10px 18px", background: on ? t.accent : "transparent", color: on ? t.onAccent : t.ink }}>
        {text}
      </button>
    );
  };
  return (
    <div style={{ display: "flex", marginTop: 14, border: `1px solid ${t.line}`, borderRadius: 11, overflow: "hidden", width: "max-content" }}>
      {opt("lista", "LISTA")}{opt("mapa", "MAPA")}
    </div>
  );
}

export function Tiendas() {
  const { theme: t, follows, setFollows, showToast } = usePilla();
  const toggle = (name: string) => {
    const on = !follows[name];
    setFollows(p => ({ ...p, [name]: on }));
    showToast(on ? `Sigues a ${name}` : `Has dejado de seguir a ${name}`);
  };
  const n = STORES.filter(s => follows[s.name]).length;
  return (
    <div style={screenCol}>
      <Title sub={`Sigues ${n} tienda${n === 1 ? "" : "s"} · toca + para recibir sus avisos`}>TIENDAS</Title>
      <div style={{ padding: "0 22px 10px", marginTop: -12, flexShrink: 0 }}><ListMapSwitch value="lista" /></div>
      <div className="scroll" style={{ padding: "2px 22px 12px", flex: 1 }}>
        {STORES.map(s => {
          const on = !!follows[s.name];
          return (
            <Row key={s.name} style={{ gap: 12, padding: "12px 0" }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, border: `1px solid ${t.line}`, display: "flex", alignItems: "center", justifyContent: "center", font: `700 13px ${S.grotesk}`, flexShrink: 0 }}>{s.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: `600 14px ${S.grotesk}` }}>{s.name}</div>
                <div style={{ font: `400 11px/1.3 ${S.font}`, color: t.mid, marginTop: 4 }}>{s.cat} · {s.info}</div>
              </div>
              <div style={{ font: `700 16px ${S.grotesk}`, minWidth: 42, textAlign: "right", whiteSpace: "nowrap" }}>{s.off}</div>
              <button className="tap" onClick={() => toggle(s.name)} aria-pressed={on} aria-label={on ? `Dejar de seguir ${s.name}` : `Seguir ${s.name}`}
                style={{ width: 40, height: 34, display: "flex", alignItems: "center", justifyContent: "center", font: `600 13px ${S.mono}`, background: on ? t.accent : "transparent", color: on ? t.onAccent : t.ink, border: `1px solid ${on ? t.accent : t.line}`, borderRadius: 8 }}>
                {on ? "✓" : "+"}
              </button>
            </Row>
          );
        })}
      </div>
    </div>
  );
}

export function Mapa() {
  const { theme: t } = usePilla();
  const [sel, setSel] = useState<MapStore | null>(null);
  return (
    <div style={screenCol}>
      <Title sub={`Bilbao · ${MAP_STORES.length} tiendas con rebajas activas`}>CERCA DE TI</Title>
      <div style={{ padding: "0 22px 12px", marginTop: -12, flexShrink: 0 }}><ListMapSwitch value="mapa" /></div>
      <div onClick={() => setSel(null)} style={{ position: "relative", flex: 1, overflow: "hidden", margin: "0 14px 14px", borderRadius: 20, border: `1px solid ${t.line}`, background: "#e8e3da", backgroundImage: "repeating-linear-gradient(0deg,transparent 0 41px,rgba(20,19,15,.055) 41px 42px),repeating-linear-gradient(90deg,transparent 0 49px,rgba(20,19,15,.055) 49px 50px)" }}>
        <div style={{ position: "absolute", top: "-12%", left: "-30%", width: "160%", height: 90, background: "rgba(72,98,112,.16)", transform: "rotate(-26deg)", borderRadius: 40 }} />
        <div style={{ position: "absolute", top: "36%", left: "-30%", width: "160%", height: 50, background: "rgba(72,98,112,.12)", transform: "rotate(-26deg)", borderRadius: 30 }} />
        <div style={{ position: "absolute", top: "9%", left: "6%", width: 92, height: 68, background: "rgba(108,124,82,.20)", borderRadius: "18px 30px 22px 26px" }} />
        {MAP_STORES.map(m => {
          const on = sel?.name === m.name;
          return (
            <button key={m.name} className="tap" aria-label={`${m.name} ${m.off}`} onClick={e => { e.stopPropagation(); setSel(m); }}
              style={{ position: "absolute", top: m.top, left: m.left, transform: "translate(-50%,-100%)", zIndex: on ? 4 : 3 }}>
              {on
                ? <span style={{ display: "block", font: `700 12px ${S.grotesk}`, letterSpacing: ".04em", background: t.accent, color: t.onAccent, padding: "8px 12px", borderRadius: 9, boxShadow: "0 6px 16px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>{m.name} {m.off}</span>
                : <span style={{ width: 36, height: 36, borderRadius: "50%", background: t.accent, color: t.onAccent, display: "flex", alignItems: "center", justifyContent: "center", font: `700 14px ${S.grotesk}`, boxShadow: "0 4px 10px rgba(0,0,0,.22),0 0 0 3px #e8e3da" }}>{m.initial}</span>}
            </button>
          );
        })}
        <div aria-label="Tu ubicación" style={{ position: "absolute", top: "50%", left: "49%", transform: "translate(-50%,-50%)", width: 14, height: 14, borderRadius: "50%", background: "#3a6df0", boxShadow: "0 0 0 6px rgba(58,109,240,.18),0 0 0 2px #fff", zIndex: 2 }} />
        {sel && (
          <div onClick={e => e.stopPropagation()} style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: S.bg, borderRadius: "20px 20px 19px 19px", padding: "16px 18px 18px", boxShadow: "0 -12px 30px rgba(0,0,0,.16)", borderTop: `1px solid ${t.line}`, zIndex: 5, animation: "pilla-up .2s ease-out" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ font: `700 20px ${S.grotesk}`, letterSpacing: "-.02em" }}>{sel.name} · Tienda física</div>
              <button className="tap" onClick={() => setSel(null)} aria-label="Cerrar" style={{ font: `400 19px ${S.grotesk}`, color: t.mid, padding: 2 }}>✕</button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
              <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#2f8a4f" }} />
              <span style={{ font: `600 12px ${S.grotesk}`, color: "#2f8a4f" }}>Rebajas activas</span>
              <span style={{ font: `700 14px ${S.grotesk}`, marginLeft: "auto" }}>{sel.off}</span>
            </div>
            <div style={{ font: `400 14px/1.45 ${S.font}`, marginTop: 12 }}>{sel.desc}</div>
            <div style={{ font: `500 11px ${S.mono}`, color: t.mid, marginTop: 10 }}>{sel.addr} · a {MAP_DIST[sel.name]}</div>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${sel.name}, ${sel.addr}`)}`} target="_blank" rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", textDecoration: "none", marginTop: 16, padding: 15, background: t.accent, color: t.onAccent, borderRadius: 12, font: `700 13px ${S.mono}`, letterSpacing: ".06em" }}>
              CÓMO LLEGAR ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
