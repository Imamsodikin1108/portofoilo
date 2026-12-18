"use client";

import { useEffect, useState } from "react";
import { ui } from "@/data/ui";
import { useIsFull } from "@/components/FullscreenFrame";
import { ActiveTote, Q1pSide, SpriteDefs, StuSide, Tote } from "@/components/RobotSprites";
import { useT } from "@/lib/i18n";

/**
 * Simulasi interaktif alur sistem STU + Q1P (goods-to-person).
 * Murni ilustrasi — bukan data customer.
 */

const COLS = 8;
const ROWS = 6;
const RX = 40; // rak x awal
const RY = 40;
const CW = 56;
const CH = 44;
const HOME_X = 540; // titik transfer STU
const HOME_Y = 298;
const BX = 598; // pusat rak buffer (area handshake)
const Q_HOME = 672; // posisi Q1P saat ambil dari buffer
const Q_WS = 742;

const STEPS = [
  { d: 1.2 },
  { d: 2.2 },
  { d: 1.0 },
  { d: 2.2 },
  { d: 1.0 },
  { d: 1.0 },
  { d: 2.0 },
  { d: 1.4 },
  { d: 1.6 },
];
const STARTS = STEPS.reduce<number[]>((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + STEPS[i - 1].d], []);
const TOTAL = STEPS.reduce((a, s) => a + s.d, 0);

const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
const clamp = (u: number) => Math.min(1, Math.max(0, u));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const cellX = (c: number) => RX + c * CW + CW / 2;
const cellY = (r: number) => RY + r * CH + CH / 2;

function initialFilled() {
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
  return Array.from({ length: COLS * ROWS }, () => rnd() < 0.72);
}

type Sim = {
  t: number;
  target: { c: number; r: number };
  filled: boolean[];
  delivered: number;
  counted: boolean;
};

function initialSim(): Sim {
  const filled = initialFilled();
  filled[1 * COLS + 2] = true;
  return { t: 0, target: { c: 2, r: 1 }, filled, delivered: 0, counted: false };
}

function advance(s: Sim, dt: number): Sim {
  let { t, delivered, counted, target, filled } = s;
  t += dt;
  if (!counted && t >= STARTS[7]) {
    delivered += 1;
    counted = true;
  }
  if (t >= TOTAL) {
    t -= TOTAL;
    // tote lama "dikembalikan" ke rak (simulasi replenishment), pilih target baru
    const prevIdx = target.r * COLS + target.c;
    filled = [...filled];
    filled[prevIdx] = true;
    const options = filled.map((f, i) => (f && i !== prevIdx ? i : -1)).filter((i) => i >= 0);
    const pick = options[Math.floor(Math.random() * options.length)];
    target = { c: pick % COLS, r: Math.floor(pick / COLS) };
    counted = false;
  }
  return { t, delivered, counted, target, filled };
}

export default function SystemFlow() {
  const t = useT();
  const full = useIsFull();
  const [sim, setSim] = useState<Sim>(initialSim);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = requestAnimationFrame(() => setPlaying(false));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05)) * speed;
      last = now;
      setSim((s) => advance(s, dt));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const m = sim;
  const step = Math.max(0, STARTS.findLastIndex((s) => m.t >= s));
  const u = ease(Math.min(1, (m.t - STARTS[step]) / STEPS[step].d));
  const tx = cellX(m.target.c);
  const ty = cellY(m.target.r);

  // posisi STU
  let sx = HOME_X;
  let sy = HOME_Y;
  if (step === 1) {
    const raw = (m.t - STARTS[1]) / STEPS[1].d;
    if (raw < 0.5) sx = lerp(HOME_X, tx, ease(raw * 2));
    else {
      sx = tx;
      sy = lerp(HOME_Y, ty, ease((raw - 0.5) * 2));
    }
  } else if (step === 2) {
    sx = tx;
    sy = ty;
  } else if (step === 3) {
    sx = lerp(tx, HOME_X, u);
    sy = lerp(ty, HOME_Y, u);
  }

  // posisi Q1P
  let qx = Q_HOME;
  if (step === 6) qx = lerp(Q_HOME, Q_WS, u);
  else if (step === 7) qx = Q_WS;
  else if (step === 8) qx = lerp(Q_WS, Q_HOME, u);

  // posisi tote yang sedang diproses
  let tox = tx;
  let toy = ty;
  let toOpacity = 1;
  if (step === 2) toy = ty - 5 * Math.sin(Math.PI * u);
  else if (step === 3) {
    tox = sx;
    toy = sy;
  } else if (step === 4) {
    // STU menaruh tote di rak buffer (handshake)
    tox = lerp(HOME_X, BX, ease(clamp(u * 1.4 - 0.2)));
    toy = HOME_Y;
  } else if (step === 5) {
    // Q1P mengambil tote dari buffer
    tox = lerp(BX, Q_HOME, u);
    toy = 298;
  } else if (step >= 6) {
    tox = qx;
    toy = 298;
    if (step === 8) toOpacity = 1 - u;
  }

  const ext = step === 2 || step === 4 ? Math.sin(Math.PI * u) : 0;
  const armDir: 1 | -1 = step === 4 ? 1 : -1;
  const qDir: 1 | -1 = step === 6 || step === 7 ? 1 : -1;
  const stuState = step === 1 || step === 3 ? "MOVING" : step === 2 ? "PICKING" : step === 4 ? "HANDSHAKE" : "IDLE";
  const q1pState = step === 6 || step === 8 ? "MOVING" : step === 5 ? "LOADING" : step === 7 ? "AT PWS" : "WAITING";
  const util = Math.round((m.filled.filter(Boolean).length / m.filled.length) * 100);

  const jump = (i: number) => setSim((s) => ({ ...s, t: STARTS[i] + 0.001, counted: i >= 7 }));

  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-panel ${full ? "flex min-h-0 flex-1 flex-col" : ""}`}>
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        <span className="mr-auto text-sm font-semibold">{t(ui.sim.title)}</span>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="rounded-md border border-blue bg-blue px-3 py-1 font-mono text-xs text-white"
        >
          {playing ? t(ui.sim.pause) : t(ui.sim.play)}
        </button>
        <button
          onClick={() => setSpeed((s) => (s === 1 ? 2 : s === 2 ? 0.5 : 1))}
          className="rounded-md border border-line px-3 py-1 font-mono text-xs text-muted hover:text-ink"
        >
          {speed}×
        </button>
      </div>

      <div className={`grid xl:grid-cols-[1fr_300px] ${full ? "min-h-0 flex-1 xl:grid-cols-[1fr_340px] xl:grid-rows-[minmax(0,1fr)]" : ""}`}>
        <div className={`bg-grid overflow-hidden ${full ? "min-h-0" : ""}`}>
          <svg viewBox="0 0 830 360" className={`block w-full ${full ? "h-full" : ""}`} role="img" aria-label={t(ui.sim.title)}>
            <SpriteDefs />
            {/* rak */}
            <text x={RX} y={24} fill="#8b95b3" fontSize="11" fontFamily="ui-monospace,monospace" letterSpacing="2">
              RACK AISLE · STU
            </text>
            {Array.from({ length: COLS + 1 }, (_, c) => (
              <rect key={`u${c}`} x={RX + c * CW - 2} y={RY} width="4" height={ROWS * CH} fill="#2f5bd6" opacity="0.6" />
            ))}
            {Array.from({ length: ROWS }, (_, r) => (
              <rect key={`b${r}`} x={RX} y={RY + (r + 1) * CH - 3} width={COLS * CW} height="3" fill="#f97316" opacity="0.75" />
            ))}
            {m.filled.map((f, i) => {
              const c = i % COLS;
              const r = Math.floor(i / COLS);
              const isTarget = c === m.target.c && r === m.target.r;
              if (isTarget) {
                return step <= 1 ? (
                  <rect
                    key={i}
                    x={cellX(c) - 22}
                    y={cellY(r) - 17}
                    width="44"
                    height="32"
                    rx="3"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="2"
                    className="a-blink"
                  />
                ) : null;
              }
              return f ? (
                <Tote key={i} x={cellX(c)} y={cellY(r)} w={36} h={27} />
              ) : null;
            })}

            {/* rel + busbar */}
            <rect x="28" y="32" width="540" height="5" rx="2" fill="#3a4a80" />
            <rect x="28" y="37" width="540" height="1.5" fill="#facc15" opacity="0.7" />
            <rect x="28" y="322" width="540" height="5" rx="2" fill="#3a4a80" />

            {/* area transfer: rak buffer 1 level untuk handshake STU ↔ Q1P */}
            <rect x={BX - 40} y={HOME_Y - 28} width="80" height="48" rx="4" fill="none" stroke="#4ade80" strokeDasharray="4 3" opacity="0.7" />
            <text x={BX} y={HOME_Y - 34} textAnchor="middle" fill="#4ade80" fontSize="10" fontFamily="ui-monospace,monospace" letterSpacing="2">
              BUFFER
            </text>
            <rect x={BX - 31} y={HOME_Y + 12} width="62" height="5" rx="1.5" fill="#2a3760" stroke="#5b6fa8" />
            {Array.from({ length: 6 }, (_, k) => (
              <circle key={k} cx={BX - 23 + k * 9.2} cy={HOME_Y + 14.5} r="1.8" fill="#8b95b3" />
            ))}
            <rect x={BX - 29} y={HOME_Y + 17} width="4" height="4" fill="#2a3760" />
            <rect x={BX + 25} y={HOME_Y + 17} width="4" height="4" fill="#2a3760" />
            <rect x={BX - 31} y={HOME_Y + 6} width="3" height="8" rx="1" fill="#5b6fa8" />
            <rect x={BX + 28} y={HOME_Y + 6} width="3" height="8" rx="1" fill="#5b6fa8" />
            {!(step === 4 && u > 0.75) && !(step === 5 && u < 0.25) && (
              <rect x={BX - 19} y={HOME_Y - 11} width="38" height="22" rx="2" fill="none" stroke="#4ade80" strokeOpacity="0.45" strokeDasharray="3 3" />
            )}

            {/* STU */}
            <StuSide sx={sx} sy={sy} ext={ext} armDir={armDir} reach={armDir === 1 ? 56 : 34} railY={32} floorY={322} />

            {/* lantai Q1P */}
            <line x1="580" y1="344" x2="815" y2="344" stroke="#3a4a80" />
            {/* workstation */}
            <rect x="706" y="250" width="110" height="94" rx="6" fill="#0e1428" stroke="#4ade80" />
            <text x="761" y="268" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="700" fontFamily="ui-monospace,monospace">
              PWS1
            </text>
            <circle cx="792" cy="214" r="10" fill="#2a3760" stroke={step === 7 ? "#4ade80" : "#3a4a80"} strokeWidth="2" />
            <rect x="780" y="226" width="24" height="26" rx="8" fill="#2a3760" stroke={step === 7 ? "#4ade80" : "#3a4a80"} strokeWidth="2" />
            {step === 7 && (
              <text x="761" y="238" textAnchor="middle" fill="#4ade80" fontSize="10" fontFamily="ui-monospace,monospace" className="a-blink">
                PICKING…
              </text>
            )}

            {/* Q1P */}
            <Q1pSide qx={qx} dir={qDir} />

            {/* tote aktif */}
            {!(step <= 1) && <ActiveTote x={tox} y={toy} o={toOpacity} />}
          </svg>
        </div>

        {/* panel status */}
        <aside className={`border-t border-line p-4 xl:border-l xl:border-t-0 ${full ? "min-h-0 overflow-auto" : ""}`}>
          <div className="mb-4 grid grid-cols-2 gap-2 font-mono text-xs">
            <Kpi k={t(ui.sim.delivered)} v={String(m.delivered)} c="#4ade80" />
            <Kpi k={t(ui.sim.rackFill)} v={`${util}%`} c="#3b82f6" />
            <Kpi k="STU" v={stuState} c="#22d3ee" />
            <Kpi k="Q1P" v={q1pState} c="#f97316" />
          </div>
          <p className="label mb-2">{t(ui.sim.steps)}</p>
          <ol className="space-y-1">
            {STEPS.map((_, i) => (
              <li key={i}>
                <button
                  onClick={() => jump(i)}
                  className={`w-full rounded-md border px-2.5 py-1.5 text-left transition ${
                    i === step ? "border-orange/60 bg-orange/10" : "border-transparent hover:bg-panel-2"
                  }`}
                >
                  <span className="flex items-center gap-2 text-xs">
                    <span className={`font-mono ${i === step ? "text-orange" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={i === step ? "font-semibold" : "text-muted"}>{t(ui.sim.stepList[i][0])}</span>
                  </span>
                  {i === step && <span className="mt-1 block pl-7 text-[11px] leading-snug text-muted">{t(ui.sim.stepList[i][1])}</span>}
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}

function Kpi({ k, v, c }: { k: string; v: string; c: string }) {
  return (
    <div className="rounded-md border border-line bg-bg px-2 py-1.5">
      <p className="text-[9px] uppercase tracking-wider text-muted">{k}</p>
      <p className="truncate font-semibold" style={{ color: c }}>
        {v}
      </p>
    </div>
  );
}
