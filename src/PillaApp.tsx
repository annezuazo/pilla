import type { Screen } from "./data";
import { usePilla } from "./store";
import { S } from "./theme";
import { ShareSheet, StatusBar, TAB_SCREENS, TabBar, Toast } from "./components/chrome";
import { Login, Registro } from "./screens/Auth";
import { Bienvenida, Onboarding, Onboarding2 } from "./screens/Onboarding";
import { Chollazos, Detalle, Inicio } from "./screens/Deals";
import { Mapa, Tiendas } from "./screens/Stores";
import { Buscador } from "./screens/Buscador";
import { Avisos } from "./screens/Avisos";
import { Ajustes } from "./screens/Ajustes";
import { Francotirador } from "./screens/Francotirador";

const SCREENS: Record<Screen, () => JSX.Element> = {
  login: Login,
  registro: Registro,
  bienvenida: Bienvenida,
  onboarding2: Onboarding2,
  onboarding: Onboarding,
  inicio: Inicio,
  chollazos: Chollazos,
  detalle: Detalle,
  tiendas: Tiendas,
  mapa: Mapa,
  buscador: Buscador,
  avisos: Avisos,
  ajustes: Ajustes,
  francotirador: Francotirador,
};

/** `framed`: dentro del marco de móvil del escritorio (muestra barra de estado falsa) */
export function PillaApp({ framed }: { framed: boolean }) {
  const { theme: t, screen } = usePilla();
  const Current = SCREENS[screen];
  const withTabs = TAB_SCREENS.includes(screen);

  return (
    <div style={{
      width: "100%", height: "100%", background: t.bg, color: t.ink, colorScheme: t.mode,
      ["--skel1" as string]: t.skel1, ["--skel2" as string]: t.skel2,
      display: "flex", flexDirection: "column", fontFamily: S.font, position: "relative", overflow: "hidden",
      paddingTop: framed ? 0 : "env(safe-area-inset-top)",
    }}>
      {framed ? <StatusBar /> : <div style={{ height: 8, flexShrink: 0 }} />}
      <main key={screen} style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}>
        <Current />
      </main>
      {withTabs && <TabBar />}
      <ShareSheet />
      <Toast framed={framed} />
    </div>
  );
}
