import type { RobotCode } from "@/data/portfolio";

/**
 * Ilustrasi vektor ORIGINAL (bukan foto/desain resmi) untuk tiap kategori robot,
 * dengan animasi CSS ringan. Ganti dengan foto lapangan lewat field `photo` di data.
 */

const BODY = "#1b2547";
const FRAME = "#2a3760";
const EDGE = "#3a4a80";
const TOTE = "#3b4d80";
const TOTE_EDGE = "#5b6fa8";
const CARTON = "#b9844a";
const CARTON_EDGE = "#8a5f30";

export default function RobotArt({
  code,
  accent,
  className = "",
}: {
  code: RobotCode;
  accent: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 360 250" className={className} role="img" aria-label={`Ilustrasi robot ${code}`}>
      {/* lantai */}
      <line x1="0" y1="230" x2="360" y2="230" stroke={EDGE} strokeWidth="1.5" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={15 + i * 30} cy="240" r="1.5" fill="#3b82f6" opacity="0.35" />
      ))}
      <ellipse cx="180" cy="231" rx="120" ry="5" fill="#000" opacity="0.35" />
      {code === "AMR" && <Amr a={accent} />}
      {code === "FMR" && <Fmr a={accent} />}
      {code === "CTU" && <Ctu a={accent} />}
      {code === "STU" && <Stu a={accent} />}
      {code === "Q1P" && <Q1p a={accent} />}
    </svg>
  );
}

function Carton({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={CARTON} stroke={CARTON_EDGE} />
      <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill="#d9a86a" opacity="0.6" />
    </g>
  );
}

function Tote({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={TOTE} stroke={TOTE_EDGE} />
      <rect x={x + w / 2 - w * 0.15} y={y + 4} width={w * 0.3} height="4" rx="2" fill="#0e1428" />
    </g>
  );
}

function Wheel({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill="#0b1020" stroke={EDGE} strokeWidth="2" />;
}

/* Latent / lifting AMR membawa rak */
function Amr({ a }: { a: string }) {
  return (
    <g>
      <g className="a-lift">
        <rect x="90" y="66" width="180" height="8" rx="2" fill={FRAME} />
        <rect x="90" y="138" width="180" height="8" rx="2" fill={FRAME} />
        <rect x="92" y="66" width="7" height="136" fill={FRAME} />
        <rect x="261" y="66" width="7" height="136" fill={FRAME} />
        <Carton x={104} y={34} w={46} h={32} />
        <Carton x={156} y={40} w={46} h={26} />
        <Carton x={208} y={30} w={46} h={36} />
        <Carton x={110} y={108} w={60} h={30} />
        <Carton x={180} y={112} w={64} h={26} />
        <rect x="128" y="195" width="104" height="6" rx="2" fill={a} />
      </g>
      <circle cx="96" cy="216" r="6" fill="#0b1020" stroke={EDGE} strokeWidth="2" />
      <circle cx="264" cy="216" r="6" fill="#0b1020" stroke={EDGE} strokeWidth="2" />
      <rect x="110" y="200" width="140" height="24" rx="7" fill={BODY} stroke={a} strokeWidth="1.5" />
      <rect x="116" y="214" width="128" height="3" fill={a} opacity="0.7" />
      <rect x="244" y="206" width="4" height="8" rx="1" fill="#22d3ee" className="a-blink" />
      <Wheel cx={134} cy={225} r={5} />
      <Wheel cx={226} cy={225} r={5} />
    </g>
  );
}

/* Forklift mobile robot */
function Fmr({ a }: { a: string }) {
  return (
    <g>
      <rect x="150" y="26" width="8" height="186" fill={FRAME} />
      <rect x="162" y="26" width="8" height="186" fill={FRAME} />
      <rect x="148" y="22" width="24" height="6" fill={EDGE} />
      <g className="a-fork">
        <Carton x={62} y={138} w={40} h={50} />
        <Carton x={104} y={146} w={38} h={42} />
        <rect x="56" y="188" width="92" height="10" fill="#7a5128" />
        <rect x="64" y="191" width="16" height="5" fill="#0b1020" opacity="0.6" />
        <rect x="124" y="191" width="16" height="5" fill="#0b1020" opacity="0.6" />
        <rect x="138" y="160" width="14" height="46" rx="2" fill={a} />
        <rect x="50" y="200" width="102" height="6" rx="1" fill={a} />
      </g>
      <rect x="172" y="104" width="118" height="104" rx="12" fill={BODY} stroke={a} strokeWidth="1.5" />
      <rect x="182" y="118" width="64" height="6" rx="3" fill={a} />
      <rect x="182" y="134" width="96" height="40" rx="6" fill="#0e1428" stroke={EDGE} />
      <text x="230" y="159" textAnchor="middle" fontSize="11" fontFamily="ui-monospace,monospace" fill={a}>
        AUTO
      </text>
      <rect x="248" y="86" width="26" height="18" rx="4" fill="#0e1428" stroke={a} />
      <circle cx="261" cy="95" r="3" fill="#22d3ee" className="a-blink" />
      <rect x="100" y="210" width="74" height="8" rx="3" fill={FRAME} />
      <Wheel cx={112} cy={222} r={7} />
      <Wheel cx={256} cy={214} r={16} />
    </g>
  );
}

/* Carton transfer unit: tiang tinggi + buffer box di badan */
function Ctu({ a }: { a: string }) {
  return (
    <g>
      <rect x="100" y="18" width="8" height="180" fill={FRAME} />
      <rect x="264" y="18" width="8" height="180" fill={FRAME} />
      <rect x="100" y="12" width="172" height="8" rx="2" fill={EDGE} />
      {[64, 108, 152].map((y) => (
        <rect key={y} x="176" y={y} width="88" height="4" fill={a} opacity="0.75" />
      ))}
      <Tote x={186} y={34} w={68} h={30} />
      <Tote x={186} y={78} w={68} h={30} />
      <g className="a-ctu">
        <rect x="108" y="138" width="8" height="34" fill={a} />
        <rect x="108" y="166" width="62" height="7" rx="1" fill={a} />
        <Tote x={118} y={138} w={48} h={28} />
      </g>
      <rect x="88" y="196" width="196" height="28" rx="7" fill={BODY} stroke={a} strokeWidth="1.5" />
      <rect x="96" y="210" width="180" height="3" fill={a} opacity="0.7" />
      <rect x="278" y="202" width="4" height="10" rx="1" fill="#22d3ee" className="a-blink" />
      <Wheel cx={118} cy={226} r={6} />
      <Wheel cx={254} cy={226} r={6} />
    </g>
  );
}

/* Sky transfer unit: berjalan di rel sepanjang rak (tampak depan rak) */
function Stu({ a }: { a: string }) {
  const cols = 6;
  const rows = 4;
  const filled = new Set(["0-1", "1-0", "1-2", "2-1", "2-3", "3-0", "3-2", "4-1", "4-3", "5-0", "5-2", "0-3"]);
  return (
    <g>
      {/* rak */}
      {Array.from({ length: cols + 1 }, (_, c) => (
        <rect key={`u${c}`} x={28 + c * 50} y="28" width="4" height="190" fill="#2f5bd6" opacity="0.7" />
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <rect key={`b${r}`} x="28" y={70 + r * 46} width="304" height="4" fill="#f97316" opacity="0.85" />
      ))}
      {Array.from({ length: cols }, (_, c) =>
        Array.from({ length: rows }, (_, r) =>
          filled.has(`${c}-${r}`) ? <Tote key={`t${c}${r}`} x={38 + c * 50} y={44 + r * 46} w={34} h={26} /> : null,
        ),
      )}
      {/* rel atas & bawah + busbar */}
      <rect x="18" y="14" width="324" height="6" rx="2" fill={EDGE} />
      <rect x="18" y="20" width="324" height="2" fill="#facc15" opacity="0.8" />
      <rect x="18" y="220" width="324" height="6" rx="2" fill={EDGE} />
      {/* unit STU */}
      <g className="a-stu-x">
        <rect x="56" y="12" width="26" height="12" rx="2" fill={a} />
        <rect x="58" y="218" width="22" height="10" rx="2" fill={a} />
        <rect x="60" y="22" width="4" height="198" fill={a} opacity="0.9" />
        <rect x="74" y="22" width="4" height="198" fill={a} opacity="0.9" />
        <g className="a-stu-y">
          <rect x="46" y="170" width="46" height="34" rx="3" fill="#0e1428" stroke={a} strokeWidth="2" />
          <Tote x={52} y={176} w={34} h={24} />
        </g>
      </g>
    </g>
  );
}

/* Q1P ToteRunner: robot lifting kecil membawa tote */
function Q1p({ a }: { a: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={40 + i * 10} y={170 + i * 14} width={40 - i * 8} height="2" rx="1" fill={a} opacity={0.35 - i * 0.08} />
      ))}
      <g className="a-drive">
        <g className="a-lift">
          <Tote x={132} y={124} w={96} h={62} />
          <rect x="140" y="186" width="80" height="8" rx="2" fill={a} />
        </g>
        <rect x="124" y="194" width="112" height="28" rx="9" fill={BODY} stroke={a} strokeWidth="1.5" />
        <rect x="132" y="208" width="96" height="3" fill={a} opacity="0.7" />
        <rect x="230" y="202" width="4" height="9" rx="1" fill="#22d3ee" className="a-blink" />
        <Wheel cx={146} cy={224} r={5} />
        <Wheel cx={214} cy={224} r={5} />
      </g>
    </g>
  );
}
