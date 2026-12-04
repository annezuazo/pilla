import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import QRCode from "qrcode";
import { PillaProvider } from "../store";
import { Gate } from "../Gate";
import { TEXTS, type Key, type Lang } from "./i18n";
import { QUIET, tilt, useFlowField, useReveal, useScrollProgress } from "./effects";
import "./landing.css";

// ─── Iconos (trazo, heredan el color) ───────────────────────────────────────
const sv = (d: ReactNode, vb = "0 0 24 24") => (
  <svg viewBox={vb} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>
);
const I = {
  radar: sv(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12l6-6" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></>),
  star: sv(<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />),
  down: sv(<><path d="M3 6l6 6 4-4 8 8" /><path d="M21 10v6h-6" /></>),
  target: sv(<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5" /></>),
  bell: sv(<><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" /><path d="M10 21h4" /></>),
  pin: sv(<><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>),
  heart: sv(<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />),
  apple: sv(<><path d="M16.5 13c0-2.6 2.1-3.4 2.1-3.4-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.7.9-.8 0-1.9-.9-3.2-.9-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.7 2.4 2.9 2.4 1.2 0 1.6-.8 3-.8s1.8.8 3.1.8c1.2 0 2-1.2 2.8-2.3.9-1.3 1.2-2.5 1.2-2.6 0 0-1.8-.7-1.8-4.3z" /><path d="M14.3 5.3c.6-.8 1-1.8.9-2.8-.9 0-2 .6-2.6 1.4-.6.7-1 1.7-.9 2.7 1 .1 2-.5 2.6-1.3z" /></>),
  android: sv(<><rect x="5" y="9" width="14" height="10" rx="2.5" /><path d="M8 9a4 4 0 018 0M9 5.5L8 4M15 5.5L16 4" /><circle cx="9.5" cy="12" r=".6" fill="currentColor" /><circle cx="14.5" cy="12" r=".6" fill="currentColor" /></>),
  bolt: sv(<path d="M13 2L5 13.5h6L10 22l8-11.5h-6z" />),
  arrow: sv(<><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></>),
  hand: sv(<><path d="M8 13V5.5a1.5 1.5 0 013 0V12" /><path d="M11 11.5V4.5a1.5 1.5 0 013 0v7" /><path d="M14 11.5V6a1.5 1.5 0 013 0v8c0 4-2.5 7-6.5 7S5 18.5 4.5 15.5L3.8 13a1.5 1.5 0 012.8-1l1.4 2" /></>),
};

const CAPS: { icon: ReactNode; t: Key; d: Key }[] = [
  { icon: I.radar, t: "c1.t", d: "c1.d" },
  { icon: I.star, t: "c2.t", d: "c2.d" },
  { icon: I.down, t: "c3.t", d: "c3.d" },
  { icon: I.target, t: "c4.t", d: "c4.d" },
  { icon: I.bell, t: "c5.t", d: "c5.d" },
  { icon: I.pin, t: "c6.t", d: "c6.d" },
];

const NOTIFS: [Key, Key][] = [["n1.t", "n1.d"], ["n2.t", "n2.d"], ["n3.t", "n3.d"], ["n4.t", "n4.d"], ["n5.t", "n5.d"]];
const DEALS = ["Prozis −60%", "Gymshark −50%", "Zara −50%", "Nike −40%", "Myprotein −45%", "Sephora −25%", "Under Armour −40%", "Bershka −30%"];

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("pilla:lang");
    if (saved === "es" || saved === "eu") return saved;
  } catch { /* nada */ }
  return navigator.language?.toLowerCase().startsWith("eu") ? "eu" : "es";
}

// ─── Piezas ─────────────────────────────────────────────────────────────────

function Mark({ big = false }: { big?: boolean }) {
  return (
    <div className={`lp-mark${big ? " big" : ""}`} role="img" aria-label="PILLA">
      <span className="lp-tile" aria-hidden><span className="lp-tile-pct">%</span></span>
      <span className="lp-word" aria-hidden>PILLA</span>
    </div>
  );
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="lp-h2">{children}<span className="lp-dot">.</span></h2>;
}

function Notifications({ t }: { t: (k: Key) => string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (QUIET) return;
    const first = setTimeout(() => setN(1), 3000);
    const id = setInterval(() => setN(v => v + 1), 6500);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  // Las tres últimas, la más nueva arriba
  const shown = Array.from({ length: Math.min(n, 3) }, (_, i) => n - 1 - i);
  return (
    <div className="lp-notifs" aria-hidden>
      {shown.map((k, pos) => {
        const [tt, dd] = NOTIFS[k % NOTIFS.length];
        return (
          <div key={k} className={`lp-notif${pos ? " back" : ""}`} style={{ ["--pos" as string]: pos }}>
            <span className="lp-notif-ico">%</span>
            <div className="lp-notif-txt">
              <div className="lp-notif-top"><b>{t(tt)}</b><small>{t("n.ahora")}</small></div>
              <span>{t(dd)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Phone() {
  return (
    <div className="lp-phone">
      <div className="lp-phone-screen">
        <PillaProvider>
          <Gate framed />
        </PillaProvider>
      </div>
    </div>
  );
}

function Orbit({ t }: { t: (k: Key) => string }) {
  const orb = useRef<HTMLDivElement>(null);
  const sats = useRef<(HTMLButtonElement | null)[]>([]);
  const [act, setAct] = useState(0);
  const [paused, setPaused] = useState(false);
  const hover = useRef(false);

  // Giro continuo de los satélites (se para con el ratón encima, para poder pulsarlos)
  useEffect(() => {
    let spin = 0, raf = 0;
    const place = () => {
      const o = orb.current;
      if (!o) return;
      const r = parseFloat(getComputedStyle(o).getPropertyValue("--r")) || 190;
      sats.current.forEach((s, i) => {
        if (!s) return;
        const a = spin + (i / CAPS.length) * Math.PI * 2 - Math.PI / 2;
        s.style.transform = `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px)`;
      });
    };
    const loop = () => { if (!QUIET && !hover.current) spin += 0.0018; place(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Pasa sola a la siguiente capacidad
  useEffect(() => {
    if (QUIET || paused) return;
    const id = setTimeout(() => setAct(a => (a + 1) % CAPS.length), 3200);
    return () => clearTimeout(id);
  }, [act, paused]);

  // Si eliges una a mano, se queda quieta un rato
  useEffect(() => {
    if (!paused) return;
    const id = setTimeout(() => setPaused(false), 7000);
    return () => clearTimeout(id);
  }, [paused, act]);

  const pick = (i: number) => { setAct(i); setPaused(true); };
  const cap = CAPS[act];

  return (
    <div className="lp-orbit-zone">
      <div className="lp-orbit" ref={orb} onPointerEnter={() => { hover.current = true; }} onPointerLeave={() => { hover.current = false; }}>
        <div className="lp-ring" />
        <div className="lp-ring r2" />
        <div className="lp-core"><span className="lp-tile small" aria-hidden><span className="lp-tile-pct">%</span></span></div>
        {CAPS.map((c, i) => (
          <button key={c.t} ref={el => { sats.current[i] = el; }} type="button" className={`lp-sat${i === act ? " on" : ""}`} aria-label={t(c.t)} onClick={() => pick(i)}>
            {c.icon}
          </button>
        ))}
      </div>
      <div className="lp-orbit-txt" aria-live="polite">
        <div key={act} className="lp-cambia">
          <span className="lp-orbit-ico">{cap.icon}</span>
          <h3>{t(cap.t)}</h3>
          <p>{t(cap.d)}</p>
        </div>
        <div className={`lp-bars${paused ? " quieto" : ""}`} role="tablist">
          {CAPS.map((c, i) => (
            <button key={c.t} type="button" role="tab" aria-selected={i === act} aria-label={t(c.t)} className={i === act ? "on" : ""} onClick={() => pick(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Steps({ t }: { t: (k: Key) => string }) {
  const sec = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(sec);
  const pc = `${(p * 100).toFixed(1)}%`;
  const steps: [ReactNode, Key, Key][] = [[I.heart, "s1", "s1d"], [I.radar, "s2", "s2d"], [I.bolt, "s3", "s3d"]];
  return (
    <div className="lp-path" ref={sec} style={{ ["--p" as string]: pc }}>
      <div className="lp-via"><div className="lp-via-luz" /><span className="lp-via-punto" /></div>
      <ol className="lp-stops">
        {steps.map(([ic, a, b], n) => (
          <li key={a} className={p >= n / 2 - 0.02 ? "on" : ""}>
            <span className="lp-disc">{ic}</span>
            <h3>{t(a)}</h3>
            <p>{t(b)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PriceChart({ t }: { t: (k: Key) => string }) {
  // Precio por mes (ejemplo): habitual, sube antes de rebajas y cae al mínimo
  const pts: [number, number][] = [[0, 39.9], [0.9, 39.9], [1.6, 39.9], [2.2, 44.9], [2.8, 49.9], [4.2, 49.9], [4.55, 34.9], [4.9, 15.96], [5, 15.96]];
  const W = 640, H = 300, X0 = 20, X1 = 600, Y0 = 250, Y1 = 30;
  const x = (m: number) => X0 + (m / 5) * (X1 - X0);
  const y = (v: number) => Y0 - (v / 55) * (Y0 - Y1);
  const line = pts.map(([m, v], i) => `${i ? "L" : "M"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(5)} ${Y0} L${x(0)} ${Y0} Z`;
  const months = t("g.meses").split(",");
  const end = pts[pts.length - 1];
  return (
    <figure className="lp-chart">
      <svg viewBox={`0 0 ${W} ${H + 30}`} role="img" aria-label={`${t("g.habitual")}. ${t("g.sube")}. ${t("g.ahora")}.`}>
        <defs>
          <linearGradient id="lp-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff3d57" stopOpacity=".28" />
            <stop offset="1" stopColor="#ff3d57" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1={X0} x2={X1} y1={y(39.9)} y2={y(39.9)} className="lp-chart-hab" />
        <text x={X0} y={y(39.9) - 10} className="lp-chart-lbl">{t("g.habitual")}</text>
        <path d={area} fill="url(#lp-area)" className="lp-chart-area" />
        <path d={line} className="lp-chart-line" pathLength={1} />
        <text x={x(3.5)} y={y(49.9) - 14} textAnchor="middle" className="lp-chart-lbl warn">↑ {t("g.sube")}</text>
        <circle cx={x(end[0])} cy={y(end[1])} r="9" className="lp-chart-dot" />
        <circle cx={x(end[0])} cy={y(end[1])} r="9" className="lp-chart-ping" />
        <text x={x(end[0]) - 16} y={y(end[1]) + 34} textAnchor="end" className="lp-chart-lbl hot">{t("g.ahora")}</text>
        {months.map((m, i) => (
          <text key={m} x={x(i)} y={H + 22} textAnchor={i === 0 ? "start" : i === 5 ? "end" : "middle"} className="lp-chart-mes">{m}</text>
        ))}
      </svg>
      <figcaption>{t("g.nota")}</figcaption>
    </figure>
  );
}

function Qr({ label }: { label: string }) {
  const [svg, setSvg] = useState("");
  const url = typeof location !== "undefined" ? location.origin : "https://pilla.app";
  useEffect(() => {
    QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#17110fff", light: "#f7f3ecff" } })
      .then(setSvg)
      .catch(() => setSvg(""));
  }, [url]);
  return (
    <div className="lp-qr">
      {/* El SVG lo genera la librería a partir de nuestra propia URL */}
      <div className="lp-qr-img" dangerouslySetInnerHTML={{ __html: svg }} aria-label={`QR: ${url}`} role="img" />
      <div>
        <b>{label}</b>
        <small>{url.replace(/^https?:\/\//, "")}</small>
      </div>
    </div>
  );
}

// ─── Página ─────────────────────────────────────────────────────────────────

export function Landing() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = useCallback((k: Key) => TEXTS[lang][k], [lang]);
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useFlowField(canvas, hero);
  useReveal(root);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("pilla:lang", lang); } catch { /* nada */ }
  }, [lang]);

  useEffect(() => {
    const prev = document.body.style.background;
    document.body.style.background = "#17110f";
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { document.body.style.background = prev; window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div className="lp" ref={root}>
      <header className={`lp-cab${scrolled ? " scrolled" : ""}`}>
        <div className="lp-cab-in">
          <a href="#inicio" className="lp-mini" aria-label="PILLA">
            <span className="lp-tile tiny" aria-hidden><span className="lp-tile-pct">%</span></span>PILLA
          </a>
          <nav className="lp-nav" aria-label="Secciones">
            <a href="#que">{t("nav.que")}</a>
            <a href="#como">{t("nav.como")}</a>
            <a href="#lleva">{t("nav.lleva")}</a>
          </nav>
          <div className="lp-lang" role="group" aria-label="Idioma / Hizkuntza">
            <button type="button" aria-pressed={lang === "es"} onClick={() => setLang("es")}>ES</button>
            <button type="button" aria-pressed={lang === "eu"} onClick={() => setLang("eu")}>EUS</button>
          </div>
          <a className="lp-btn lp-btn-hot sm" href="#lleva">{t("nav.abrir")}</a>
        </div>
      </header>

      <main>
        {/* 1. Inicio */}
        <section className="lp-hero" id="inicio" ref={hero}>
          <canvas className="lp-flow" ref={canvas} aria-hidden />
          <div className="lp-halo" aria-hidden />
          <div className="lp-hero-l">
            <Mark big />
            <p className="lp-tag">{t("h.tag")}</p>
            <p className="lp-sub">{t("h.sub")}</p>
            <div className="lp-acc">
              <a className="lp-btn lp-btn-hot lg" href="#lleva">{t("h.cta")}<span className="lp-ico-arrow">{I.arrow}</span></a>
              <a className="lp-btn lp-btn-line" href="/app">{t("h.cta2")}</a>
            </div>
          </div>
          <div className="lp-hero-r">
            <Notifications t={t} />
            <Phone />
            <p className="lp-hint"><span className="lp-hint-ico">{I.hand}</span>{t("h.prueba")}</p>
          </div>
        </section>

        {/* 2. Qué hace */}
        <section className="lp-block lp-revela" id="que">
          <Title>{t("o.titulo")}</Title>
          <Orbit t={t} />
        </section>

        {/* 3. Así de fácil */}
        <section className="lp-block lp-revela" id="como">
          <Title>{t("s.titulo")}</Title>
          <Steps t={t} />
        </section>

        {/* 4. ¿Chollo o postureo? */}
        <section className="lp-block lp-revela lp-dos">
          <div>
            <h2 className="lp-h2 left">{t("g.titulo")}<span className="lp-dot">?</span></h2>
            <p className="lp-lead">{t("g.desc")}</p>
          </div>
          <PriceChart t={t} />
        </section>

        {/* 5. Llévatela */}
        <section className="lp-block lp-revela" id="lleva">
          <Title>{t("l.titulo")}</Title>
          <div className="lp-cards">
            <div className="lp-card qr" onPointerMove={tilt.move} onPointerLeave={tilt.leave}><Qr label={t("l.qr")} /></div>
            <div className="lp-card" onPointerMove={tilt.move} onPointerLeave={tilt.leave}><span className="lp-card-ico">{I.apple}</span><b>{t("l1.t")}</b><small>{t("l1.d")}</small></div>
            <div className="lp-card" onPointerMove={tilt.move} onPointerLeave={tilt.leave}><span className="lp-card-ico">{I.android}</span><b>{t("l2.t")}</b><small>{t("l2.d")}</small></div>
            <div className="lp-card" onPointerMove={tilt.move} onPointerLeave={tilt.leave}><span className="lp-card-ico">{I.bolt}</span><b>{t("l3.t")}</b><small>{t("l3.d")}</small></div>
          </div>
        </section>

        {/* 6. Cierre */}
        <section className="lp-block lp-final lp-revela">
          <h2 className="lp-giant">{t("f.titulo")}</h2>
          <div className="lp-chips" aria-hidden>
            {DEALS.map((d, i) => <span key={d} className="lp-chip" style={{ ["--i" as string]: i }}>{d}</span>)}
          </div>
          <a className="lp-btn lp-btn-hot lg" href="#lleva">{t("h.cta")}<span className="lp-ico-arrow">{I.arrow}</span></a>
        </section>
      </main>

      <footer className="lp-pie">
        <p className="lp-claim">{t("pie.claim")}<span className="lp-dot">.</span></p>
        <small>{t("pie.txt")} · {new Date().getFullYear()}</small>
      </footer>
    </div>
  );
}
