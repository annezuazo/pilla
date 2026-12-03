import { useEffect, useState } from "react";
import { PillaProvider, usePilla } from "./store";
import { PillaApp } from "./PillaApp";

// En móvil (o instalada) la app ocupa toda la pantalla.
// En un ordenador se muestra dentro de un marco de teléfono.
function useIsPhone() {
  const query = "(max-width: 520px), (display-mode: standalone)";
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setPhone(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return phone;
}

function Splash() {
  return (
    <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4efe6" }}>
      <div style={{ width: 72, height: 72, borderRadius: 21, background: "#6a1f2b", transform: "rotate(-7deg)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f7f3ec", font: "700 40px 'Space Grotesk', system-ui" }}>%</div>
    </div>
  );
}

/** Espera a saber si hay sesión antes de pintar la app (evita ver el login un instante) */
function Gate({ framed }: { framed: boolean }) {
  const { authReady } = usePilla();
  return authReady ? <PillaApp framed={framed} /> : <Splash />;
}

export default function App() {
  const phone = useIsPhone();

  if (phone) {
    return (
      <PillaProvider>
        <div style={{ height: "100dvh" }}>
          <Gate framed={false} />
        </div>
      </PillaProvider>
    );
  }

  return (
    <PillaProvider>
      <div style={{ minHeight: "100vh", background: "#e7e5df", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 20px", fontFamily: "'Archivo', system-ui, sans-serif" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ font: "700 22px 'Space Grotesk', system-ui", letterSpacing: "-.02em", color: "#14130f" }}>PILLA · radar de rebajas</div>
          <div style={{ font: "500 12px 'JetBrains Mono', monospace", color: "rgba(20,19,15,.55)", marginTop: 6 }}>
            Ábrela en el móvil para verla a pantalla completa e instalarla
          </div>
        </div>
        <div style={{ width: 362, height: 744, background: "#0c0c0b", borderRadius: 50, padding: 10, boxShadow: "0 26px 70px rgba(0,0,0,.28)", flexShrink: 0 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 40, overflow: "hidden", position: "relative" }}>
            <Gate framed />
          </div>
        </div>
      </div>
    </PillaProvider>
  );
}
