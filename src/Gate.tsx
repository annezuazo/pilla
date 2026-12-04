import { usePilla } from "./store";
import { PillaApp } from "./PillaApp";

function Splash() {
  const { accent } = usePilla();
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4efe6" }}>
      <div style={{ width: 72, height: 72, borderRadius: 21, background: accent, transform: "rotate(-7deg)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f7f3ec", font: "700 40px 'Space Grotesk', system-ui" }}>%</div>
    </div>
  );
}

/** Espera a saber si hay sesión antes de pintar la app (evita ver el login un instante) */
export function Gate({ framed }: { framed: boolean }) {
  const { authReady } = usePilla();
  return authReady ? <PillaApp framed={framed} /> : <Splash />;
}
