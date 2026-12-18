"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { demos, type Demo } from "@/data/demos";
import { robots, type RobotCode } from "@/data/portfolio";
import { ui } from "@/data/ui";
import { useIsFull } from "@/components/FullscreenFrame";
import { ActiveTote, Q1pSide, SpriteDefs, StuSide, Tote } from "@/components/RobotSprites";
import { useT } from "@/lib/i18n";

/**
 * Demo animasi per robot — satu case untuk tiap platform.
 * Setiap scene digerakkan oleh timeline (detik) dengan keyframe absolut,
 * jadi urutannya sama dengan daftar tahapan di panel kanan.
 * Murni ilustrasi — bukan data customer.
 */

type Ctx = { t: number; S: number[]; D: number[]; cycle: number };
type SceneOut = {
  node: ReactNode;
  metric: string;
  extra?: { k: string; v: string; c: string };
};

const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const range = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

/** Interpolasi antar keyframe [waktu, nilai]; di luar rentang nilai ditahan. */
function kf(t: number, pts: [number, number][]) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, v0] = pts[i - 1];
      const [t1, v1] = pts[i];
      return lerp(v0, v1, ease((t - t0) / (t1 - t0)));
    }
  }
  return pts[pts.length - 1][1];
}

const MONO = "ui-monospace,monospace";

function Lbl({ x, y, children, anchor = "start", fill = "#8b95b3" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end"; fill?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={fill} fontSize="11" fontFamily={MONO} letterSpacing="2">
      {children}
    </text>
  );
}

function Carton({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return (
    <g opacity={o}>
      <rect x={x - 20} y={y - 15} width="40" height="30" rx="2" fill="#b98a52" stroke="#e0b57a" />
      <rect x={x - 3} y={y - 15} width="6" height="30" fill="#e0b57a" opacity="0.7" />
    </g>
  );
}

/** Rak (tampak atas): rangka baja dengan barang di atasnya. */
function RackTop({ x, y, size, shadow = 0 }: { x: number; y: number; size: number; shadow?: number }) {
  const h = size / 2;
  const bw = (size - 12) / 2;
  return (
    <g>
      {shadow > 0 && <rect x={x - h + 5} y={y - h + 7} width={size} height={size} rx="5" fill="#000" opacity={0.3 * shadow} />}
      <rect x={x - h} y={y - h} width={size} height={size} rx="5" fill="#1b2547" stroke="#7f93c9" strokeWidth="2" />
      {[0, 1].map((i) =>
        [0, 1].map((j) => (
          <g key={`${i}${j}`}>
            <rect x={x - h + 5 + i * (bw + 2)} y={y - h + 5 + j * (bw + 2)} width={bw} height={bw} rx="2" fill="#b98a52" stroke="#e0b57a" />
            <rect x={x - h + 5 + i * (bw + 2) + bw / 2 - 1.5} y={y - h + 5 + j * (bw + 2)} width="3" height={bw} fill="#e0b57a" opacity="0.7" />
          </g>
        )),
      )}
      {[[-h, -h], [h, -h], [-h, h], [h, h]].map(([dx, dy], k) => (
        <rect key={k} x={x + dx - 3} y={y + dy - 3} width="6" height="6" rx="1" fill="#7f93c9" />
      ))}
    </g>
  );
}

function Person({ x, y, active }: { x: number; y: number; active: boolean }) {
  const c = active ? "#4ade80" : "#3a4a80";
  return (
    <g>
      <circle cx={x} cy={y} r="10" fill="#2a3760" stroke={c} strokeWidth="2" />
      <rect x={x - 12} y={y + 12} width="24" height="26" rx="8" fill="#2a3760" stroke={c} strokeWidth="2" />
    </g>
  );
}

/* ------------------------------------------------------------------ STU */
function stuScene({ t, S, D, cycle }: Ctx): SceneOut {
  const RX = 50, RY = 48, CW = 62, CH = 44, COLS = 7, ROWS = 6;
  const cx = (c: number) => RX + c * CW + CW / 2;
  const cy = (r: number) => RY + r * CH + CH / 2;
  const TG: [number, number][] = [[4, 1], [2, 3], [5, 0]];
  const [tc, tr] = TG[cycle % 3];
  const HX = 548, HY = 298; // STU berhenti di titik transfer (tote sejajar rak buffer)
  const BX = 598; // pusat rak buffer (1 level, area handshake)
  const QY = 298; // pusat tote di atas bed Q1P / buffer
  const QB = 672; // posisi Q1P saat ambil dari buffer
  const DOCK = 736; // posisi Q1P di dekat conveyor
  const tx = cx(tc), ty = cy(tr);

  const sx = kf(t, [[S[1], HX], [S[2], tx], [S[4] + D[4] * 0.5, tx], [S[5], HX]]);
  const sy = kf(t, [[S[2], HY], [S[3], ty], [S[4], ty], [S[4] + D[4] * 0.5, HY]]);
  const pull = kf(t, [[S[3], 0], [S[3] + D[3] * 0.4, 1], [S[3] + D[3] * 0.7, 1], [S[3] + D[3], 0]]);
  const push = kf(t, [[S[5], 0], [S[5] + D[5] * 0.4, 1], [S[5] + D[5] * 0.7, 1], [S[5] + D[5], 0]]);
  const handshake = t >= S[5];
  const qx = kf(t, [[S[4], DOCK], [S[4] + D[4] * 0.8, QB], [S[7], QB], [S[8], DOCK]]);

  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280);
  const filled = Array.from({ length: COLS * ROWS }, () => rnd() < 0.7);
  TG.forEach(([c, r]) => (filled[r * COLS + c] = true));

  let ox: number, oy: number, oo = 1;
  if (t < S[5]) {
    ox = sx;
    oy = sy - 4 * Math.sin(Math.PI * range(t, S[3], S[3] + D[3]));
  } else if (t < S[6]) {
    ox = kf(t, [[S[5] + D[5] * 0.4, HX], [S[5] + D[5] * 0.7, BX]]);
    oy = HY;
  } else if (t < S[7]) {
    ox = kf(t, [[S[6] + D[6] * 0.2, BX], [S[6] + D[6] * 0.8, QB]]);
    oy = QY;
  } else if (t < S[8]) {
    ox = qx;
    oy = QY;
  } else {
    ox = kf(t, [[S[8], DOCK], [S[8] + D[8] * 0.8, 800]]);
    oy = kf(t, [[S[8], QY], [S[8] + D[8] * 0.25, 298]]);
    oo = kf(t, [[S[8] + D[8] * 0.75, 1], [S[8] + D[8], 0]]);
  }
  const delivered = cycle + (t >= S[8] + D[8] * 0.25 ? 1 : 0);
  const step = Math.max(0, S.findLastIndex((x) => t >= x));
  const q1pState = ["WAITING", "WAITING", "WAITING", "WAITING", "MOVING", "WAITING", "LOADING", "MOVING", "UNLOADING"][step];
  const qDir: 1 | -1 = t >= S[4] && t < S[7] ? -1 : 1; // depan Q1P menghadap arah jalan
  const toteOnBuffer = t >= S[5] + D[5] * 0.7 && t < S[6] + D[6] * 0.2;

  const node = (
    <g>
      <SpriteDefs />
      <Lbl x={RX} y={24}>RACK AISLE · STU</Lbl>
      {Array.from({ length: COLS + 1 }, (_, c) => (
        <rect key={`u${c}`} x={RX + c * CW - 2} y={RY} width="4" height={ROWS * CH} fill="#2f5bd6" opacity="0.6" />
      ))}
      {Array.from({ length: ROWS }, (_, r) => (
        <rect key={`b${r}`} x={RX} y={RY + (r + 1) * CH - 3} width={COLS * CW} height="3" fill="#f97316" opacity="0.75" />
      ))}
      {filled.map((f, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const isTarget = c === tc && r === tr;
        if (isTarget) {
          return t < S[3] ? (
            <rect key={i} x={cx(c) - 22} y={cy(r) - 14} width="44" height="26" rx="2" fill="#f97316" fillOpacity="0.9" stroke="#fdba74" />
          ) : null;
        }
        return f ? <Tote key={i} x={cx(c)} y={cy(r) - 2} w={40} h={30} /> : null;
      })}

      {/* area transfer: rak buffer 1 level untuk handshake STU ↔ Q1P */}
      <rect x={BX - 40} y={QY - 28} width="80" height="48" rx="4" fill="none" stroke="#4ade80" strokeDasharray="4 3" opacity="0.7" />
      <Lbl x={BX} y={QY - 34} anchor="middle" fill="#4ade80">BUFFER</Lbl>
      <rect x={BX - 31} y={QY + 12} width="62" height="5" rx="1.5" fill="#2a3760" stroke="#5b6fa8" />
      {Array.from({ length: 6 }, (_, k) => (
        <circle key={k} cx={BX - 23 + k * 9.2} cy={QY + 14.5} r="1.8" fill="#8b95b3" />
      ))}
      <rect x={BX - 29} y={QY + 17} width="4" height="4" fill="#2a3760" />
      <rect x={BX + 25} y={QY + 17} width="4" height="4" fill="#2a3760" />
      <rect x={BX - 31} y={QY + 6} width="3" height="8" rx="1" fill="#5b6fa8" />
      <rect x={BX + 28} y={QY + 6} width="3" height="8" rx="1" fill="#5b6fa8" />
      {!toteOnBuffer && (
        <rect x={BX - 19} y={QY - 11} width="38" height="22" rx="2" fill="none" stroke="#4ade80" strokeOpacity="0.45" strokeDasharray="3 3" />
      )}
      <line x1="500" y1="346" x2="760" y2="346" stroke="#3a4a80" strokeDasharray="6 5" />

      {/* conveyor (tepi sejajar tote di atas Q1P) */}
      <rect x="760" y="310" width="70" height="10" rx="2" fill="#2a3760" />
      <rect x="768" y="320" width="4" height="26" fill="#2a3760" />
      <rect x="816" y="320" width="4" height="26" fill="#2a3760" />
      {Array.from({ length: 3 }, (_, i) => (
        <circle key={i} cx={772 + i * 21} cy="315" r="2.5" fill="#5b6fa8" />
      ))}
      <Lbl x={816} y={30} anchor="end">CONVEYOR → PICKING</Lbl>

      {/* rel + STU */}
      <rect x="40" y="34" width="500" height="5" rx="2" fill="#3a4a80" />
      <rect x="40" y="39" width="500" height="1.5" fill="#facc15" opacity="0.7" />
      <rect x="40" y="322" width="470" height="4" rx="2" fill="#3a4a80" />
      <StuSide sx={sx} sy={sy} ext={handshake ? push : pull} armDir={handshake ? 1 : -1} reach={handshake ? 56 : 34} floorY={322} />

      {/* Q1P (tampak samping) */}
      <Q1pSide qx={qx} dir={qDir} />

      {t >= S[3] && <ActiveTote x={ox} y={oy} o={oo} />}
    </g>
  );
  return { node, metric: String(delivered), extra: { k: "Q1P", v: q1pState, c: "#f97316" } };
}

/* ------------------------------------------------------------------ Q1P */
function q1pScene({ t, S, D, cycle }: Ctx): SceneOut {
  const HX = 200, HY = 180, JX = 650;
  const yT = cycle % 2 ? 280 : 80;
  const qx = kf(t, [[S[2], HX], [S[3], JX], [S[5] + D[5] * 0.4, JX], [S[6], HX]]);
  const qy = kf(t, [[S[3], HY], [S[4], yT], [S[5], yT], [S[5] + D[5] * 0.4, HY]]);

  let tx: number, ty: number;
  if (t < S[1]) { tx = 95; ty = 170; }
  else if (t < S[2]) { tx = kf(t, [[S[1], 95], [S[2], HX]]); ty = kf(t, [[S[1], 170], [S[2], HY + 1]]); }
  else if (t < S[6]) { tx = qx; ty = qy + 1; }
  else { tx = kf(t, [[S[6], HX], [S[6] + D[6], 95]]); ty = kf(t, [[S[6], HY + 1], [S[6] + D[6], 170]]); }

  const onQ1P = t >= S[2] && t < S[6];
  const up = yT === 80;
  const qAng = kf(t, [
    [0, 180], [S[2] + D[2] * 0.9, 180], [S[3] + D[3] * 0.12, up ? 90 : 270],
    [S[5], up ? 90 : 270], [S[5] + D[5] * 0.06, up ? 270 : 90],
    [S[5] + D[5] * 0.36, up ? 270 : 90], [S[5] + D[5] * 0.44, up ? 360 : 0],
    [S[6], up ? 360 : 0], [S[6] + D[6] * 0.9, 180],
  ]);
  const pick = range(t, S[4], S[5]);
  const picking = t >= S[4] && t < S[5];
  const done = cycle + (t >= S[6] ? 1 : 0);
  const ws = (cy: number, name: string, on: boolean) => (
    <g>
      <rect x="696" y={cy - 40} width="104" height="80" rx="6" fill="#0e1428" stroke={on ? "#4ade80" : "#3a4a80"} />
      <text x="748" y={cy - 24} textAnchor="middle" fill={on ? "#4ade80" : "#8b95b3"} fontSize="11" fontWeight="700" fontFamily={MONO}>{name}</text>
      <Person x={774} y={cy + 4} active={on && picking} />
      {on && (
        <>
          <rect x="706" y={cy + 24} width="84" height="6" rx="2" fill="#1b2547" />
          <rect x="706" y={cy + 24} width={84 * (picking ? pick : t >= S[5] ? 1 : 0)} height="6" rx="2" fill="#4ade80" />
        </>
      )}
      {on && picking && (
        <text x="728" y={cy + 4} textAnchor="middle" fill="#4ade80" fontSize="9" fontFamily={MONO} className="a-blink">PICK…</text>
      )}
    </g>
  );

  const node = (
    <g>
      <SpriteDefs />
      <Lbl x={50} y={24}>TOTE DELIVERY · Q1P</Lbl>
      {/* lane */}
      <path d={`M150 ${HY}H${JX}`} stroke="#3a4a80" strokeWidth="2" strokeDasharray="6 5" fill="none" />
      <path d={`M${JX} 80V280`} stroke="#3a4a80" strokeWidth="2" strokeDasharray="6 5" fill="none" />
      <circle cx={JX} cy={HY} r="6" fill="#0e1428" stroke="#facc15" strokeWidth="2" />
      <Lbl x={JX - 12} y={HY - 12} anchor="end" fill="#facc15">JUNCTION</Lbl>
      {/* buffer */}
      <rect x="48" y="120" width="94" height="120" rx="6" fill="#0e1428" stroke="#3a4a80" />
      <Lbl x={95} y={112} anchor="middle">BUFFER</Lbl>
      <Tote x={95} y={146} w={40} h={30} />
      <Tote x={95} y={202} w={40} h={30} />
      {(t >= S[1] && t < S[6] + D[6] * 0.9) && (
        <rect x="73" y="157" width="44" height="26" rx="2" fill="none" stroke="#3a4a80" strokeDasharray="3 3" />
      )}
      {ws(80, "PWS1", yT === 80)}
      {ws(280, "PWS2", yT === 280)}

      {/* Q1P */}
      <g transform={`rotate(${qAng} ${qx} ${qy})`}>
        <image href="/fleet/q1p.png" x={qx - 36} y={qy - 25} width="72" height="51" />
        {/* tote di atas bed Q1P: ikut berputar bersama robot */}
        {onQ1P && <rect x={qx - 18} y={qy - 11} width="34" height="24" rx="2" fill="#f97316" fillOpacity="0.92" stroke="#fdba74" />}
      </g>
      <text x={qx} y={qy + 44} textAnchor="middle" fill="#f97316" fontSize="9" fontWeight="700" fontFamily={MONO}>Q1P</text>
      {!onQ1P && <rect x={tx - 17} y={ty - 12} width="34" height="24" rx="2" fill="#f97316" fillOpacity="0.92" stroke="#fdba74" />}
    </g>
  );
  return { node, metric: String(done), extra: { k: "PWS", v: yT === 80 ? "PWS1" : "PWS2", c: "#4ade80" } };
}

/* ------------------------------------------------------------------ CTU */
function ctuScene({ t, S, D, cycle }: Ctx): SceneOut {
  const RX = 40, RY = 50, CW = 62, CH = 50, COLS = 6, ROWS = 5;
  const cx = (c: number) => RX + c * CW + CW / 2;
  const cy = (r: number) => RY + r * CH + CH / 2;
  const slotY = (k: number) => 270 - k * 46;
  const SETS: [number, number][][] = [
    [[1, 3], [3, 1], [4, 3]],
    [[0, 2], [2, 4], [4, 0]],
    [[1, 0], [3, 3], [5, 2]],
  ];
  const picks = SETS[cycle % 3];
  const X0 = 530;
  const mx = picks.map(([c]) => cx(c) + 50);
  const st = [S[1], S[2], S[3]];
  const sd = [D[1], D[2], D[3]];

  const ctuX = kf(t, [
    [S[1], X0], [st[0] + sd[0] * 0.4, mx[0]], [S[2], mx[0]],
    [st[1] + sd[1] * 0.4, mx[1]], [S[3], mx[1]],
    [st[2] + sd[2] * 0.4, mx[2]], [S[4], mx[2]], [S[5], X0],
  ]);

  const hp: [number, number][] = [[S[1], slotY(0)]];
  picks.forEach(([, r], i) => {
    hp.push([st[i] + sd[i] * 0.4, cy(r)], [st[i] + sd[i] * 0.7, cy(r)], [st[i] + sd[i] * 0.92, slotY(i)]);
  });
  hp.push([S[5], slotY(2)], [S[5] + D[5] * 0.1, slotY(0)], [S[5] + D[5] * 0.3, slotY(0)], [S[5] + D[5] * 0.4, slotY(1)], [S[5] + D[5] * 0.6, slotY(1)], [S[5] + D[5] * 0.7, slotY(2)]);
  const hy = kf(t, hp);

  const arm = Math.max(
    ...picks.map((_, i) => kf(t, [[st[i] + sd[i] * 0.4, 0], [st[i] + sd[i] * 0.55, 48], [st[i] + sd[i] * 0.7, 0]])),
  );

  let loaded = 0;
  let unloaded = 0;
  const cartons = picks.map(([c, r], i) => {
    const pickDone = st[i] + sd[i] * 0.7;
    const u0 = S[5] + D[5] * (0.12 + i * 0.3);
    const slideStart = u0 + D[5] * 0.08;
    if (t >= pickDone) loaded++;
    if (t >= slideStart) unloaded++;
    let x: number, y: number;
    if (t < pickDone) {
      x = kf(t, [[st[i] + sd[i] * 0.55, cx(c)], [pickDone, mx[i]]]);
      y = kf(t, [[pickDone, cy(r)], [st[i] + sd[i] * 0.92, slotY(i)]]);
      // karton ikut handler setelah ditarik
      if (t >= st[i] + sd[i] * 0.7) y = hy;
    } else {
      x = ctuX;
      // ikut handler hanya saat sedang dinaikkan ke slot; setelah itu menetap di slot layernya
      const placed = st[i] + sd[i] * 0.92;
      y = t < placed ? hy : t < u0 ? slotY(i) : kf(t, [[u0, slotY(i)], [u0 + D[5] * 0.1, 246]]);
    }
    let o = 1;
    if (t >= slideStart) {
      x = kf(t, [[slideStart, X0], [u0 + D[5] * 0.26, 720]]);
      o = kf(t, [[u0 + D[5] * 0.2, 1], [u0 + D[5] * 0.26, 0]]);
    }
    return { x, y, o, cell: { c, r }, gone: t >= st[i] + sd[i] * 0.55 };
  });

  const node = (
    <g>
      <Lbl x={RX} y={24}>CARTON RACK · CTU</Lbl>
      {Array.from({ length: COLS + 1 }, (_, c) => (
        <rect key={`u${c}`} x={RX + c * CW - 2} y={RY} width="4" height={ROWS * CH + 6} fill="#2f5bd6" opacity="0.6" />
      ))}
      {Array.from({ length: ROWS }, (_, r) => (
        <rect key={`b${r}`} x={RX} y={RY + (r + 1) * CH - 3} width={COLS * CW} height="3" fill="#f97316" opacity="0.75" />
      ))}
      {(() => {
        let seed = 11;
        const rnd = () => ((seed = (seed * 9301 + 49297) % 233280), seed / 233280);
        const out: ReactNode[] = [];
        for (let r = 0; r < ROWS; r++)
          for (let c = 0; c < COLS; c++) {
            const own = rnd() < 0.68;
            const idx = picks.findIndex(([pc, pr]) => pc === c && pr === r);
            if (idx >= 0) {
              if (!cartons[idx].gone) out.push(<Carton key={`${c}-${r}`} x={cx(c)} y={cy(r) - 3} />);
            } else if (own) out.push(<Carton key={`${c}-${r}`} x={cx(c)} y={cy(r) - 3} />);
          }
        return out;
      })()}
      <rect x="40" y="316" width="520" height="4" rx="2" fill="#3a4a80" />

      {/* conveyor workstation: ditinggikan, dengan kaki */}
      {[540, 660, 780].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="272" width="6" height="44" fill="#2a3760" />
          <rect x={x - 12} y="314" width="24" height="3" rx="1" fill="#3a4a80" />
        </g>
      ))}
      <rect x="548" y="294" width="224" height="3" fill="#3a4a80" opacity="0.8" />
      <rect x="500" y="262" width="320" height="12" rx="2" fill="#2a3760" stroke="#5b6fa8" />
      {Array.from({ length: 15 }, (_, i) => (
        <circle key={i} cx={510 + i * 21} cy="268" r="2.5" fill="#5b6fa8" />
      ))}
      <Lbl x={810} y={338} anchor="end">WORKSTATION</Lbl>

      {/* CTU */}
      <g>
        <rect x={ctuX - 34} y="302" width="68" height="14" rx="4" fill="#1b2547" stroke="#8b5cf6" strokeWidth="1.5" />
        <circle cx={ctuX - 20} cy="318" r="4" fill="#0b1020" stroke="#3a4a80" strokeWidth="2" />
        <circle cx={ctuX + 20} cy="318" r="4" fill="#0b1020" stroke="#3a4a80" strokeWidth="2" />
        <rect x={ctuX - 25} y="56" width="4" height="246" fill="#8b5cf6" opacity="0.8" />
        <rect x={ctuX + 21} y="56" width="4" height="246" fill="#8b5cf6" opacity="0.8" />
        <rect x={ctuX - 25} y="52" width="50" height="6" rx="2" fill="#8b5cf6" />
        {Array.from({ length: 5 }, (_, k) => (
          <rect key={k} x={ctuX - 22} y={slotY(k) + 16} width="44" height="2.5" fill="#8b5cf6" opacity="0.45" />
        ))}
        <rect x={ctuX - 25 - arm} y={hy + 13} width={arm + 4} height="4" rx="1" fill="#c4b5fd" />
        <rect x={ctuX - 24} y={hy + 16} width="48" height="4" rx="1" fill="#c4b5fd" />
        <text x={ctuX} y="46" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontWeight="700" fontFamily={MONO}>CTU</text>
      </g>
      {cartons.map((c, i) => (t >= st[i] + sd[i] * 0.55 ? <Carton key={i} x={c.x} y={c.y - 1} o={c.o} /> : null))}
    </g>
  );
  const inBuffer = loaded - unloaded;
  return {
    node,
    metric: `${inBuffer}/5`,
    extra: { k: "Trip", v: `${Math.min(3, loaded)}/3`, c: "#8b5cf6" },
  };
}

/* ------------------------------------------------------------------ FMR */
function fmrScene({ t, S, D, cycle }: Ctx): SceneOut {
  const beamYs = [262, 172];
  const lvl = cycle % 2;
  const beamY = beamYs[lvl];
  const other = beamYs[1 - lvl];

  const fxAt = (tt: number) =>
    kf(tt, [
      [S[1], 10], [S[2], 82], [S[3], 82], [S[4], 492], [S[5] + D[5] * 0.4, 492], [S[6], 432], [S[6] + D[6], 10],
    ]);
  const fyAt = (tt: number) =>
    kf(tt, [
      [S[2], 312], [S[3], 286], [S[4], 286], [S[5], beamY - 14], [S[5] + D[5] * 0.4, beamY + 4], [S[6], beamY + 4], [S[6] + D[6] * 0.5, 312],
    ]);
  const fx = fxAt(t);
  const forkY = fyAt(t);

  const open = kf(t, [
    [S[3] + D[3] * 0.05, 0], [S[3] + D[3] * 0.25, 1], [S[3] + D[3] * 0.75, 1], [S[3] + D[3] * 0.95, 0],
    [S[6] + D[6] * 0.05, 0], [S[6] + D[6] * 0.25, 1], [S[6] + D[6] * 0.75, 1], [S[6] + D[6] * 0.95, 0],
  ]);
  const placedT = S[5] + D[5] * 0.4;
  const palletX = t < S[2] ? 210 : fxAt(Math.min(t, placedT)) + 128;
  const carriedBottom = fyAt(Math.min(t, placedT)) + 6;
  const palletBottom = t < S[5] ? carriedBottom : Math.min(carriedBottom, beamY);
  const stored = cycle + (t >= placedT ? 1 : 0);

  const pallet = (x: number, bottom: number, key: string) => (
    <g key={key}>
      <rect x={x - 32} y={bottom - 8} width="64" height="8" fill="#7c5a2a" stroke="#a37a3c" />
      <rect x={x - 29} y={bottom - 38} width="27" height="30" rx="2" fill="#b98a52" stroke="#e0b57a" />
      <rect x={x + 2} y={bottom - 38} width="27" height="30" rx="2" fill="#b98a52" stroke="#e0b57a" />
    </g>
  );

  const node = (
    <g>
      <Lbl x={50} y={24}>PRODUCTION</Lbl>
      <Lbl x={570} y={24}>WAREHOUSE RACK</Lbl>
      <rect x="20" y="318" width="790" height="4" rx="2" fill="#3a4a80" />
      <rect x="176" y="316" width="68" height="3" fill="#4ade80" opacity="0.6" />
      <Lbl x={210} y={338} anchor="middle" fill="#4ade80">LINE-SIDE</Lbl>

      {/* dinding + door/shutter */}
      <rect x="330" y={130 - open * 188} width="12" height="188" fill="#2a3760" stroke="#5b6fa8" />
      <rect x="330" y="40" width="12" height="90" fill="#1b2547" stroke="#3a4a80" />
      <circle cx="352" cy="52" r="5" fill={open > 0.5 ? "#4ade80" : "#ef4444"} />
      <Lbl x={336} y={34} anchor="middle">DOOR</Lbl>

      {/* rak */}
      {[568, 678, 788].map((x) => (
        <rect key={x} x={x - 2} y="90" width="4" height="228" fill="#2f5bd6" opacity="0.6" />
      ))}
      {beamYs.map((y) => (
        <rect key={y} x="568" y={y} width="220" height="5" fill="#f97316" opacity="0.75" />
      ))}
      {pallet(730, 262, "p-a")}
      {pallet(730, 172, "p-b")}
      {pallet(620, other, "p-o")}

      {/* pallet aktif */}
      {pallet(palletX, palletBottom, "p-act")}

      {/* forklift */}
      <g>
        <rect x={fx} y="272" width="84" height="40" rx="6" fill="#1b2547" stroke="#facc15" strokeWidth="1.5" />
        <rect x={fx + 8} y="262" width="34" height="10" rx="3" fill="#2a3760" stroke="#3a4a80" />
        <circle cx={fx + 25} cy="256" r="4" fill="#facc15" className="a-blink" />
        <circle cx={fx + 20} cy="312" r="9" fill="#0b1020" stroke="#3a4a80" strokeWidth="2" />
        <circle cx={fx + 64} cy="312" r="9" fill="#0b1020" stroke="#3a4a80" strokeWidth="2" />
        <rect x={fx + 84} y="150" width="8" height="162" fill="#3a4a80" />
        <rect x={fx + 92} y={forkY - 34} width="6" height="38" fill="#facc15" />
        <rect x={fx + 96} y={forkY} width="46" height="5" rx="1" fill="#facc15" />
        <text x={fx + 42} y="296" textAnchor="middle" fill="#facc15" fontSize="10" fontWeight="700" fontFamily={MONO}>FMR</text>
      </g>
    </g>
  );
  return {
    node,
    metric: String(stored),
    extra: { k: "Door", v: open > 0.5 ? "OPEN" : "CLOSED", c: open > 0.5 ? "#4ade80" : "#ef4444" },
  };
}

/* ------------------------------------------------------------------ AMR */
function amrScene({ t, S, D, cycle }: Ctx): SceneOut {
  const sxp = (c: number) => 80 + c * 86;
  const syp = (r: number) => 60 + r * 86;
  const TG: [number, number][] = [[2, 0], [1, 2], [3, 1]];
  const [tc, tr] = TG[cycle % 3];
  const tx = sxp(tc), ty = syp(tr), ay = ty + 43;
  const SX = 620;

  const gx = tx + 43; // celah antar-kolom rak
  const ax = kf(t, [
    [S[1], 430], [S[1] + D[1] * 0.3, gx], [S[1] + D[1] * 0.65, gx], [S[1] + D[1] * 0.8, tx],
    [S[3] + D[3] * 0.4, tx], [S[3] + D[3], SX],
    [S[5] + D[5] * 0.1, SX], [S[5] + D[5] * 0.65, tx],
    [S[7] + D[7] * 0.25, tx], [S[7] + D[7] * 0.45, gx], [S[7] + D[7] * 0.7, gx], [S[7] + D[7], 430],
  ]);
  const ayp = kf(t, [
    [S[1] + D[1] * 0.3, 320], [S[1] + D[1] * 0.65, ay], [S[1] + D[1] * 0.8, ay], [S[1] + D[1], ty],
    [S[3] + D[3] * 0.1, ty], [S[3] + D[3] * 0.3, ay],
    [S[5] + D[5] * 0.75, ay], [S[5] + D[5], ty],
    [S[7], ty], [S[7] + D[7] * 0.25, ay], [S[7] + D[7] * 0.45, ay], [S[7] + D[7] * 0.7, 320],
  ]);
  const ang = kf(t, [
    [0, 180], [S[1], 180], [S[1] + D[1] * 0.06, 0], [S[1] + D[1] * 0.26, 0],
    [S[1] + D[1] * 0.32, 90], [S[1] + D[1] * 0.6, 90],
    [S[1] + D[1] * 0.66, 0], [S[1] + D[1] * 0.76, 0], [S[1] + D[1] * 0.82, 90],
    [S[3], 90], [S[3] + D[3] * 0.1, 270], [S[3] + D[3] * 0.3, 270], [S[3] + D[3] * 0.4, 180],
    [S[5], 180], [S[5] + D[5] * 0.1, 0], [S[5] + D[5] * 0.65, 0], [S[5] + D[5] * 0.75, 90],
    [S[7], 90], [S[7] + D[7] * 0.08, 270], [S[7] + D[7] * 0.22, 270], [S[7] + D[7] * 0.28, 180],
    [S[7] + D[7] * 0.42, 180], [S[7] + D[7] * 0.48, 270], [S[7] + D[7] * 0.66, 270], [S[7] + D[7] * 0.72, 180],
  ]);
  const lift = kf(t, [[S[2], 1], [S[2] + D[2], 1.1], [S[6], 1.1], [S[6] + D[6], 1]]);
  const carried = t >= S[3] && t < S[6];
  const shx = carried ? ax : tx;
  const shy = carried ? ayp : ty;
  const picking = t >= S[4] && t < S[5];
  const pick = range(t, S[4], S[5]);
  const moved = cycle + (t >= S[6] ? 1 : 0);
  const SH = 28;

  const shelves: ReactNode[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 4; c++) {
      if (c === tc && r === tr) continue;
      shelves.push(<RackTop key={`${c}-${r}`} x={sxp(c)} y={syp(r)} size={SH} />);
    }

  const node = (
    <g>
      <Lbl x={50} y={24}>SHELF-TO-PERSON · AMR</Lbl>
      {[103, 189, 275].map((y) => (
        <line key={y} x1="50" y1={y} x2="650" y2={y} stroke="#3a4a80" strokeDasharray="6 6" opacity="0.7" />
      ))}
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => (
          <rect key={`s${c}-${r}`} x={sxp(c) - 23} y={syp(r) - 23} width="46" height="46" rx="4" fill="none" stroke="#3a4a80" strokeDasharray="3 4" />
        )),
      )}
      {/* parkir */}
      <rect x="380" y="296" width="100" height="48" rx="6" fill="none" stroke="#4ade80" strokeDasharray="4 4" opacity="0.7" />
      <Lbl x={430} y={358} anchor="middle" fill="#4ade80">PARK</Lbl>

      {/* station picking */}
      <rect x="664" y="70" width="140" height="200" rx="6" fill="#0e1428" stroke={picking ? "#4ade80" : "#3a4a80"} />
      <Lbl x={734} y={90} anchor="middle" fill="#4ade80">PWS</Lbl>
      <Person x={770} y={150} active={picking} />
      <rect x="676" y="236" width="116" height="6" rx="2" fill="#1b2547" />
      <rect x="676" y="236" width={116 * (picking ? pick : t >= S[5] ? 1 : 0)} height="6" rx="2" fill="#4ade80" />
      {picking && (
        <text x="712" y="190" textAnchor="middle" fill="#4ade80" fontSize="10" fontFamily={MONO} className="a-blink">PICKING…</text>
      )}

      {shelves}
      {/* AMR di atas rak biasa, tapi di bawah rak targetnya */}
      <g transform={`rotate(${ang + 180} ${ax} ${ayp})`}>
        <image href="/fleet/amr-orange.png" x={ax - 28} y={ayp - 28} width="56" height="56" />
      </g>
      {/* rak target: di atas AMR, jadi yang terlihat terangkat adalah rak */}
      <RackTop x={shx} y={shy} size={SH * lift} shadow={lift > 1 ? (lift - 1) / 0.1 : 0} />
      {!carried && (<rect x={shx - (SH * lift) / 2 - 3} y={shy - (SH * lift) / 2 - 3} width={SH * lift + 6} height={SH * lift + 6} rx="7" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.8" />)}
    </g>
  );
  return { node, metric: String(moved) };
}

const SCENES: Record<RobotCode, (c: Ctx) => SceneOut> = {
  STU: stuScene,
  Q1P: q1pScene,
  CTU: ctuScene,
  FMR: fmrScene,
  AMR: amrScene,
};

/* ------------------------------------------------------------------ UI */
export default function RobotCaseDemo() {
  const t = useT();
  const full = useIsFull();
  const [code, setCode] = useState<RobotCode>("STU");

  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-panel ${full ? "flex min-h-0 flex-1 flex-col" : ""}`}>
      <div role="tablist" aria-label={t(ui.caseDemo.choose)} className="grid grid-cols-5 border-b border-line">
        {robots.map((r) => {
          const active = r.code === code;
          return (
            <button
              key={r.code}
              role="tab"
              aria-selected={active}
              onClick={() => setCode(r.code)}
              className={`relative flex min-w-0 flex-col items-start gap-0.5 px-2 py-3 text-left transition sm:px-4 ${
                active ? "bg-panel-2" : "hover:bg-panel-2/60"
              }`}
            >
              <span className="font-mono text-base font-bold sm:text-lg" style={{ color: active ? r.accent : undefined }}>
                {r.code}
              </span>
              <span className="max-w-full truncate text-[11px] text-muted">{t(demos[r.code].title).split("·")[0].trim()}</span>
              <span className="absolute inset-x-0 bottom-0 h-0.5 transition" style={{ background: active ? r.accent : "transparent" }} />
            </button>
          );
        })}
      </div>
      <DemoPlayer key={code} demo={demos[code]} />
    </div>
  );
}

function DemoPlayer({ demo }: { demo: Demo }) {
  const t = useT();
  const full = useIsFull();
  const D = useMemo(() => demo.steps.map((s) => s.d), [demo]);
  const S = useMemo(() => D.reduce<number[]>((acc, _, i) => [...acc, i === 0 ? 0 : acc[i - 1] + D[i - 1]], []), [D]);
  const TOTAL = useMemo(() => D.reduce((a, b) => a + b, 0), [D]);

  const [elapsed, setElapsed] = useState(0);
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
      setElapsed((e) => e + dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const cycle = Math.floor(elapsed / TOTAL);
  const tt = elapsed - cycle * TOTAL;
  const step = Math.max(0, S.findLastIndex((s) => tt >= s));
  const out = SCENES[demo.code]({ t: tt, S, D, cycle });
  const jump = (i: number) => setElapsed(cycle * TOTAL + S[i] + 0.001);

  return (
    <div className={full ? "flex min-h-0 flex-1 flex-col" : undefined}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line px-4 py-3">
        <div className="mr-auto min-w-0">
          <p className="text-sm font-semibold" style={{ color: demo.accent }}>
            {t(demo.title)}
          </p>
          <p className="mt-0.5 max-w-3xl text-xs leading-relaxed text-muted">{t(demo.context)}</p>
        </div>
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
          <svg viewBox="0 0 830 360" className={`block w-full ${full ? "h-full" : ""}`} role="img" aria-label={t(demo.title)}>
            {out.node}
          </svg>
        </div>

        <aside className={`border-t border-line p-4 xl:border-l xl:border-t-0 ${full ? "min-h-0 overflow-auto" : ""}`}>
          <div className="mb-4 grid grid-cols-2 gap-2 font-mono text-xs">
            <Kpi k={demo.code} v={demo.status[step]} c={demo.accent} />
            <Kpi k={t(demo.metric)} v={out.metric} c="#4ade80" />
            {out.extra && <Kpi k={out.extra.k} v={out.extra.v} c={out.extra.c} />}
          </div>
          <p className="label mb-2">{t(ui.sim.steps)}</p>
          <ol className="space-y-1">
            {demo.steps.map((s, i) => (
              <li key={i}>
                <button
                  onClick={() => jump(i)}
                  className={`w-full rounded-md border px-2.5 py-1.5 text-left transition ${
                    i === step ? "border-orange/60 bg-orange/10" : "border-transparent hover:bg-panel-2"
                  }`}
                >
                  <span className="flex items-center gap-2 text-xs">
                    <span className={`font-mono ${i === step ? "text-orange" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={i === step ? "font-semibold" : "text-muted"}>{t(s.title)}</span>
                  </span>
                  {i === step && <span className="mt-1 block pl-7 text-[11px] leading-snug text-muted">{t(s.desc)}</span>}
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
