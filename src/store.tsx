import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { STORES, type Deal, type Screen } from "./data";
import { makeTheme, type Theme } from "./theme";

// ─── Estado que se guarda en el móvil (localStorage) ────────────────────────

function usePersistent<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem("pilla:" + key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("pilla:" + key, JSON.stringify(value));
    } catch {
      /* sin almacenamiento: seguimos en memoria */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export interface Tracker {
  url: string;
  name: string;
  price: number;
  target: number;
}

type Picks = Record<string, boolean>;

function usePillaState() {
  // Sesión y preferencias (persisten)
  const [loggedIn, setLoggedIn] = usePersistent("session", false);
  const [accent, setAccent] = usePersistent("accent", "#6a1f2b");
  const [follows, setFollows] = usePersistent<Picks>("follows", Object.fromEntries(STORES.map(s => [s.name, s.follow])));
  const [brands, setBrands] = usePersistent<Picks>("brands", {});
  const [notif, setNotif] = usePersistent("notif", { push: true, start: true, end: true });
  const [trackers, setTrackers] = usePersistent<Tracker[]>("trackers", []);
  const [savedSearches, setSavedSearches] = usePersistent<string[]>("searches", []);

  // Navegación
  const [screen, setScreen] = useState<Screen>(loggedIn ? "inicio" : "login");
  const [, setStack] = useState<Screen[]>([]);
  const [deal, setDeal] = useState<Deal | null>(null);

  // Estado de sesión de uso (se mantiene al cambiar de pantalla)
  const [category, setCategory] = useState("TODO");
  const [query, setQuery] = useState("zapatillas running");
  const [filters, setFilters] = useState<string[]>(["−40% o más"]);
  const [sharing, setSharing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((s: Screen) => {
    setStack(prev => [...prev, screen].slice(-30));
    setScreen(s);
  }, [screen]);

  /** Ir a una pestaña principal: vacía el historial */
  const tab = useCallback((s: Screen) => {
    setStack([]);
    setScreen(s);
  }, []);

  const goBack = useCallback(() => {
    setStack(prev => {
      const next = [...prev];
      setScreen(next.pop() ?? "inicio");
      return next;
    });
  }, []);

  const openDeal = useCallback((d: Deal) => {
    setDeal(d);
    go("detalle");
  }, [go]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const login = useCallback((next: Screen) => {
    setLoggedIn(true);
    setStack([]);
    setScreen(next);
  }, [setLoggedIn]);

  const logout = useCallback(() => {
    setLoggedIn(false);
    setStack([]);
    setScreen("login");
  }, [setLoggedIn]);

  const theme: Theme = useMemo(() => makeTheme(accent), [accent]);

  return {
    theme, accent, setAccent,
    screen, go, tab, goBack, openDeal, deal,
    loggedIn, login, logout,
    follows, setFollows, brands, setBrands, notif, setNotif,
    trackers, setTrackers, savedSearches, setSavedSearches,
    category, setCategory, query, setQuery, filters, setFilters,
    sharing, setSharing, toast, showToast, hideToast,
  };
}

export type PillaState = ReturnType<typeof usePillaState>;

const Ctx = createContext<PillaState | null>(null);

export function PillaProvider({ children }: { children: ReactNode }) {
  const state = usePillaState();
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}

export function usePilla() {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePilla debe usarse dentro de <PillaProvider>");
  return v;
}

/** Simula una carga breve (esqueletos) cada vez que cambia `key` */
export function useFakeLoading(ms: number, key: unknown = null) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), ms);
    return () => clearTimeout(t);
  }, [ms, key]);
  return loading;
}
