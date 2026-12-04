import { usePilla } from "./store";
import { PillaApp } from "./PillaApp";

function Splash() {
  const { theme: t } = usePilla();
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: t.bg }}>
      <div style={{ width: 72, height: 72, borderRadius: 21, background: t.accent, boxShadow: t.mode === "dark" ? `0 0 40px ${t.soft}` : "none", transform: "rotate(-7deg)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f7f3ec", font: "700 40px 'Space Grotesk', system-ui" }}>%</div>
    </div>
  );
}

/** Espera a saber si hay sesión antes de pintar la app (evita ver el login un instante) */
export function Gate({ framed }: { framed: boolean }) {
  const { authReady } = usePilla();
  return authReady ? <PillaApp framed={framed} /> : <Splash />;
}
