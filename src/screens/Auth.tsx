import { useState } from "react";
import { usePilla } from "../store";
import { googleLogin } from "../lib/supabase";
import { S, btn, inputStyle, screenCol } from "../theme";
import { BackButton, Icon, Label, LiveBg, Logo, rise } from "../components/ui";

export function Login() {
  const { theme: t, go, isCloud, demoLogin, signInGoogle, showToast, setAuthMode } = usePilla();
  const toForm = (m: "signup" | "login") => { setAuthMode(m); go("registro"); };

  const apple = () => (isCloud ? showToast("Entrar con Apple llegará muy pronto. De momento, usa tu email.") : demoLogin("inicio"));
  const google = () => (isCloud && !googleLogin ? showToast("Entrar con Google llegará muy pronto. De momento, usa tu email.") : signInGoogle());

  return (
    <div style={{ ...screenCol, padding: "0 26px", position: "relative", overflow: "hidden" }}>
      <LiveBg />
      <div aria-hidden className="pilla-rise" style={{ ...rise(1.6), position: "absolute", top: 110, left: 0, pointerEvents: "none" }}>
        <div style={{ font: `700 152px/0.8 ${S.grotesk}`, letterSpacing: "-.06em", opacity: 0.06, whiteSpace: "nowrap" }}>−60%</div>
      </div>
      <div style={{ marginTop: 66, position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
        <Logo size={104} animate />
        <div className="pilla-slide" style={{ font: `700 84px/0.82 ${S.grotesk}`, letterSpacing: "-.05em" }}>PILLA</div>
        <div className="pilla-rise" style={{ ...rise(1.2), font: `400 16px/1.45 ${S.font}`, color: t.mid, marginTop: -6 }}>El radar de chollos que trabaja por ti.</div>
      </div>
      <div className="pilla-rise" style={{ ...rise(1.45), marginTop: "auto", paddingBottom: "calc(30px + env(safe-area-inset-bottom))", display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
        {isCloud ? (
          <>
            <button className="tap" onClick={() => toForm("signup")} style={btn(t)}>Crear cuenta con email</button>
            {googleLogin && <button className="tap" onClick={google} style={btn(t, "outline")}>Continuar con Google</button>}
            <button className="tap" onClick={() => toForm("login")} style={btn(t, "outline")}>Ya tengo cuenta</button>
          </>
        ) : (
          <>
            <button className="tap" onClick={apple} style={btn(t)}>Continuar con Apple</button>
            <button className="tap" onClick={google} style={btn(t, "outline")}>Continuar con Google</button>
            <button className="tap" onClick={() => toForm("signup")} style={btn(t, "outline")}>Email</button>
          </>
        )}
        <div style={{ font: `400 12px/1.4 ${S.font}`, color: t.mid, textAlign: "center", marginTop: 8 }}>Al continuar aceptas los términos y la política de privacidad.</div>
      </div>
    </div>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Registro() {
  const { theme: t, signUp, signIn, resetPassword, signInGoogle, isCloud, authMode } = usePilla();
  const [mode, setMode] = useState<"signup" | "login">(authMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const signup = mode === "signup";
  const emailOk = EMAIL_RE.test(email.trim());
  const passOk = signup ? password.length >= 8 && /\d/.test(password) : password.length > 0;
  const ok = emailOk && passOk;

  const field = (bad: boolean) => ({
    background: t.card, border: `1px solid ${bad ? t.accent : t.line}`, borderRadius: 12,
    padding: "13px 15px", display: "flex", alignItems: "center", gap: 10,
  });

  const switchMode = () => {
    setMode(signup ? "login" : "signup");
    setTried(false);
    setError(null);
    setInfo(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    setError(null);
    setInfo(null);
    if (!ok || busy) return;
    setBusy(true);
    const r = signup ? await signUp(email.trim(), password) : await signIn(email.trim(), password);
    setBusy(false);
    if (!r.ok) setError(r.message ?? "Algo ha fallado.");
    else if (r.needsConfirm) {
      setInfo(`Te hemos enviado un correo a ${email.trim()}. Pulsa el enlace para confirmar tu cuenta y entrarás directamente.`);
      setPassword("");
    }
    // Si todo va bien, la app cambia de pantalla sola al detectar la sesión
  };

  const forgot = async () => {
    setError(null);
    if (!emailOk) { setTried(true); setError("Escribe tu correo y vuelve a pulsar."); return; }
    const r = await resetPassword(email.trim());
    if (r.ok) setInfo(`Te hemos enviado un correo a ${email.trim()} para entrar y cambiar la contraseña.`);
    else setError(r.message ?? "No se ha podido enviar el correo.");
  };

  const social = { display: "flex", alignItems: "center", justifyContent: "center", gap: 11, width: "100%", padding: 15, background: t.card, color: t.ink, border: `1px solid ${t.line}`, borderRadius: 14, font: `700 14px ${S.grotesk}` };
  const msgBox = (text: string, strong: boolean) => (
    <div role={strong ? "alert" : "status"} style={{ border: `1px solid ${strong ? t.accent : t.line}`, background: strong ? t.soft : t.card, borderRadius: 12, padding: "12px 14px", font: `500 13px/1.45 ${S.font}` }}>{text}</div>
  );

  return (
    <div className="scroll" style={{ ...screenCol, padding: "0 26px" }}>
      <div style={{ padding: "4px 0 2px" }}><BackButton /></div>
      <div style={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <Logo size={62} />
        <h1 style={{ margin: 0, font: `700 44px/0.9 ${S.grotesk}`, letterSpacing: "-.04em" }}>{signup ? "Crea tu radar" : "Hola de nuevo"}</h1>
      </div>
      <form onSubmit={submit} noValidate style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14 }}>
        <label>
          <Label style={{ marginBottom: 8 }}>CORREO ELECTRÓNICO</Label>
          <div style={field(tried && !emailOk)}>
            <input type="email" autoComplete="email" inputMode="email" placeholder="hola@correo.com" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle(t)} />
          </div>
          {tried && !emailOk && <div style={{ font: `500 11px ${S.font}`, marginTop: 6 }}>Revisa el correo, parece incompleto.</div>}
        </label>
        <label>
          <Label style={{ marginBottom: 8 }}>CONTRASEÑA</Label>
          <div style={field(tried && !passOk)}>
            <input type={showPass ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle(t)} />
            <button type="button" className="tap" onClick={() => setShowPass(v => !v)} aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"} style={{ display: "flex", color: t.mid }}>
              {showPass ? Icon.eye : Icon.eyeOff}
            </button>
          </div>
          {signup ? (
            <div style={{ font: `${tried && !passOk ? 600 : 400} 11px/1.4 ${S.font}`, color: tried && !passOk ? t.accent : t.mid, marginTop: 6, paddingLeft: 2 }}>
              {password.length >= 8 ? "✓" : "·"} Al menos 8 caracteres&nbsp;&nbsp;{/\d/.test(password) ? "✓" : "·"} Un número
            </div>
          ) : isCloud && (
            <button type="button" className="tap" onClick={forgot} style={{ font: `500 12px ${S.font}`, color: t.mid, marginTop: 8, textDecoration: "underline" }}>¿Has olvidado la contraseña?</button>
          )}
        </label>
        {error && msgBox(error, true)}
        {info && msgBox(info, false)}
        <button type="submit" className="tap" disabled={busy} style={{ ...btn(t), marginTop: 6, opacity: ok && !busy ? 1 : 0.55 }}>
          {busy ? "UN MOMENTO…" : signup ? "CREAR CUENTA" : "ENTRAR"}
        </button>
      </form>
      {(!isCloud || googleLogin) && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "22px 0 18px" }}>
            <div style={{ flex: 1, height: 1, background: t.line }} />
            <span style={{ font: `400 13px ${S.font}`, color: t.mid }}>o</span>
            <div style={{ flex: 1, height: 1, background: t.line }} />
          </div>
          <button className="tap" onClick={signInGoogle} style={social}>{Icon.google}Continuar con Google</button>
        </>
      )}
      <div style={{ textAlign: "center", padding: "22px 0 26px", font: `400 12px ${S.font}`, color: t.mid }}>
        {signup ? "¿Ya tienes cuenta? " : "¿Aún no tienes cuenta? "}
        <button className="tap" onClick={switchMode} style={{ color: t.ink, fontWeight: 700 }}>{signup ? "Inicia sesión" : "Créala aquí"}</button>
      </div>
    </div>
  );
}
