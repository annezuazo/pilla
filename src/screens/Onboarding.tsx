import { ONB_BRANDS, ONB_CATALOG } from "../data";
import { usePilla } from "../store";
import { S, btn, screenCol } from "../theme";
import { BackButton, Label, LiveBg, Logo, rise } from "../components/ui";

export function Bienvenida() {
  const { theme: t, go } = usePilla();
  return (
    <div style={{ ...screenCol, padding: "0 26px", position: "relative", overflow: "hidden" }}>
      <LiveBg />
      <div aria-hidden className="pilla-rise" style={{ ...rise(1.4), position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ font: `700 260px/1 ${S.grotesk}`, letterSpacing: "-.08em", opacity: 0.05 }}>%</div>
      </div>
      <div style={{ marginTop: 72, position: "relative" }}><Logo size={80} animate /></div>
      <div style={{ marginTop: 28, position: "relative" }}>
        <h1 className="pilla-slide" style={{ margin: 0, font: `700 52px/0.9 ${S.grotesk}`, letterSpacing: "-.04em" }}>Bienvenido<br />a PILLA<span style={{ color: t.accent }}>.</span></h1>
        <div className="pilla-rise" style={{ ...rise(1.1), font: `400 16px/1.5 ${S.font}`, color: t.mid, marginTop: 16 }}>El radar de chollos<br />que trabaja por ti.</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8, marginTop: 28, position: "relative" }}>
        {["−60% en Prozis hoy", "Mínimo histórico en Nike", "Alerta Gymshark activa"].map((x, i) => (
          <div key={x} className="pilla-rise" style={{ ...rise(1.5 + i * 0.45), display: "flex", alignItems: "center", gap: 8, font: `500 12px ${S.mono}`, letterSpacing: ".04em", padding: "8px 12px", border: `1px solid ${t.line}`, background: t.card, borderRadius: 10, color: t.ink }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: t.accent, boxShadow: `0 0 10px ${t.accent}` }} />{x}
          </div>
        ))}
      </div>
      <div className="pilla-rise" style={{ ...rise(2.6), marginTop: "auto", paddingBottom: "calc(36px + env(safe-area-inset-bottom))", position: "relative" }}>
        <button className="tap" onClick={() => go("onboarding2")} style={{ ...btn(t), padding: 20 }}>EMPEZAR</button>
        <div style={{ font: `400 11px/1.4 ${S.font}`, color: t.mid, textAlign: "center", marginTop: 12 }}>Gratis · Sin tarjeta · Sin spam</div>
      </div>
    </div>
  );
}

/** Selección de marcas: mínimo 3. Las elegidas pasan a "seguidas". */
export function Onboarding2() {
  const { theme: t, brands, setBrands, setFollows, tab } = usePilla();
  const count = ONB_BRANDS.filter(b => brands[b]).length;
  const ready = count >= 3;

  const finish = () => {
    if (!ready) return;
    setFollows(prev => {
      const next = { ...prev };
      for (const b of ONB_BRANDS) if (brands[b]) next[b] = true;
      return next;
    });
    tab("inicio");
  };

  return (
    <div style={screenCol}>
      <div style={{ padding: "16px 26px 0", flexShrink: 0 }}>
        <Label style={{ letterSpacing: ".16em" }}>ÚLTIMO PASO · PERSONALIZA TU RADAR</Label>
        <h1 style={{ margin: "10px 0 0", font: `700 34px/0.92 ${S.grotesk}`, letterSpacing: "-.04em" }}>Elige al menos 3<br />marcas que te flipen.</h1>
        <div style={{ display: "flex", gap: 5, marginTop: 14, alignItems: "center" }} aria-label={`${Math.min(count, 3)} de 3 marcas`}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < count ? t.accent : t.line, transition: "background .2s" }} />
          ))}
          <div style={{ font: `600 11px ${S.mono}`, color: t.mid, marginLeft: 8 }}>{Math.min(count, 3)}/3</div>
        </div>
      </div>
      <div className="scroll" style={{ padding: "16px 26px 0", flex: 1 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {ONB_BRANDS.map(name => {
            const on = !!brands[name];
            return (
              <button key={name} className="tap pilla-rise" aria-pressed={on} onClick={() => setBrands(p => ({ ...p, [name]: !p[name] }))}
                style={{ ...rise(0.1 + ONB_BRANDS.indexOf(name) * 0.04), padding: "11px 16px", borderRadius: 10, border: `1px solid ${on ? t.accent : t.line}`, background: on ? t.accent : "transparent", color: on ? t.onAccent : t.ink, font: `600 13px ${S.grotesk}`, transition: "background .15s, color .15s" }}>
                {on ? `✓ ${name}` : name}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: "14px 26px calc(30px + env(safe-area-inset-bottom))", flexShrink: 0 }}>
        <button className="tap" onClick={finish} disabled={!ready} style={{ ...btn(t), padding: 20, opacity: ready ? 1 : 0.38, transition: "opacity .2s" }}>
          {ready ? `CONTINUAR · ${count} marcas elegidas` : `CONTINUAR · Elige ${3 - count} más`}
        </button>
      </div>
    </div>
  );
}

/** Editar tiendas seguidas (desde Ajustes) */
export function Onboarding() {
  const { theme: t, follows, setFollows, goBack } = usePilla();
  const count = ONB_CATALOG.filter(n => follows[n]).length;
  return (
    <div style={screenCol}>
      <div style={{ padding: "8px 26px 4px", flexShrink: 0 }}>
        <BackButton />
        <h1 style={{ margin: "6px 0 0", font: `700 38px/0.92 ${S.grotesk}`, letterSpacing: "-.04em" }}>Tus tiendas favoritas</h1>
        <div style={{ font: `400 13px/1.45 ${S.font}`, color: t.mid, marginTop: 10 }}>Las seguimos por ti y tu inicio se llena de sus rebajas y chollazos.</div>
      </div>
      <div className="scroll" style={{ padding: "18px 26px 0", flex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: 10 }}>
          {ONB_CATALOG.map(name => {
            const on = !!follows[name];
            return (
              <button key={name} className="tap" aria-pressed={on} onClick={() => setFollows(p => ({ ...p, [name]: !p[name] }))}
                style={{ display: "flex", alignItems: "center", gap: 11, padding: "13px 14px", borderRadius: 14, border: `1px solid ${on ? t.accent : t.line}`, background: on ? t.accent : "transparent", color: on ? t.onAccent : t.ink }}>
                <span style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", font: `700 14px ${S.grotesk}`, border: `1px solid ${on ? "rgba(247,243,236,.4)" : t.line}`, background: on ? "rgba(247,243,236,.16)" : "transparent" }}>{name[0]}</span>
                <span style={{ font: `600 14px ${S.grotesk}`, flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
                {on && <span style={{ font: `700 13px ${S.grotesk}` }}>✓</span>}
              </button>
            );
          })}
        </div>
      </div>
      <div style={{ padding: "14px 26px calc(26px + env(safe-area-inset-bottom))", flexShrink: 0 }}>
        <button className="tap" onClick={goBack} style={btn(t)}>
          GUARDAR · {count === 0 ? "ninguna seleccionada" : `${count} tienda${count === 1 ? "" : "s"}`}
        </button>
      </div>
    </div>
  );
}
