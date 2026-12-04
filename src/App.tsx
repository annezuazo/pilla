import { lazy, Suspense, useEffect, useState } from "react";
import { PillaProvider } from "./store";
import { Gate } from "./Gate";

// La web de presentación solo se descarga en el ordenador
const Landing = lazy(() => import("./landing/Landing").then(m => ({ default: m.Landing })));

// En el móvil (o con la app instalada) siempre se abre la app a pantalla completa.
// En el ordenador: "/" es la web de presentación y "/app" la app dentro de un marco de móvil.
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

const isAppPath = () => window.location.pathname.replace(/\/+$/, "") === "/app";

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

  if (!isAppPath()) {
    return (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#17110f" }} />}>
        <Landing />
      </Suspense>
    );
  }

  return (
    <PillaProvider>
      <div style={{ minHeight: "100vh", background: "#17110f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 20px", fontFamily: "'Archivo', system-ui, sans-serif" }}>
        <a href="/" style={{ position: "fixed", top: 22, left: 26, color: "rgba(247,243,236,.7)", font: "600 14px 'Space Grotesk', system-ui", textDecoration: "none" }}>← PILLA</a>
        <div style={{ width: 362, height: 744, background: "#0b0807", borderRadius: 52, padding: 10, boxShadow: "0 0 0 1px rgba(247,243,236,.08), 0 50px 90px rgba(0,0,0,.55), 0 0 120px rgba(255,61,87,.12)", flexShrink: 0 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 42, overflow: "hidden", position: "relative" }}>
            <Gate framed />
          </div>
        </div>
        <div style={{ font: "500 13px 'Space Grotesk', system-ui", color: "rgba(247,243,236,.5)", marginTop: 18 }}>
          Ábrela en el móvil para instalarla
        </div>
      </div>
    </PillaProvider>
  );
}
