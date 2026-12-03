import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Las claves se ponen en Vercel (Settings → Environment Variables) o en un archivo .env.local:
//   VITE_SUPABASE_URL=https://xxxx.supabase.co
//   VITE_SUPABASE_ANON_KEY=eyJ...   (la clave "anon" / "publishable", es pública)
//   VITE_GOOGLE_LOGIN=true          (solo cuando hayas activado Google en Supabase)
// Sin claves, la app funciona en "modo demo" guardando todo solo en el móvil.

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const cloud: SupabaseClient | null =
  url && key ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;

export const googleLogin = import.meta.env.VITE_GOOGLE_LOGIN === "true";

/** Traduce los errores más comunes de Supabase */
export function authError(msg: string) {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Correo o contraseña incorrectos.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Ya hay una cuenta con ese correo. Inicia sesión.";
  if (m.includes("email not confirmed")) return "Confirma tu correo: te enviamos un enlace al registrarte.";
  if (m.includes("rate limit")) return "Demasiados intentos. Espera un minuto y vuelve a probar.";
  if (m.includes("password")) return "La contraseña no es válida (mínimo 8 caracteres y un número).";
  if (m.includes("fetch")) return "Sin conexión. Revisa internet y vuelve a probar.";
  return "Algo ha fallado: " + msg;
}
