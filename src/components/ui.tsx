import { useRef, type CSSProperties, type ReactNode } from "react";
import { useFlowField } from "../lib/flow";
import { usePilla } from "../store";
import { S, label, rgba } from "../theme";

export function Logo({ size, animate = false }: { size: number; animate?: boolean }) {
  const { theme: t } = usePilla();
  return (
    <div
      aria-hidden
      className={animate ? "pilla-drop" : undefined}
      style={{
        width: size, height: size, flexShrink: 0,
        background: t.accent, borderRadius: size * 0.29,
        display: "flex", alignItems: "center", justifyContent: "center",
        font: `700 ${Math.round(size * 0.57)}px ${S.grotesk}`, color: S.paper,
        transform: "rotate(-7deg)",
        transition: "background .2s",
        boxShadow: t.mode === "dark" && size >= 48 ? `0 0 ${Math.round(size * 0.45)}px ${rgba(t.accent, 0.38)}` : undefined,
      }}
    ><span className={animate ? "pilla-pop" : undefined}>%</span></div>
  );
}

export function BackButton({ size = 24 }: { size?: number }) {
  const { goBack } = usePilla();
  return (
    <button type="button" className="tap" onClick={goBack} aria-label="Volver"
      style={{ font: `400 ${size}px/1 ${S.grotesk}`, width: 32, height: 36, display: "flex", alignItems: "center" }}>
      ‹
    </button>
  );
}

export function Title({ children, sub, right }: { children: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  const { theme: t } = usePilla();
  return (
    <div style={{ padding: "10px 22px 12px", flexShrink: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, font: `700 30px/0.95 ${S.grotesk}`, letterSpacing: "-.03em" }}>{children}</h1>
        {right}
      </div>
      {sub && <div style={{ font: `500 11px ${S.mono}`, color: t.mid, marginTop: 8 }}>{sub}</div>}
    </div>
  );
}

export function SubHeader({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 22px 8px", flexShrink: 0 }}>
      <BackButton />
      <h1 style={{ margin: 0, font: `700 24px/0.95 ${S.grotesk}`, letterSpacing: "-.02em" }}>{children}</h1>
    </div>
  );
}

export function Label({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const { theme: t } = usePilla();
  return <div style={{ ...label(t), ...style }}>{children}</div>;
}

export function Chip({ active, onClick, children, size = 12 }: { active: boolean; onClick: () => void; children: ReactNode; size?: number }) {
  const { theme: t } = usePilla();
  return (
    <button className="tap" onClick={onClick} aria-pressed={active}
      style={{
        font: `${active ? 600 : 500} ${size}px ${S.grotesk}`, padding: "8px 13px",
        background: active ? t.accent : "transparent", color: active ? t.onAccent : t.ink,
        border: `1px solid ${active ? t.accent : t.line}`, borderRadius: 8,
        transition: "background .15s, color .15s", whiteSpace: "nowrap",
      }}>
      {children}
    </button>
  );
}

export function Toggle({ on, onChange, label: aria, disabled }: { on: boolean; onChange?: (v: boolean) => void; label: string; disabled?: boolean }) {
  const { theme: t } = usePilla();
  return (
    <button className="tap" role="switch" aria-checked={on} aria-label={aria} disabled={disabled}
      onClick={() => onChange?.(!on)}
      style={{ width: 42, height: 24, borderRadius: 13, background: on ? t.accent : t.line, position: "relative", flexShrink: 0, transition: "background .2s" }}>
      <span style={{ position: "absolute", top: 2, left: on ? 20 : 2, width: 20, height: 20, borderRadius: "50%", background: S.paper, transition: "left .2s" }} />
    </button>
  );
}

export function SkeletonRows({ n = 3, thumb = 68 }: { n?: number; thumb?: number }) {
  const { theme: t } = usePilla();
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} aria-hidden style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderTop: `1px solid ${t.line}` }}>
          <div className="pilla-skel" style={{ width: thumb, height: 38, borderRadius: 6, flexShrink: 0 }} />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 9 }}>
            <div className="pilla-skel" style={{ width: "55%", height: 13, borderRadius: 4 }} />
            <div className="pilla-skel" style={{ width: "75%", height: 11, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </>
  );
}

export function Row({ onClick, children, style }: { onClick?: () => void; children: ReactNode; style?: CSSProperties }) {
  const { theme: t } = usePilla();
  const base: CSSProperties = { display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderTop: `1px solid ${t.line}`, width: "100%", ...style };
  return onClick
    ? <button className="tap" onClick={onClick} style={base}>{children}</button>
    : <div style={base}>{children}</div>;
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  const { theme: t } = usePilla();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 36px 40px" }}>
      <div style={{ marginBottom: 22 }}>{icon}</div>
      <div style={{ font: `700 22px/1.1 ${S.grotesk}`, letterSpacing: "-.02em" }}>{title}</div>
      <div style={{ font: `400 13px/1.55 ${S.font}`, color: t.mid, marginTop: 10 }}>{text}</div>
      {action}
    </div>
  );
}

export function RadarIcon({ crossed = false, size = 80 }: { crossed?: boolean; size?: number }) {
  const { theme: t } = usePilla();
  const c = t.line;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden>
      <circle cx="40" cy="40" r="38" stroke={c} strokeWidth="2" />
      <circle cx="40" cy="40" r="25" stroke={c} strokeWidth="2" />
      <circle cx="40" cy="40" r="11" stroke={c} strokeWidth="2" />
      <line x1="40" y1="2" x2="40" y2="14" stroke={c} strokeWidth="2" />
      <line x1="40" y1="66" x2="40" y2="78" stroke={c} strokeWidth="2" />
      <line x1="2" y1="40" x2="14" y2="40" stroke={c} strokeWidth="2" />
      <line x1="66" y1="40" x2="78" y2="40" stroke={c} strokeWidth="2" />
      {crossed && <line x1="22" y1="22" x2="58" y2="58" stroke={rgba(t.accent, 0.3)} strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

export const Icon = {
  search: <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><circle cx="8" cy="8" r="5.5" /><line x1="12.2" y1="12.2" x2="16" y2="16" /></svg>,
  scope: <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><circle cx="10" cy="10" r="6.2" /><line x1="10" y1="0.6" x2="10" y2="4" /><line x1="10" y1="16" x2="10" y2="19.4" /><line x1="0.6" y1="10" x2="4" y2="10" /><line x1="16" y1="10" x2="19.4" y2="10" /><circle cx="10" cy="10" r="1.4" fill="currentColor" stroke="none" /></svg>,
  share: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" /><line x1="8.2" y1="10.8" x2="15.8" y2="6.2" /><line x1="8.2" y1="13.2" x2="15.8" y2="17.8" /></svg>,
  link: <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M8 12a3 3 0 004.2 0l3-3a3 3 0 10-4.2-4.2L9.6 6" /><path d="M12 8a3 3 0 00-4.2 0l-3 3A3 3 0 109 15.2L10.4 14" /></svg>,
  eye: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="2.6" /></svg>,
  eyeOff: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M2 12s3.5-7 10-7c2 0 3.7.6 5.2 1.5M22 12s-3.5 7-10 7c-2 0-3.7-.6-5.2-1.5" /><path d="M9.9 9.9a3 3 0 004.2 4.2" /><line x1="3" y1="3" x2="21" y2="21" /></svg>,
  google: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M21 12.2c0 5-3.4 8.3-8.5 8.3a8.5 8.5 0 110-17c2.3 0 4.2.85 5.7 2.2l-2.4 2.3C14.4 7.5 13.3 7.1 12 7.1a5 5 0 100 9.9c2.7 0 4.4-1.6 4.7-3.8H12v-3z" /></svg>,
  apple: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.4 12.8c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.13-2.5.76-3.1.76-.6 0-1.6-.74-2.6-.72-1.4.02-2.6.8-3.3 2-1.4 2.5-.36 6.1 1 8.1.66 1 1.4 2.1 2.5 2 1-.04 1.4-.66 2.6-.66 1.2 0 1.5.66 2.6.64 1.1-.02 1.8-1 2.5-2 .77-1.1 1.1-2.2 1.1-2.3-.02-.01-2.1-.81-2.1-3.2zM14.5 6.3c.55-.67.92-1.6.82-2.5-.79.03-1.7.53-2.3 1.2-.49.6-.94 1.5-.82 2.4.87.07 1.77-.45 2.3-1.1z" /></svg>,
};

/** Líneas vivas de fondo (como en la web), en el color de la app */
export function LiveBg({ count = 12 }: { count?: number }) {
  const { theme: t } = usePilla();
  const cv = useRef<HTMLCanvasElement | null>(null);
  const zone = useRef<HTMLElement | null>(null);
  useFlowField(cv, zone, { hot: t.accent, cold: t.ink }, count);
  return <canvas ref={el => { cv.current = el; zone.current = el?.parentElement ?? null; }} className="pilla-live" aria-hidden />;
}

/** Retraso de animación cómodo: rise(1.4) → aparece a los 1,4 s */
export const rise = (delay: number): CSSProperties => ({ animationDelay: `${delay}s` });
