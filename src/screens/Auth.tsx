import { useState } from "react";
import { usePilla } from "../store";
import { S, btn, inputStyle, screenCol } from "../theme";
import { BackButton, Icon, Label, Logo } from "../components/ui";

export function Login() {
  const { theme: t, login, go } = usePilla();
  return (
    <div style={{ ...screenCol, padding: "0 26px", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", top: 110, left: 0, font: `700 152px/0.8 ${S.grotesk}`, letterSpacing: "-.06em", opacity: 0.07, pointerEvents: "none", whiteSpace: "nowrap" }}>−60%</div>
      <div style={{ marginTop: 66, position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
        <Logo size={104} ring={8} />
        <div style={{ font: `700 84px/0.82 ${S.grotesk}`, letterSpacing: "-.05em" }}>PILLA</div>
        <div style={{ font: `400 16px/1.45 ${S.font}`, color: t.mid, marginTop: -6 }}>El radar de chollos que trabaja por ti.</div>
      </div>
      <div style={{ marginTop: "auto", paddingBottom: "calc(30px + env(safe-area-inset-bottom))", display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
        <button className="tap" onClick={() => login("inicio")} style={btn(t)}>Continuar con Apple</button>
        <button className="tap" onClick={() => login("inicio")} style={btn(t, "outline")}>Continuar con Google</button>
        <button className="tap" onClick={() => go("registro")} style={btn(t, "outline")}>Email</button>
        <div style={{ font: `400 12px/1.4 ${S.font}`, color: t.mid, textAlign: "center", marginTop: 8 }}>Al continuar aceptas los términos y la política de privacidad.</div>
      </div>
    </div>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Registro() {
  const { theme: t, login, go } = usePilla();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [tried, setTried] = useState(false);

  const emailOk = EMAIL_RE.test(email.trim());
  const passOk = password.length >= 8 && /\d/.test(password);
  const ok = emailOk && passOk;

  const field = (bad: boolean) => ({
    background: S.card, border: `1px solid ${bad ? t.accent : t.line}`, borderRadius: 12,
    padding: "13px 15px", display: "flex", alignItems: "center", gap: 10,
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (ok) login("bienvenida");
  };

  const social = { display: "flex", alignItems: "center", justifyContent: "center", gap: 11, width: "100%", padding: 15, background: S.card, color: t.accent, border: `1px solid ${t.line}`, borderRadius: 14, font: `700 14px ${S.grotesk}` };

  return (
    <div className="scroll" style={{ ...screenCol, padding: "0 26px" }}>
      <div style={{ padding: "4px 0 2px" }}><BackButton /></div>
      <div style={{ marginTop: 8, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <Logo size={62} ring={5} />
        <h1 style={{ margin: 0, font: `700 44px/0.9 ${S.grotesk}`, letterSpacing: "-.04em" }}>Crea tu radar</h1>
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
            <input type={showPass ? "text" : "password"} autoComplete="new-password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle(t)} />
            <button type="button" className="tap" onClick={() => setShowPass(v => !v)} aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"} style={{ display: "flex", color: t.mid }}>
              {showPass ? Icon.eye : Icon.eyeOff}
            </button>
          </div>
          <div style={{ font: `${tried && !passOk ? 600 : 400} 11px/1.4 ${S.font}`, color: tried && !passOk ? t.accent : t.mid, marginTop: 6, paddingLeft: 2 }}>
            {password.length >= 8 ? "✓" : "·"} Al menos 8 caracteres&nbsp;&nbsp;{/\d/.test(password) ? "✓" : "·"} Un número
          </div>
        </label>
        <button type="submit" className="tap" style={{ ...btn(t), marginTop: 6, opacity: ok ? 1 : 0.55 }}>CREAR CUENTA</button>
      </form>
      <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "22px 0 18px" }}>
        <div style={{ flex: 1, height: 1, background: t.line }} />
        <span style={{ font: `400 13px ${S.font}`, color: t.mid }}>o</span>
        <div style={{ flex: 1, height: 1, background: t.line }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button className="tap" onClick={() => login("bienvenida")} style={social}>{Icon.google}Continuar con Google</button>
        <button className="tap" onClick={() => login("bienvenida")} style={social}>{Icon.apple}Continuar con Apple</button>
      </div>
      <div style={{ textAlign: "center", padding: "22px 0 26px", font: `400 12px ${S.font}`, color: t.mid }}>
        ¿Ya tienes cuenta? <button className="tap" onClick={() => go("login")} style={{ color: t.accent, fontWeight: 700 }}>Inicia sesión</button>
      </div>
    </div>
  );
}
