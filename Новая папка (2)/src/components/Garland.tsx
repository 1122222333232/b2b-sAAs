import { useEffect, useId, useMemo, useRef, useState } from "react";

function rng(seed: number) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Tone = { base: string; light: string; dark: string; glow: string };

// Тёплые, приглушённые цвета лампочек — без неоновой кислоты
const TONES: Tone[] = [
  { base: "#ffb54a", light: "#fff3cf", dark: "#8a4a10", glow: "#ffb04a" }, // янтарь
  { base: "#ffd98a", light: "#fffaf0", dark: "#a8782c", glow: "#ffd27a" }, // тёплый белый
  { base: "#e2363c", light: "#ffc2b4", dark: "#6f0c16", glow: "#ff5a4a" }, // красный
  { base: "#4fae6a", light: "#dcffd6", dark: "#17582e", glow: "#6fe08c" }, // зелёный
  { base: "#5b9de0", light: "#d9ecff", dark: "#1d4686", glow: "#7ab8ff" }, // голубой
];
const WEIGHTS = [0.3, 0.28, 0.2, 0.12, 0.1];

function pickTone(r: () => number) {
  let x = r();
  for (let i = 0; i < WEIGHTS.length; i++) {
    x -= WEIGHTS[i];
    if (x <= 0) return i;
  }
  return 0;
}

type GarlandProps = {
  seed?: number;
  sag?: number;
  swag?: number;
  scale?: number;
  className?: string;
};

export function Garland({ seed = 7, sag = 26, swag = 240, scale = 1, className = "" }: GarlandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setW(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const height = Math.ceil(sag * 1.25 + 38 * scale + 16);

  const data = useMemo(() => {
    if (!w) return null;
    const r = rng(seed);
    const y0 = 6;
    const count = Math.max(1, Math.round((w + 40) / swag));
    const sw = (w + 40) / count;
    let wire = "";
    const hooks: number[] = [];
    const bulbs: {
      x: number;
      y: number;
      tilt: number;
      tone: number;
      s: number;
      delay: number;
      dur: number;
      op: number;
    }[] = [];
    for (let i = 0; i < count; i++) {
      const xa = -20 + i * sw;
      const xb = xa + sw;
      const xm = (xa + xb) / 2 + (r() - 0.5) * sw * 0.06;
      const s = sag * (0.85 + r() * 0.3);
      const cy = y0 + 2 * s;
      wire += `${i === 0 ? `M${xa.toFixed(1)} ${y0}` : ""} Q${xm.toFixed(1)} ${cy.toFixed(1)} ${xb.toFixed(1)} ${y0}`;
      hooks.push(xa);
      const n = Math.max(3, Math.round(sw / (44 * scale + 10)));
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n + ((r() - 0.5) * 0.5) / n;
        const mt = 1 - t;
        const x = mt * mt * xa + 2 * mt * t * xm + t * t * xb;
        const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y0;
        bulbs.push({
          x,
          y,
          tilt: (r() - 0.5) * 26,
          tone: pickTone(r),
          s: (0.88 + r() * 0.26) * scale,
          delay: -r() * 9,
          dur: 3.6 + r() * 4.2,
          op: 0.78 + r() * 0.22,
        });
      }
    }
    hooks.push(-20 + count * sw);
    return { wire, hooks, bulbs, y0 };
  }, [w, seed, sag, swag, scale]);

  return (
    <div ref={ref} className={`garland ${className}`} style={{ height }} aria-hidden="true">
      {data && (
        <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} role="presentation">
          <defs>
            <filter id={`${uid}-blur`} x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <linearGradient id={`${uid}-sock`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#1b1a14" />
              <stop offset="0.35" stopColor="#8a7440" />
              <stop offset="0.6" stopColor="#4a3f22" />
              <stop offset="1" stopColor="#15130e" />
            </linearGradient>
            {TONES.map((t, i) => (
              <g key={i}>
                <radialGradient id={`${uid}-c${i}`} cx="0.4" cy="0.42" r="0.75">
                  <stop offset="0" stopColor={t.light} />
                  <stop offset="0.42" stopColor={t.base} />
                  <stop offset="1" stopColor={t.dark} />
                </radialGradient>
                <radialGradient id={`${uid}-g${i}`}>
                  <stop offset="0" stopColor={t.glow} stopOpacity="0.62" />
                  <stop offset="0.35" stopColor={t.glow} stopOpacity="0.22" />
                  <stop offset="1" stopColor={t.glow} stopOpacity="0" />
                </radialGradient>
              </g>
            ))}
          </defs>

          {/* тень провода */}
          <path d={data.wire} transform="translate(0 4)" fill="none" stroke="#000" strokeOpacity="0.38" strokeWidth="2.4" filter={`url(#${uid}-blur)`} />
          {/* провод */}
          <path d={data.wire} fill="none" stroke="#0b0d0b" strokeWidth="1.9" strokeLinecap="round" />
          <path d={data.wire} transform="translate(0 -0.7)" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.6" strokeLinecap="round" />

          {/* крепления */}
          {data.hooks.map((x, i) => (
            <g key={i} transform={`translate(${x.toFixed(1)} ${data.y0})`}>
              <circle r="2.6" fill="#7a6636" />
              <circle r="2.6" fill="none" stroke="#2b2412" strokeWidth="0.7" />
              <circle cx="-0.7" cy="-0.8" r="0.8" fill="#fff" opacity="0.5" />
            </g>
          ))}

          {/* лампочки */}
          {data.bulbs.map((b, i) => {
            const glowStyle = { animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` };
            const litStyle = { animationDuration: `${b.dur * 1.15}s`, animationDelay: `${b.delay}s`, opacity: b.op };
            return (
              <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.tilt.toFixed(1)}) scale(${b.s.toFixed(2)})`}>
                <circle className="g-glow" cx="0" cy="20" r="23" fill={`url(#${uid}-g${b.tone})`} style={glowStyle} />
                {/* зажим на проводе */}
                <rect x="-1.1" y="-2" width="2.2" height="4" rx="0.8" fill="#0d0f0d" />
                {/* патрон */}
                <rect x="-3.4" y="1.5" width="6.8" height="8.5" rx="1.3" fill={`url(#${uid}-sock)`} />
                <path d="M-3.4 4.2h6.8M-3.4 6.6h6.8" stroke="#000" strokeOpacity="0.45" strokeWidth="0.6" />
                {/* стекло (выключенное) */}
                <path d="M-3.2 9.5C-7.3 15-6.9 24 0 30.5 6.9 24 7.3 15 3.2 9.5Z" fill={TONES[b.tone].dark} opacity="0.92" />
                {/* стекло (свет) */}
                <path className="g-lit" d="M-3.2 9.5C-7.3 15-6.9 24 0 30.5 6.9 24 7.3 15 3.2 9.5Z" fill={`url(#${uid}-c${b.tone})`} style={litStyle} />
                {/* нить накала */}
                <path d="M-1.2 11v6.5c0 1 .8 1.6 1.2 0s1.2-1 1.2 0V11" fill="none" stroke="#fff6dc" strokeOpacity="0.75" strokeWidth="0.55" />
                {/* контур */}
                <path d="M-3.2 9.5C-7.3 15-6.9 24 0 30.5 6.9 24 7.3 15 3.2 9.5Z" fill="none" stroke="#000" strokeOpacity="0.28" strokeWidth="0.6" />
                {/* блики */}
                <ellipse cx="-2.9" cy="16.4" rx="1.1" ry="4.2" transform="rotate(12 -2.9 16.4)" fill="#fff" opacity="0.62" />
                <circle cx="2.7" cy="25" r="0.7" fill="#fff" opacity="0.4" />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

/* ---------- Еловая ветвь ---------- */

export function Branch({ seed = 3, className = "" }: { seed?: number; className?: string }) {
  const parts = useMemo(() => {
    const r = rng(seed);
    const greens = ["#0a2a1e", "#0f3a2a", "#14513a", "#1a6446", "#0c3222", "#237354"];
    const needles: { x1: number; y1: number; x2: number; y2: number; c: string; w: number }[] = [];
    const snow: { x1: number; y1: number; x2: number; y2: number; w: number }[] = [];
    const N = 150;
    for (let i = 0; i < N; i++) {
      const t = i / N;
      const sx = 6 + t * 388;
      const sy = 72 + Math.sin(t * 2.4) * 10 + t * 18;
      for (const side of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          const len = 60 * (1 - t * 0.7) + 10 + r() * 16;
          const ang = side * (0.5 + r() * 0.5) + 0.14 + (k ? 0.12 * side : 0);
          const x2 = sx + Math.cos(ang) * len;
          const y2 = sy + Math.sin(ang) * len;
          needles.push({ x1: sx, y1: sy, x2, y2, c: greens[Math.floor(r() * greens.length)], w: 1.7 + r() * 1.3 });
          if (side === -1 && r() < 0.2) {
            snow.push({
              x1: sx + (x2 - sx) * 0.45,
              y1: sy + (y2 - sy) * 0.45 - 1,
              x2: x2 - 1,
              y2: y2 - 1.5,
              w: 2 + r() * 1.6,
            });
          }
        }
      }
    }
    return { needles, snow };
  }, [seed]);

  return (
    <svg className={`branch ${className}`} viewBox="0 0 420 170" aria-hidden="true" focusable="false">
      <path d="M0 72C120 72 260 90 405 92" stroke="#2a1a0e" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      {parts.needles.map((n, i) => (
        <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.c} strokeWidth={n.w} strokeLinecap="round" />
      ))}
      {parts.snow.map((n, i) => (
        <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke="#f4f8fb" strokeWidth={n.w} strokeLinecap="round" opacity="0.88" />
      ))}
    </svg>
  );
}

/* ---------- Ёлочный шар ---------- */

const BALLS = {
  red: ["#ff9c8c", "#c8222b", "#5e0a12"],
  gold: ["#fff0b8", "#e0a93b", "#7a5314"],
  blue: ["#a9d0ff", "#2e63b8", "#0d2a5e"],
};

export function Bauble({
  tone = "red",
  size = 54,
  cord = 70,
  delay = 0,
  className = "",
}: {
  tone?: keyof typeof BALLS;
  size?: number;
  cord?: number;
  delay?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [l, m, d] = BALLS[tone];
  const h = cord + size + 12;
  return (
    <div className={`bauble ${className}`} style={{ animationDelay: `${delay}s`, width: size }} aria-hidden="true">
      <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`}>
        <defs>
          <radialGradient id={`${uid}b`} cx="0.35" cy="0.32" r="0.8">
            <stop offset="0" stopColor={l} />
            <stop offset="0.5" stopColor={m} />
            <stop offset="1" stopColor={d} />
          </radialGradient>
        </defs>
        <line x1={size / 2} y1="0" x2={size / 2} y2={cord} stroke="#d8c48a" strokeWidth="1" opacity="0.75" />
        <rect x={size / 2 - 5} y={cord - 2} width="10" height="9" rx="1.5" fill="#d4a84a" />
        <rect x={size / 2 - 3} y={cord - 5} width="6" height="4" rx="1.5" fill="#b88a2e" />
        <circle cx={size / 2} cy={cord + 7 + size / 2 - 7} r={size / 2 - 1} fill={`url(#${uid}b)`} />
        <path
          d={`M3 ${cord + 7 + size / 2 - 7}Q${size / 2} ${cord + size * 0.78} ${size - 3} ${cord + 7 + size / 2 - 7}`}
          fill="none"
          stroke="#f6d98f"
          strokeWidth="1.4"
          opacity="0.6"
        />
        <ellipse
          cx={size * 0.34}
          cy={cord + size * 0.36}
          rx={size * 0.1}
          ry={size * 0.17}
          transform={`rotate(35 ${size * 0.34} ${cord + size * 0.36})`}
          fill="#fff"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
