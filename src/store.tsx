import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { STORES, type Deal, type Screen } from "./data";
import { makeTheme, type Mode, type Theme } from "./theme";
import { applyAppIcon } from "./appIcon";
import { authError, cloud } from "./lib/supabase";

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
export type Notice = { text: string; title?: string; onTap?: () => void; ms?: number; id?: number };
type Notif = { push: boolean; start: boolean; end: boolean };
export type AuthResult = { ok: boolean; message?: string; needsConfirm?: boolean };

const DEFAULT_FOLLOWS: Picks = Object.fromEntries(STORES.map(s => [s.name, s.follow]));

function usePillaState() {
  // Preferencias (en el móvil y, con cuenta, también en la nube)
  const [demoSession, setDemoSession] = usePersistent("session", false);
  const [accent, setAccent] = usePersistent("accent", "#ff3d57");
  const [mode, setMode] = usePersistent<Mode>("mode", "dark");
  const [follows, setFollows] = usePersistent<Picks>("follows", DEFAULT_FOLLOWS);
  const [brands, setBrands] = usePersistent<Picks>("brands", {});
  const [notif, setNotif] = usePersistent<Notif>("notif", { push: true, start: true, end: true });
  const [trackers, setTrackers] = usePersistent<Tracker[]>("trackers", []);
  const [savedSearches, setSavedSearches] = usePersistent<string[]>("searches", []);

  // Cuenta real (Supabase)
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!cloud);
  const [synced, setSynced] = useState(false);
  const loggedIn = cloud ? !!user : demoSession;

  // Navegación
  const [screen, setScreen] = useState<Screen>(!cloud && demoSession ? "inicio" : "login");
  const screenRef = useRef(screen);
  screenRef.current = screen;
  const [, setStack] = useState<Screen[]>([]);
  const bootWithSession = useRef(false);
  const [deal, setDeal] = useState<Deal | null>(null);

  // Estado de uso (se mantiene al cambiar de pantalla)
  const [category, setCategory] = useState("TODO");
  const [query, setQuery] = useState("zapatillas running");
  const [filters, setFilters] = useState<string[]>(["−40% o más"]);
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  const [sharing, setSharing] = useState(false);
  const [toast, setToast] = useState<Notice | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((s: Screen) => {
    const from = screenRef.current; // leerlo ya: el actualizador se ejecuta más tarde
    screenRef.current = s;
    setStack(prev => [...prev, from].slice(-30));
    setScreen(s);
  }, []);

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

  /** Notificación tipo banner (como las de la web). Sin título, sale "PILLA". */
  const notify = useCallback((n: Notice) => {
    setToast({ ...n, id: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), n.ms ?? 4200);
  }, []);
  const showToast = useCallback((text: string) => notify({ text }), [notify]);

  const hideToast = useCallback(() => {
    setToast(null);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  // ─── Sesión ───────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!cloud) return;
    cloud.auth.getSession().then(({ data }) => {
      const u = data.session?.user ?? null;
      // Con sesión guardada, directos al inicio: nada de ver el login un instante
      if (u) { bootWithSession.current = true; setScreen("inicio"); }
      setUser(u);
      setAuthReady(true);
    });
    const { data } = cloud.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  // Al entrar con cuenta: descarga sus datos (o sube los del móvil si es nueva)
  const userId = user?.id;
  useEffect(() => {
    if (!cloud || !userId) {
      setSynced(false);
      return;
    }
    const db = cloud;
    let cancelled = false;
    (async () => {
      const [{ data: profile, error: e1 }, { data: trs, error: e2 }, { data: srs, error: e3 }] = await Promise.all([
        db.from("profiles").select("accent, follows, brands, notif").eq("id", userId).maybeSingle(),
        db.from("trackers").select("url, name, price, target").order("created_at", { ascending: false }),
        db.from("saved_searches").select("query").order("created_at", { ascending: false }),
      ]);
      if (cancelled) return;
      if (e1 || e2 || e3) {
        // No sobrescribimos nada si no hemos podido leer la nube
        showToast("No se han podido cargar tus datos. Revisa la conexión.");
        if (screenRef.current === "login" || screenRef.current === "registro") { setStack([]); setScreen("inicio"); }
        return;
      }
      const isNew = !profile;
      if (profile) {
        if (profile.accent) setAccent(profile.accent);
        if (profile.follows) setFollows(profile.follows);
        if (profile.brands) setBrands(profile.brands);
        if (profile.notif) setNotif(profile.notif);
      } else {
        await db.from("profiles").upsert({ id: userId, accent, follows, brands, notif });
      }
      if (trs && trs.length) setTrackers(trs.map(x => ({ ...x, price: Number(x.price), target: Number(x.target) })));
      else if (trackers.length) await db.from("trackers").upsert(trackers.map(x => ({ ...x, user_id: userId })), { onConflict: "user_id,url" });
      if (srs && srs.length) setSavedSearches(srs.map(x => x.query));
      else if (savedSearches.length) await db.from("saved_searches").upsert(savedSearches.map(q => ({ query: q, user_id: userId })), { onConflict: "user_id,query" });
      if (cancelled) return;
      setSynced(true);
      if (screenRef.current === "login" || screenRef.current === "registro") {
        setStack([]);
        setScreen(isNew ? "bienvenida" : "inicio");
      } else if (isNew && bootWithSession.current) {
        // Recién confirmado el correo: primera vez en la app
        setStack([]);
        setScreen("bienvenida");
      }
      bootWithSession.current = false;
    })();
    return () => { cancelled = true; };
  }, [userId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Guarda las preferencias en la nube (agrupando cambios seguidos)
  useEffect(() => {
    if (!cloud || !userId || !synced) return;
    const db = cloud;
    const t = setTimeout(() => {
      db.from("profiles").upsert({ id: userId, accent, follows, brands, notif, updated_at: new Date().toISOString() }).then(); // .then() hace que se envíe
    }, 700);
    return () => clearTimeout(t);
  }, [userId, synced, accent, follows, brands, notif]);

  /** Modo demo: entra sin cuenta */
  const demoLogin = useCallback((next: Screen) => {
    setDemoSession(true);
    setStack([]);
    setScreen(next);
  }, [setDemoSession]);

  const signUp = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (!cloud) { demoLogin("bienvenida"); return { ok: true }; }
    const { data, error } = await cloud.auth.signUp({ email, password, options: { emailRedirectTo: location.origin } });
    if (error) return { ok: false, message: authError(error.message) };
    // Supabase no da error si el correo ya existe: devuelve un usuario sin identidades
    if (data.user && data.user.identities?.length === 0) return { ok: false, message: "Ya hay una cuenta con ese correo. Inicia sesión." };
    if (!data.session) return { ok: true, needsConfirm: true };
    return { ok: true };
  }, [demoLogin]);

  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    if (!cloud) { demoLogin("inicio"); return { ok: true }; }
    const { error } = await cloud.auth.signInWithPassword({ email, password });
    return error ? { ok: false, message: authError(error.message) } : { ok: true };
  }, [demoLogin]);

  const signInGoogle = useCallback(async () => {
    if (!cloud) return demoLogin("inicio");
    const { error } = await cloud.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin } });
    if (error) showToast(authError(error.message));
  }, [demoLogin, showToast]);

  const resetPassword = useCallback(async (email: string): Promise<AuthResult> => {
    if (!cloud) return { ok: false, message: "Disponible cuando la app tenga cuentas reales." };
    const { error } = await cloud.auth.resetPasswordForEmail(email, { redirectTo: location.origin });
    return error ? { ok: false, message: authError(error.message) } : { ok: true };
  }, []);

  const logout = useCallback(async () => {
    if (cloud) await cloud.auth.signOut();
    else setDemoSession(false);
    setTrackers([]);
    setSavedSearches([]);
    setBrands({});
    setFollows(DEFAULT_FOLLOWS);
    setStack([]);
    setScreen("login");
  }, [setDemoSession, setTrackers, setSavedSearches, setBrands, setFollows]);

  // ─── Rastreos y búsquedas (móvil + nube) ──────────────────────────────────

  const addTracker = useCallback((tr: Tracker) => {
    setTrackers(p => [tr, ...p.filter(x => x.url !== tr.url)]);
    if (cloud && userId) cloud.from("trackers").upsert({ ...tr, user_id: userId }, { onConflict: "user_id,url" }).then();
  }, [setTrackers, userId]);

  const removeTracker = useCallback((url: string) => {
    setTrackers(p => p.filter(x => x.url !== url));
    if (cloud && userId) cloud.from("trackers").delete().eq("user_id", userId).eq("url", url).then();
  }, [setTrackers, userId]);

  const addSearch = useCallback((q: string) => {
    setSavedSearches(p => (p.includes(q) ? p : [q, ...p].slice(0, 20)));
    if (cloud && userId) cloud.from("saved_searches").upsert({ query: q, user_id: userId }, { onConflict: "user_id,query" }).then();
  }, [setSavedSearches, userId]);

  const removeSearch = useCallback((q: string) => {
    setSavedSearches(p => p.filter(x => x !== q));
    if (cloud && userId) cloud.from("saved_searches").delete().eq("user_id", userId).eq("query", q).then();
  }, [setSavedSearches, userId]);

  const theme: Theme = useMemo(() => makeTheme(accent, mode), [accent, mode]);
  useEffect(() => applyAppIcon(theme.accent, mode), [theme.accent, mode]);
  // Fondo de la página y color de la barra del navegador (no en la web de presentación)
  useEffect(() => {
    if (document.querySelector(".lp")) return;
    document.body.style.background = theme.bg;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.bg);
  }, [theme.bg]);

  return {
    theme, accent, setAccent, mode, setMode,
    screen, go, tab, goBack, openDeal, deal,
    isCloud: !!cloud, authReady, user, loggedIn,
    demoLogin, signUp, signIn, signInGoogle, resetPassword, logout,
    follows, setFollows, brands, setBrands, notif, setNotif,
    trackers, addTracker, removeTracker, savedSearches, addSearch, removeSearch,
    category, setCategory, query, setQuery, filters, setFilters,
    authMode, setAuthMode,
    sharing, setSharing, toast, showToast, notify, hideToast,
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
