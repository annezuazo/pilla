import { ALERTS } from "../data";
import { usePilla } from "../store";
import { S, btn, screenCol } from "../theme";
import { EmptyState, Label, RadarIcon, Row, Title } from "../components/ui";

export function Avisos() {
  const { theme: t, follows, trackers, setTrackers, savedSearches, setSavedSearches, tab, go, setQuery } = usePilla();
  const alerts = ALERTS.filter(a => follows[a.store]);
  const empty = alerts.length === 0 && trackers.length === 0 && savedSearches.length === 0;

  const tag = (text: string, filled: boolean) => (
    <span style={{ font: `600 9px ${S.mono}`, letterSpacing: ".12em", padding: "4px 7px", borderRadius: 4, whiteSpace: "nowrap", background: filled ? t.accent : "transparent", color: filled ? S.paper : t.accent, border: filled ? "none" : `1px solid ${t.line}` }}>{text}</span>
  );
  const remove = { color: t.mid, padding: 6, font: `400 15px ${S.grotesk}` };

  return (
    <div style={screenCol}>
      <Title>AVISOS</Title>
      {empty ? (
        <EmptyState
          icon={<RadarIcon crossed />}
          title="Tu radar está vacío."
          text="Sigue tiendas, guarda búsquedas o rastrea un producto para empezar a recibir alertas."
          action={<button className="tap" onClick={() => tab("tiendas")} style={{ ...btn(t), marginTop: 28, width: "auto", padding: "14px 28px" }}>ELEGIR TIENDAS</button>}
        />
      ) : (
        <div className="scroll" style={{ padding: "2px 22px 12px", flex: 1 }}>
          {trackers.length > 0 && (
            <>
              <Label style={{ padding: "6px 0 8px" }}>TUS RASTREOS</Label>
              {trackers.map(tr => (
                <Row key={tr.url} style={{ gap: 12 }}>
                  {tag("RASTREO", false)}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ font: `600 14px ${S.grotesk}` }}>{tr.name}</div>
                    <div style={{ font: `400 12px/1.4 ${S.font}`, color: t.mid, marginTop: 3 }}>Te avisamos si baja de {tr.target} € (ahora {tr.price} €)</div>
                  </div>
                  <button className="tap" aria-label={`Quitar rastreo ${tr.name}`} onClick={() => setTrackers(p => p.filter(x => x.url !== tr.url))} style={remove}>✕</button>
                </Row>
              ))}
            </>
          )}
          {savedSearches.length > 0 && (
            <>
              <Label style={{ padding: "18px 0 8px" }}>BÚSQUEDAS GUARDADAS</Label>
              {savedSearches.map(q => (
                <Row key={q} style={{ gap: 12 }}>
                  {tag("BÚSQUEDA", false)}
                  <button className="tap" onClick={() => { setQuery(q); go("buscador"); }} style={{ flex: 1, minWidth: 0, font: `600 14px ${S.grotesk}` }}>“{q}”</button>
                  <button className="tap" aria-label={`Quitar búsqueda ${q}`} onClick={() => setSavedSearches(p => p.filter(x => x !== q))} style={remove}>✕</button>
                </Row>
              ))}
            </>
          )}
          {alerts.length > 0 && (
            <>
              <Label style={{ padding: "18px 0 8px" }}>DE TUS TIENDAS</Label>
              {alerts.map((a, i) => (
                <Row key={i} style={{ alignItems: "flex-start", gap: 13, padding: "15px 0" }}>
                  <div style={{ marginTop: 3 }}>{tag(a.tag, a.tag === "CHOLLAZO")}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ font: `600 14px ${S.grotesk}` }}>{a.store}</span>
                      <span style={{ font: `500 10px ${S.mono}`, color: t.mid }}>{a.time}</span>
                    </div>
                    <div style={{ font: `400 13px/1.4 ${S.font}`, color: t.mid, marginTop: 5 }}>{a.text}</div>
                  </div>
                </Row>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
