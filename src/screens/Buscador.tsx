import { useMemo, useState } from "react";
import { SEARCH_FILTERS, SEARCH_POOL, type Deal } from "../data";
import { usePilla } from "../store";
import { S, inputStyle, screenCol } from "../theme";
import { BackButton, Chip, Icon, Label, Row, SkeletonRows } from "../components/ui";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function search(pool: Deal[], query: string, filters: string[]) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const cats: string[] = filters.filter(f => f === "Calzado" || f === "Deporte");
  const seen = new Set<string>();
  return pool.filter(d => {
    const hay = norm(`${d.store} ${d.head} ${d.cat} ${d.tags ?? ""}`);
    if (!words.every(w => hay.includes(w))) return false;
    if (filters.includes("−40% o más") && d.off < 40) return false;
    if (filters.includes("Solo chollazos") && d.score < 85) return false;
    if (cats.length && !cats.includes(d.cat)) return false;
    const key = d.store + d.head;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function Buscador() {
  const { theme: t, openDeal, query, setQuery, filters, setFilters, savedSearches, setSavedSearches, showToast } = usePilla();
  const [loading, setLoading] = useState(false);
  const results = useMemo(() => search(SEARCH_POOL, query, filters), [query, filters]);

  const toggle = (f: string) => setFilters(p => (p.includes(f) ? p.filter(x => x !== f) : [...p, f]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
    setLoading(true);
    setTimeout(() => setLoading(false), 900);
  };

  const saveSearch = () => {
    const q = query.trim();
    if (!q) return showToast("Escribe algo para guardar la búsqueda");
    if (!savedSearches.includes(q)) setSavedSearches(p => [q, ...p].slice(0, 10));
    showToast("Búsqueda guardada. Te avisaremos de nuevos chollos");
  };

  return (
    <div style={screenCol}>
      <form onSubmit={submit} role="search" style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 22px 4px", flexShrink: 0 }}>
        <BackButton />
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, background: S.card, border: `1px solid ${t.line}`, borderRadius: 12, padding: "11px 14px" }}>
          <span style={{ opacity: 0.65, display: "flex" }}>{Icon.search}</span>
          <input type="text" enterKeyHint="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar chollos…" aria-label="Buscar chollos" style={inputStyle(t)} autoFocus />
          {query && <button type="button" className="tap" onClick={() => setQuery("")} aria-label="Borrar búsqueda" style={{ color: t.mid, padding: 2 }}>✕</button>}
        </div>
      </form>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 7, padding: "14px 22px 6px", flexShrink: 0 }}>
        {SEARCH_FILTERS.map(f => <Chip key={f} size={11} active={filters.includes(f)} onClick={() => toggle(f)}>{f}</Chip>)}
      </div>

      <Label style={{ padding: "6px 22px 0", flexShrink: 0 }} >
        {loading ? "BUSCANDO…" : `${results.length} RESULTADO${results.length === 1 ? "" : "S"}`}
      </Label>

      <div className="scroll" style={{ padding: "6px 22px 0", flex: 1 }} aria-live="polite">
        {loading ? <SkeletonRows thumb={46} /> : results.length ? results.map(d => (
          <Row key={d.id} onClick={() => openDeal(d)}>
            <div style={{ width: 46, height: 46, borderRadius: 10, background: t.soft, border: `1px solid ${t.line}`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", font: `700 16px ${S.grotesk}` }}>{d.store[0]}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: `600 14px ${S.grotesk}` }}>{d.store}</div>
              <div style={{ font: `400 11px/1.3 ${S.font}`, color: t.mid, marginTop: 4 }}>{d.head}{d.now ? ` · ${d.now}` : ""}</div>
            </div>
            <div style={{ font: `700 26px/0.8 ${S.grotesk}`, letterSpacing: "-.03em" }}>−{d.off}%</div>
          </Row>
        )) : (
          <div style={{ padding: "30px 10px", textAlign: "center", font: `400 13px/1.5 ${S.font}`, color: t.mid }}>
            Nada por aquí con esos filtros.<br />Prueba a quitar alguno o busca otra marca.
          </div>
        )}
      </div>

      <div style={{ padding: "12px 22px calc(22px + env(safe-area-inset-bottom))", flexShrink: 0 }}>
        <button className="tap" onClick={saveSearch} style={{ width: "100%", padding: 15, border: `1px solid ${t.line}`, borderRadius: 13, font: `700 13px ${S.grotesk}`, letterSpacing: ".02em", textAlign: "center" }}>
          CREAR AVISO PARA ESTA BÚSQUEDA
        </button>
      </div>
    </div>
  );
}
