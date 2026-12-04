import type { Screen } from "../data";
import { usePilla } from "../store";
import { S } from "../theme";

/** Barra de estado falsa: solo en el marco de móvil del escritorio */
export function StatusBar() {
  const { theme: t } = usePilla();
  return (
    <div aria-hidden style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 24px 4px", font: `600 14px ${S.font}`, flexShrink: 0 }}>
      <span>9:41</span>
      <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
        <span style={{ font: `700 10px ${S.font}` }}>5G</span>
        <div style={{ width: 22, height: 11, border: `1.5px solid ${t.accent}`, borderRadius: 3, position: "relative" }}>
          <div style={{ position: "absolute", top: 1.5, bottom: 1.5, left: 1.5, width: 11, background: t.accent, borderRadius: 1 }} />
        </div>
      </div>
    </div>
  );
}

const TABS: { label: string; screen: Screen }[] = [
  { label: "REBAJAS", screen: "inicio" },
  { label: "CHOLLAZOS", screen: "chollazos" },
  { label: "TIENDAS", screen: "tiendas" },
  { label: "AVISOS", screen: "avisos" },
  { label: "AJUSTES", screen: "ajustes" },
];

export const TAB_SCREENS: Screen[] = ["inicio", "chollazos", "tiendas", "avisos", "mapa", "ajustes"];

export function TabBar() {
  const { theme: t, screen, tab } = usePilla();
  const active = (s: Screen) => (s === "tiendas" ? screen === "tiendas" || screen === "mapa" : screen === s);
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "4px 12px calc(14px + env(safe-area-inset-bottom))", borderTop: `1px solid ${t.line}`, flexShrink: 0 }}>
      {TABS.map(x => (
        <button key={x.label} className="tap" onClick={() => tab(x.screen)} aria-current={active(x.screen) ? "page" : undefined}
          style={{ font: `600 10px/1 ${S.grotesk}`, letterSpacing: ".02em", padding: "14px 8px", opacity: active(x.screen) ? 1 : 0.4 }}>
          {x.label}
        </button>
      ))}
    </nav>
  );
}

/** Notificación tipo banner, igual que las de la web: entra desde arriba */
export function Toast({ framed }: { framed: boolean }) {
  const { theme: t, toast, hideToast } = usePilla();
  if (!toast) return null;
  const tap = () => { hideToast(); toast.onTap?.(); };
  return (
    <div role="status" style={{ position: "absolute", left: 0, right: 0, top: framed ? 44 : "calc(10px + env(safe-area-inset-top))", zIndex: 40, padding: "0 10px" }}>
      <button key={toast.id} className="tap" onClick={tap}
        style={{ width: "100%", display: "flex", gap: 12, alignItems: "flex-start", padding: "13px 14px", borderRadius: 20, background: "#ffffff", color: "#1c1513",
          boxShadow: "0 18px 40px rgba(0,0,0,.22), 0 0 0 1px rgba(0,0,0,.04)", animation: "pilla-banner .7s cubic-bezier(.2,1.25,.4,1)" }}>
        <span aria-hidden style={{ width: 36, height: 36, flexShrink: 0, borderRadius: 10, transform: "rotate(-7deg)", background: t.accent, color: S.paper,
          display: "flex", alignItems: "center", justifyContent: "center", font: `700 20px/1 ${S.grotesk}` }}>%</span>
        <span style={{ flex: 1, minWidth: 0, font: `400 13.5px/1.35 ${S.font}` }}>
          <span style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 2 }}>
            <b style={{ font: `700 14px ${S.grotesk}` }}>{toast.title ?? "PILLA"}</b>
            <small style={{ color: "rgba(28,21,19,.5)", fontSize: 12 }}>ahora</small>
          </span>
          <span style={{ display: "block" }}>{toast.text}</span>
        </span>
      </button>
    </div>
  );
}

export function ShareSheet() {
  const { theme: t, sharing, setSharing, deal, showToast } = usePilla();
  if (!sharing || !deal) return null;

  const url = typeof location !== "undefined" ? location.origin : "https://pilla.app";
  const text = `🔥 Mira este chollazo para la cuadrilla: ${deal.store} a −${deal.off}% (${deal.head}). ¡Corre que vuela!`;
  const canNativeShare = typeof navigator !== "undefined" && "share" in navigator;
  const close = () => setSharing(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      showToast("Enlace copiado");
    } catch {
      showToast("No se ha podido copiar");
    }
    close();
  };
  const nativeShare = async () => {
    try {
      await navigator.share({ title: "PILLA", text, url });
    } catch {
      /* cancelado */
    }
    close();
  };

  const optStyle = (primary: boolean) => ({
    flex: 1, padding: "14px 0", borderRadius: 13, textAlign: "center" as const, textDecoration: "none",
    border: primary ? "none" : `1px solid ${t.line}`, background: primary ? t.accent : "transparent",
    color: primary ? t.onAccent : t.ink, font: `700 13px ${S.grotesk}`,
  });

  return (
    <div onClick={close} style={{ position: "absolute", inset: 0, zIndex: 30, background: "rgba(12,10,8,.55)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div role="dialog" aria-label="Compartir chollazo" onClick={e => e.stopPropagation()}
        style={{ background: t.raised, borderRadius: "26px 26px 0 0", padding: "16px 22px calc(26px + env(safe-area-inset-bottom))", color: t.ink, animation: "pilla-up .2s ease-out" }}>
        <div style={{ width: 42, height: 5, borderRadius: 3, background: t.line, margin: "0 auto 14px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
          <div style={{ font: `700 19px ${S.grotesk}`, letterSpacing: "-.02em" }}>Compartir chollazo</div>
          <button className="tap" onClick={close} aria-label="Cerrar" style={{ font: `400 20px ${S.grotesk}`, color: t.mid, padding: 4 }}>✕</button>
        </div>
        <div style={{ background: t.accent, color: t.onAccent, borderRadius: 20, padding: 18, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -22, bottom: -44, font: `700 160px/0.8 ${S.grotesk}`, letterSpacing: "-.06em", opacity: 0.12 }}>%</div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, position: "relative" }}>
            <div style={{ width: 24, height: 24, background: S.paper, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", font: `700 13px ${S.grotesk}`, color: t.onPaper, transform: "rotate(-7deg)" }}>%</div>
            <span style={{ font: `700 15px ${S.grotesk}`, letterSpacing: "-.03em" }}>PILLA</span>
          </div>
          <div style={{ font: `700 74px/0.82 ${S.grotesk}`, letterSpacing: "-.05em", margin: "16px 0 0", position: "relative" }}>−{deal.off}%</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", marginTop: 8 }}>
            <div>
              <div style={{ font: `600 14px ${S.grotesk}` }}>{deal.store}</div>
              <div style={{ font: `400 12px ${S.font}`, opacity: 0.8, marginTop: 2 }}>{deal.head}</div>
            </div>
            <div style={{ font: `500 10px ${S.mono}`, opacity: 0.7 }}>pilla.app</div>
          </div>
        </div>
        <div style={{ marginTop: 15, background: t.card, border: `1px solid ${t.line}`, borderRadius: 14, padding: "13px 15px", font: `400 14px/1.45 ${S.font}` }}>{text}</div>
        <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
          <a href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noopener noreferrer" onClick={close} style={optStyle(true)}>WhatsApp</a>
          {canNativeShare && <button className="tap" onClick={nativeShare} style={optStyle(false)}>Más…</button>}
          <button className="tap" onClick={copy} style={optStyle(false)}>Copiar</button>
        </div>
      </div>
    </div>
  );
}

