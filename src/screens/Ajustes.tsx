import { useEffect, useState } from "react";
import { PALETTE } from "../data";
import { usePilla } from "../store";
import { S, screenCol } from "../theme";
import { Label, Title, Toggle } from "../components/ui";
import { askNotifications, install, isIOS, isStandalone } from "../notify";

function useInstallAvailable() {
  const [avail, setAvail] = useState(install.available());
  useEffect(() => {
    const off = install.subscribe(() => setAvail(install.available()));
    return () => { off(); };
  }, []);
  return avail;
}

export function Ajustes() {
  const { theme: t, accent, setAccent, notif, setNotif, follows, go, logout, showToast, user, isCloud } = usePilla();
  const canInstall = useInstallAvailable();
  const [iosHelp, setIosHelp] = useState(false);
  const accentName = PALETTE.find(o => o.hex === accent)?.name ?? "personalizado";
  const nFollows = Object.values(follows).filter(Boolean).length;

  const rowStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "13px 0", borderTop: `1px solid ${t.line}`, width: "100%" };

  const setPush = async (v: boolean) => {
    if (v) {
      const ok = await askNotifications();
      if (!ok) showToast("Activa las notificaciones de PILLA en los ajustes del móvil");
    }
    setNotif(n => ({ ...n, push: v }));
  };

  const doInstall = async () => {
    if (canInstall) {
      if (await install.prompt()) showToast("¡PILLA instalada!");
    } else {
      setIosHelp(v => !v);
    }
  };

  return (
    <div style={screenCol}>
      <Title>AJUSTES</Title>
      <div className="scroll" style={{ padding: "0 22px 22px", flex: 1 }}>
        {!isStandalone() && (
          <div style={{ background: t.accent, color: S.paper, borderRadius: 16, padding: 16, marginBottom: 18 }}>
            <div style={{ font: `700 17px ${S.grotesk}` }}>Instala PILLA en tu móvil</div>
            <div style={{ font: `400 13px/1.45 ${S.font}`, opacity: 0.85, marginTop: 6 }}>Con su icono, a pantalla completa y con avisos.</div>
            <button className="tap" onClick={doInstall} style={{ marginTop: 12, background: S.paper, color: t.accent, borderRadius: 10, padding: "10px 16px", font: `700 13px ${S.grotesk}` }}>
              {canInstall ? "INSTALAR" : "CÓMO INSTALARLA"}
            </button>
            {iosHelp && (
              <div style={{ font: `400 13px/1.5 ${S.font}`, marginTop: 12, opacity: 0.92 }}>
                {isIOS()
                  ? <>En Safari, toca <strong>Compartir</strong> (el cuadrado con la flecha) y luego <strong>Añadir a pantalla de inicio</strong>.</>
                  : <>En Chrome, abre el menú <strong>⋮</strong> y toca <strong>Instalar aplicación</strong> o <strong>Añadir a pantalla de inicio</strong>.</>}
              </div>
            )}
          </div>
        )}

        <Label style={{ padding: "4px 0 4px" }}>COLOR DE LA APP</Label>
        <div style={{ font: `400 12px/1.4 ${S.font}`, color: t.mid, marginBottom: 14 }}>El fondo es siempre blanco roto. Ahora: <strong style={{ color: t.accent }}>{accentName}</strong>.</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 10px", paddingBottom: 6 }}>
          {PALETTE.map(o => (
            <button key={o.hex} className="tap" onClick={() => setAccent(o.hex)} aria-pressed={o.hex === accent} aria-label={`Color ${o.name}`}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 56 }}>
              <span style={{ width: 46, height: 46, borderRadius: "50%", background: o.hex, boxShadow: o.hex === accent ? `0 0 0 3px ${S.bg},0 0 0 5px ${o.hex}` : "none" }} />
              <span style={{ font: `600 10px ${S.grotesk}`, color: t.mid }}>{o.name}</span>
            </button>
          ))}
        </div>

        <Label style={{ padding: "20px 0 4px" }}>MI RADAR</Label>
        <button className="tap" onClick={() => go("onboarding")} style={rowStyle}>
          <span>
            <span style={{ display: "block", font: `600 14px ${S.grotesk}` }}>Tiendas que sigo</span>
            <span style={{ display: "block", font: `400 11px ${S.font}`, color: t.mid, marginTop: 3 }}>{nFollows} seleccionadas</span>
          </span>
          <span style={{ font: `400 20px ${S.grotesk}`, color: t.mid }}>›</span>
        </button>

        <Label style={{ padding: "20px 0 4px" }}>CANALES</Label>
        <div style={rowStyle}>
          <div>
            <div style={{ font: `600 14px ${S.grotesk}` }}>Notificación push</div>
            <div style={{ font: `400 11px ${S.font}`, color: t.mid, marginTop: 3 }}>En este móvil</div>
          </div>
          <Toggle on={notif.push} onChange={setPush} label="Notificación push" />
        </div>
        <div style={{ ...rowStyle, opacity: 0.5 }}>
          <div>
            <div style={{ font: `600 14px ${S.grotesk}` }}>WhatsApp</div>
            <div style={{ font: `400 11px ${S.font}`, marginTop: 3 }}>Próximamente</div>
          </div>
          <Toggle on={false} disabled label="WhatsApp (próximamente)" />
        </div>

        <Label style={{ padding: "20px 0 4px" }}>CUÁNDO AVISARME</Label>
        <div style={rowStyle}>
          <span style={{ font: `600 14px ${S.grotesk}` }}>Cuando empieza una rebaja</span>
          <Toggle on={notif.start} onChange={v => setNotif(n => ({ ...n, start: v }))} label="Cuando empieza una rebaja" />
        </div>
        <div style={rowStyle}>
          <span style={{ font: `600 14px ${S.grotesk}` }}>Antes de que acabe</span>
          <Toggle on={notif.end} onChange={v => setNotif(n => ({ ...n, end: v }))} label="Antes de que acabe" />
        </div>

        <Label style={{ padding: "20px 0 4px" }}>CUENTA</Label>
        <div style={rowStyle}>
          <div style={{ minWidth: 0 }}>
            <div style={{ font: `600 14px ${S.grotesk}`, overflow: "hidden", textOverflow: "ellipsis" }}>{user?.email ?? "Modo demo"}</div>
            <div style={{ font: `400 11px/1.4 ${S.font}`, color: t.mid, marginTop: 3 }}>
              {user ? "Tus tiendas, rastreos y búsquedas se guardan en tu cuenta" : isCloud ? "Sin sesión" : "Todo se guarda solo en este móvil"}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 34, paddingTop: 22, borderTop: `1px solid ${t.line}` }}>
          <button className="tap" onClick={logout} style={{ width: "100%", padding: 15, border: `1px solid ${t.line}`, borderRadius: 12, font: `600 12px ${S.mono}`, letterSpacing: ".1em", textAlign: "center" }}>CERRAR SESIÓN</button>
        </div>
      </div>
    </div>
  );
}
