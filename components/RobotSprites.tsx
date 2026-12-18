/**
 * Gambar STU & Q1P (tampak samping) yang dipakai bersama oleh demo per robot
 * dan simulasi STU + Q1P. Semua dirender di dalam <svg>.
 */

const MONO = "ui-monospace,monospace";

/** Gradien yang dibutuhkan; render sekali di tiap <svg>. */
export function SpriteDefs() {
  return (
    <defs>
      <linearGradient id="stuBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a4a7a" />
        <stop offset="1" stopColor="#12203f" />
      </linearGradient>
      <linearGradient id="stuMast" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#22d3ee" />
        <stop offset="1" stopColor="#0e7490" />
      </linearGradient>
      <linearGradient id="q1pBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e5e9f2" />
        <stop offset="1" stopColor="#8b95b3" />
      </linearGradient>
    </defs>
  );
}

/**
 * Tote: kotak datar bersudut membulat, outline tipis lebih terang, dan lubang
 * handle gelap di dekat tepi atas. variant "orange" = tote aktif.
 */
export function Tote({
  x,
  y,
  w = 36,
  h = 27,
  o = 1,
  variant = "blue",
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  o?: number;
  variant?: "blue" | "orange";
}) {
  const orange = variant === "orange";
  const left = x - w / 2;
  const top = y - h / 2;
  return (
    <g opacity={o}>
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx="4"
        fill={orange ? "#f97316" : "#3d4e86"}
        stroke={orange ? "#fdba74" : "#6077b6"}
        strokeWidth="1"
      />
      <rect x={left + 1.5} y={top + 1.5} width={w - 3} height="1" rx="0.5" fill="#ffffff" opacity={orange ? 0.35 : 0.2} />
      <rect x={x - w * 0.14} y={top + h * 0.2} width={w * 0.28} height={Math.max(3, h * 0.13)} rx="1.5" fill={orange ? "#7c2d12" : "#10173a"} />
    </g>
  );
}

/** Tote aktif (oranye): yang sedang diproses/dibawa robot. */
export function ActiveTote({ x, y, o = 1 }: { x: number; y: number; o?: number }) {
  return <Tote x={x} y={y} w={36} h={27} o={o} variant="orange" />;
}

/**
 * STU: truk di rel, mast kembar berpenguat silang, carriage berbingkai
 * dengan lengan teleskopik (ext 0..1).
 * railY = posisi atas rel, floorY = posisi rel lantai.
 */
export function StuSide({
  sx,
  sy,
  ext,
  railY = 34,
  floorY = 318,
  armDir = -1,
  reach = 34,
}: {
  sx: number;
  sy: number;
  ext: number;
  railY?: number;
  floorY?: number;
  /** arah lengan teleskopik: -1 ke kiri (rak), 1 ke kanan (buffer) */
  armDir?: 1 | -1;
  reach?: number;
}) {
  const mastTop = railY + 6;
  const mastBottom = floorY - 4;
  const braces = Math.floor((mastBottom - mastTop) / 15);
  return (
    <g>
      {/* mast kembar + penguat silang */}
      <rect x={sx - 9} y={mastTop} width="4" height={mastBottom - mastTop} fill="url(#stuMast)" />
      <rect x={sx + 5} y={mastTop} width="4" height={mastBottom - mastTop} fill="url(#stuMast)" />
      {Array.from({ length: braces }, (_, k) => (
        <path
          key={k}
          d={`M${sx - 5} ${mastTop + 4 + k * 15} L${sx + 5} ${mastTop + 19 + k * 15}`}
          stroke="#22d3ee"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      ))}
      <rect x={sx - 16} y={floorY - 5} width="32" height="8" rx="2" fill="#0e1428" stroke="#22d3ee" />
      <rect x={sx - 10} y={floorY - 3} width="20" height="2" rx="1" fill="#22d3ee" opacity="0.7" />

      {/* truk di rel */}
      <rect x={sx - 24} y={railY - 16} width="48" height="18" rx="4" fill="url(#stuBody)" stroke="#22d3ee" strokeWidth="1.2" />
      <rect x={sx - 24} y={railY - 16} width="48" height="4" rx="2" fill="#22d3ee" />
      <circle cx={sx - 15} cy={railY + 3} r="4.5" fill="#0b1020" stroke="#7dd3fc" strokeWidth="1.5" />
      <circle cx={sx + 15} cy={railY + 3} r="4.5" fill="#0b1020" stroke="#7dd3fc" strokeWidth="1.5" />
      <circle cx={sx} cy={railY + 3} r="1.6" fill="#7dd3fc" />
      <circle cx={sx + 17} cy={railY - 6} r="2.2" fill="#4ade80" className="a-blink" />
      <text x={sx - 3} y={railY - 3} textAnchor="middle" fill="#e6eaf5" fontSize="8" fontWeight="700" fontFamily={MONO}>
        STU
      </text>

      {/* carriage berbingkai + lengan teleskopik */}
      <rect x={armDir < 0 ? sx - 30 - ext * reach : sx + 24} y={sy + 12} width={ext * reach + 6} height="3" rx="1" fill="#7dd3fc" />
      <rect x={armDir < 0 ? sx - 30 - ext * reach : sx + 24} y={sy - 15} width={ext * reach + 6} height="3" rx="1" fill="#7dd3fc" />
      <rect x={sx - 28} y={sy - 22} width="6" height="44" rx="2" fill="url(#stuBody)" stroke="#22d3ee" />
      <rect x={sx + 22} y={sy - 22} width="6" height="44" rx="2" fill="url(#stuBody)" stroke="#22d3ee" />
      <rect x={sx - 28} y={sy + 14} width="56" height="8" rx="2" fill="url(#stuBody)" stroke="#22d3ee" />
      {Array.from({ length: 6 }, (_, k) => (
        <circle key={k} cx={sx - 20 + k * 8} cy={sy + 18} r="1.8" fill="#7dd3fc" />
      ))}
      <rect x={sx - 28} y={sy - 25} width="56" height="5" rx="2" fill="#22d3ee" />
      <circle cx={sx + 24} cy={sy - 23} r="1.6" fill="#4ade80" className="a-blink" />
    </g>
  );
}

/**
 * Q1P (tampak samping): sasis perak rendah berhidung landai, tiang belakang
 * hitam bergaris hazard oranye, bed tote berrol. dir = 1 menghadap kanan, -1 kiri.
 * Bed berada di y=310 (tote duduk di atasnya, pusat tote y=298); roda menyentuh y≈345.
 */
export function Q1pSide({ qx, dir = 1 }: { qx: number; dir?: 1 | -1 }) {
  return (
    <>
      <g transform={`translate(${qx} 0) scale(${dir} 1) translate(${-qx} 0)`}>
        <ellipse cx={qx} cy="346" rx="40" ry="3" fill="#000" opacity="0.35" />

        {/* tiang belakang dengan garis hazard oranye */}
        <rect x={qx - 36} y="284" width="10" height="36" rx="2" fill="#12161f" stroke="#3a4a80" />
        {[0, 1, 2, 3].map((k) => (
          <path
            key={k}
            d={`M${qx - 36} ${290 + k * 7} L${qx - 26} ${286 + k * 7} L${qx - 26} ${290 + k * 7} L${qx - 36} ${294 + k * 7} Z`}
            fill="#f97316"
          />
        ))}
        <rect x={qx - 36} y="284" width="10" height="3" rx="1.5" fill="#fdba74" opacity="0.8" />

        {/* bed tote berrol */}
        <rect x={qx - 28} y="310" width="62" height="8" rx="1.5" fill="#12161f" stroke="#3a4a80" />
        {Array.from({ length: 7 }, (_, k) => (
          <circle key={k} cx={qx - 21 + k * 8.5} cy="314" r="2.2" fill="#f97316" />
        ))}
        <rect x={qx + 31} y="304" width="3" height="14" rx="1" fill="#12161f" stroke="#3a4a80" />

        {/* kolom lift */}
        <rect x={qx - 9} y="317" width="18" height="4" fill="#12161f" stroke="#3a4a80" />

        {/* sasis perak berhidung landai */}
        <path
          d={`M${qx - 40} 338 L${qx - 40} 327 Q${qx - 40} 321 ${qx - 33} 321 L${qx + 26} 321 Q${qx + 36} 321 ${qx + 40} 329 L${qx + 40} 338 Z`}
          fill="url(#q1pBody)"
          stroke="#cbd2e3"
          strokeWidth="1"
        />
        <rect x={qx - 40} y="321" width="80" height="2.5" rx="1" fill="#f97316" opacity="0.95" />
        <rect x={qx - 40} y="334" width="80" height="4" fill="#12161f" />
        {/* lampu & sensor depan, lampu belakang */}
        <rect x={qx + 31} y="325" width="7" height="6" rx="3" fill="#22d3ee" className="a-blink" />
        <rect x={qx + 38} y="331" width="2.5" height="4" fill="#12161f" />
        <rect x={qx - 40} y="326" width="2.5" height="6" rx="1" fill="#ef4444" />

        {/* roda dengan lengkung body */}
        {[-24, 24].map((dx) => (
          <g key={dx}>
            <path d={`M${qx + dx - 10} 338 A10 10 0 0 1 ${qx + dx + 10} 338 Z`} fill="#12161f" />
            <circle cx={qx + dx} cy="339" r="6.5" fill="#0b1020" stroke="#5b6fa8" strokeWidth="2" />
            <circle cx={qx + dx} cy="339" r="2.2" fill="#8b95b3" />
          </g>
        ))}
      </g>
      <text x={qx - 3 * dir} y="328" textAnchor="middle" fill="#1b2547" fontSize="8" fontWeight="700" fontFamily={MONO}>
        Q1P
      </text>
    </>
  );
}
