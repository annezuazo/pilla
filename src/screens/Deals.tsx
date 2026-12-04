import { useEffect, useState } from "react";
import { ALERTS, CATEGORIES, DEALS, type Deal } from "../data";
import { useFakeLoading, usePilla } from "../store";
import { S, btn, screenCol } from "../theme";
import { BackButton, Chip, Icon, Label, Logo, Row, SkeletonRows, Title, Toggle } from "../components/ui";
import { notify } from "../notify";

const roundBtn = (line: string) => ({ width: 38, height: 38, border: `1px solid ${line}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" });

// Solo un aviso de bienvenida por sesión, para no agobiar
let welcomed = false;

export function Inicio() {
  const { theme: t, go, tab, openDeal, category, setCategory, follows, notify } = usePilla();
  const loading = useFakeLoading(1100);

  // Al entrar, llega un aviso de una de tus tiendas (como en la web)
  useEffect(() => {
    if (welcomed) return;
    const a = ALERTS.find(x => follows[x.store]);
    if (!a) return;
    const id = setTimeout(() => {
      welcomed = true;
      notify({ title: a.store, text: a.text, onTap: () => tab("avisos"), ms: 6500 });
    }, 2600);
    return () => clearTimeout(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const cats = CATEGORIES[category] ?? [];
  const filtered = cats.length ? DEALS.filter(d => cats.includes(d.cat)) : DEALS;
  const hero = filtered[0];
  // Primero las tiendas que sigues
  const rest = filtered.slice(1).sort((a, b) => Number(!!follows[b.store]) - Number(!!follows[a.store]));

  return (
    <div style={screenCol}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 22px 14px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <Logo size={32} />
          <div style={{ font: `700 27px/0.9 ${S.grotesk}`, letterSpacing: "-.05em" }}>PILLA</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button className="tap" onClick={() => go("francotirador")} aria-label="El Francotirador" style={roundBtn(t.line)}>{Icon.scope}</button>
          <button className="tap" onClick={() => go("buscador")} aria-label="Buscar" style={roundBtn(t.line)}>{Icon.search}</button>
        </div>
      </header>

      <div className="scroll" style={{ display: "flex", gap: 7, padding: "0 22px 8px", flexShrink: 0, overflowX: "auto", overflowY: "hidden" }}>
        {Object.keys(CATEGORIES).map(c => <Chip key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Chip>)}
      </div>

      {loading ? (
        <div className="pilla-skel" style={{ margin: "10px 18px 4px", borderRadius: 20, height: 148, flexShrink: 0 }} />
      ) : hero ? (
        <button className="tap" onClick={() => openDeal(hero)} style={{ margin: "10px 18px 4px", background: t.accent, color: t.onAccent, borderRadius: 20, padding: 18, flexShrink: 0, display: "block", animation: "pilla-up .25s ease-out" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ font: `600 10px ${S.mono}`, letterSpacing: ".16em", background: S.paper, color: t.onPaper, padding: "4px 8px", borderRadius: 4 }}>CHOLLAZO</span>
            <span style={{ font: `500 10px ${S.mono}`, letterSpacing: ".1em", opacity: 0.6 }}>SCORE {hero.score}</span>
          </div>
          <div style={{ font: `700 68px/0.85 ${S.grotesk}`, letterSpacing: "-.04em", margin: "14px 0 6px" }}>−{hero.off}%</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 10 }}>
            <div>
              <div style={{ font: `600 13px ${S.grotesk}` }}>{hero.store}</div>
              <div style={{ font: `400 12px/1.3 ${S.font}`, opacity: 0.72, marginTop: 4 }}>{hero.head}</div>
            </div>
            <div style={{ font: `500 11px/1.3 ${S.mono}`, textAlign: "right", opacity: 0.78, whiteSpace: "nowrap" }}>{hero.ends}</div>
          </div>
        </button>
      ) : (
        <div style={{ margin: "10px 18px 4px", border: `1px solid ${t.line}`, borderRadius: 20, padding: 18, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 120 }}>
          <span style={{ font: `500 13px ${S.font}`, color: t.mid }}>No hay chollos en esta categoría</span>
        </div>
      )}

      <div className="scroll" style={{ padding: "8px 22px 12px", flex: 1 }}>
        <Label style={{ padding: "8px 0" }}>TUS TIENDAS EN REBAJAS</Label>
        {loading ? <SkeletonRows /> : (
          <>
            {rest.map(d => (
              <Row key={d.id} onClick={() => openDeal(d)}>
                <div style={{ font: `700 32px/0.85 ${S.grotesk}`, letterSpacing: "-.03em", minWidth: 76 }}>−{d.off}%</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ font: `600 14px ${S.grotesk}`, display: "flex", alignItems: "center", gap: 6 }}>
                    {d.store}
                    {follows[d.store] && <span aria-label="La sigues" style={{ width: 6, height: 6, borderRadius: "50%", background: t.accent }} />}
                  </div>
                  <div style={{ font: `400 12px/1.3 ${S.font}`, color: t.mid, marginTop: 5 }}>{d.window} · {d.ends}</div>
                </div>
              </Row>
            ))}
            {rest.length === 0 && hero && <div style={{ font: `400 13px ${S.font}`, color: t.mid, padding: "14px 0" }}>Solo hay un chollo en esta categoría.</div>}
          </>
        )}
      </div>
    </div>
  );
}

export function Chollazos() {
  const { theme: t, openDeal } = usePilla();
  const list = DEALS.filter(d => d.score >= 80).sort((a, b) => b.score - a.score);
  return (
    <div style={screenCol}>
      <Title sub={`${list.length} chollazos hoy · puntuación 80 o más`}>CHOLLAZOS</Title>
      <div className="scroll" style={{ padding: "4px 22px 12px", flex: 1 }}>
        {list.map(d => (
          <button key={d.id} className="tap" onClick={() => openDeal(d)} style={{ display: "block", width: "100%", border: `1px solid ${t.line}`, borderRadius: 18, padding: 16, marginBottom: 11 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ font: `600 9px ${S.mono}`, letterSpacing: ".14em", background: t.accent, color: t.onAccent, padding: "4px 7px", borderRadius: 4 }}>★ {d.score}</span>
              <span style={{ font: `500 10px ${S.mono}`, color: t.mid }}>{d.ends}</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 12 }}>
              <div>
                <div style={{ font: `600 14px ${S.grotesk}` }}>{d.store}</div>
                <div style={{ font: `400 12px/1.3 ${S.font}`, color: t.mid, marginTop: 4 }}>{d.head}</div>
              </div>
              <div style={{ font: `700 42px/0.8 ${S.grotesk}`, letterSpacing: "-.03em" }}>−{d.off}%</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Detalle() {
  const { theme: t, deal, setSharing, showToast, notif, setNotif } = usePilla();
  const d: Deal = deal ?? DEALS[0];
  const [watching, setWatching] = useState(false);
  const row = { display: "flex", justifyContent: "space-between", font: `500 12px ${S.mono}`, color: t.mid, padding: "3px 0" };

  const watch = async () => {
    setWatching(true);
    const ok = notify("PILLA · Alerta activada", `Te avisaremos si ${d.store} baja todavía más (ahora −${d.off}%).`);
    showToast((await ok) ? "Alerta configurada en este móvil" : "Alerta guardada · activa las notificaciones para recibirla");
  };

  return (
    <div style={screenCol}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 22px", flexShrink: 0 }}>
        <BackButton size={26} />
        <Label>CHOLLAZO</Label>
        <button className="tap" onClick={() => setSharing(true)} style={{ font: `600 12px ${S.grotesk}`, padding: 6 }}>Compartir</button>
      </div>
      <div className="scroll" style={{ flex: 1, padding: "8px 22px 0" }}>
        <Label style={{ fontSize: 11, letterSpacing: ".12em" }}>{d.store} · {d.cat}</Label>
        <div style={{ font: `700 88px/0.8 ${S.grotesk}`, letterSpacing: "-.05em", margin: "16px 0 8px" }}>−{d.off}%</div>
        <div style={{ font: `400 17px/1.3 ${S.font}`, color: t.mid }}>{d.head}</div>
        {d.hasPrice && (
          <>
            <div style={{ margin: "22px 0 0", display: "flex", alignItems: "baseline", gap: 14 }}>
              <span style={{ font: `400 17px/1 ${S.font}`, color: t.mid, textDecoration: "line-through", whiteSpace: "nowrap" }}>{d.from}</span>
              <span style={{ font: `700 30px/1 ${S.grotesk}`, whiteSpace: "nowrap" }}>{d.now}</span>
              {d.near && <span style={{ font: `600 9px/1.3 ${S.mono}`, letterSpacing: ".06em", padding: "6px 9px", border: `1px solid ${t.line}`, borderRadius: 6, marginLeft: "auto" }}>CERCA DEL<br />MÍNIMO</span>}
            </div>
            <div style={{ margin: "18px 0 0", border: `1px solid ${t.line}`, borderRadius: 12, padding: 14 }}>
              <Label style={{ fontSize: 9, letterSpacing: ".16em", marginBottom: 11 }}>HISTORIAL DE PRECIO</Label>
              <div style={row}><span>PRECIO HABITUAL</span><span>{d.usual}</span></div>
              <div style={row}><span>MÍNIMO HISTÓRICO</span><span>{d.histMin}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", font: `700 13px ${S.mono}`, padding: "7px 0 0", borderTop: `1px solid ${t.line}`, marginTop: 8 }}>
                <span>AHORA</span><span>{d.now}&nbsp;&nbsp;{d.near ? "↓" : "·"}</span>
              </div>
              <div style={{ font: `600 10px ${S.mono}`, letterSpacing: ".05em", marginTop: 9, opacity: d.near ? 1 : 0.5 }}>{d.nearLabel}</div>
            </div>
          </>
        )}
        <div style={{ margin: "26px 0 12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", font: `600 11px/1.3 ${S.grotesk}` }}>
            <div><Label style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".1em" }}>EMPIEZA</Label><div style={{ marginTop: 5 }}>{d.start}</div></div>
            <div style={{ textAlign: "right" }}><Label style={{ fontSize: 10, fontWeight: 500, letterSpacing: ".1em" }}>ACABA</Label><div style={{ marginTop: 5 }}>{d.end}</div></div>
          </div>
          <div style={{ position: "relative", height: 4, background: t.line, margin: "16px 0", borderRadius: 2 }} role="progressbar" aria-valuenow={d.progress} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${d.progress}%`, background: t.accent, borderRadius: 2 }} />
            <div style={{ position: "absolute", left: `${d.progress}%`, top: "50%", transform: "translate(-50%,-50%)", width: 14, height: 14, borderRadius: "50%", background: t.accent, border: `3px solid ${t.bg}` }} />
          </div>
          <div style={{ font: `600 13px/1.2 ${S.grotesk}` }}>{d.ends}</div>
        </div>
      </div>
      <div style={{ padding: "14px 22px calc(22px + env(safe-area-inset-bottom))", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="tap" onClick={watch} style={{ ...btn(t), flex: 1, padding: 18 }}>{watching ? "✓ TE AVISAREMOS" : "AVISARME EN EL MÓVIL"}</button>
          <button className="tap" onClick={() => setSharing(true)} aria-label="Compartir" style={{ width: 58, flexShrink: 0, border: `1px solid ${t.line}`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>{Icon.share}</button>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0 0", font: `500 14px ${S.font}` }}>
          <span style={{ color: t.mid }}>Notificación push {notif.push ? "activada" : "desactivada"}</span>
          <Toggle on={notif.push} label="Notificación push" onChange={v => setNotif(n => ({ ...n, push: v }))} />
        </div>
      </div>
    </div>
  );
}
