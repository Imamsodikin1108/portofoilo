"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ui } from "@/data/ui";
import { useIsFull } from "@/components/FullscreenFrame";
import { useT } from "@/lib/i18n";

/**
 * Demo interaktif "Rack Monitoring" dengan data dummy.
 * Klik cell untuk melihat detail & ubah status.
 */

type Status = "filled" | "empty" | "emptyBox" | "process" | "abnormal";
type Side = "F" | "R";
type Cell = { id: string; side: Side; layer: number; col: number; status: Status; part?: string; qty?: number };

const LAYERS = 8;
const COLS = 4;

const STATUS: Record<Status, { color: string }> = {
  filled: { color: "#4ade80" },
  emptyBox: { color: "#3b82f6" },
  empty: { color: "#2a3760" },
  process: { color: "#f97316" },
  abnormal: { color: "#ef4444" },
};

// generator deterministik agar render server & client identik
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function initialCells(): Cell[] {
  const rnd = seeded(42);
  const cells: Cell[] = [];
  (["F", "R"] as Side[]).forEach((side) => {
    for (let layer = LAYERS; layer >= 1; layer--) {
      for (let col = 1; col <= COLS; col++) {
        const r = rnd();
        const status: Status = r < 0.5 ? "filled" : r < 0.68 ? "emptyBox" : r < 0.95 ? "empty" : "abnormal";
        cells.push({
          id: `A01L${String(layer).padStart(2, "0")}C${col}${side}`,
          side,
          layer,
          col,
          status,
          part: status === "filled" ? `PN-${Math.floor(10000 + rnd() * 89999)}` : undefined,
          qty: status === "filled" ? Math.floor(5 + rnd() * 95) : undefined,
        });
      }
    }
  });
  return cells;
}

export default function RackDemo() {
  const t = useT();
  const full = useIsFull();
  const areaRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // layar penuh: skala rak mengikuti ruang yang tersedia (tinggi & lebar)
  useEffect(() => {
    const area = areaRef.current;
    const inner = innerRef.current;
    if (!full || !area || !inner) return;
    const fit = () => {
      const s = Math.min((area.clientWidth - 48) / inner.offsetWidth, (area.clientHeight - 48) / inner.offsetHeight);
      setScale(Math.max(1, Math.min(s, 3)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(area);
    return () => ro.disconnect();
  }, [full]);
  const sc = full ? scale : 1;
  const sl = (st: Status) => t(ui.rack.statuses[st]);
  const [cells, setCells] = useState<Cell[]>(initialCells);
  const [selected, setSelected] = useState<string | null>("A01L05C3R");
  const [auto, setAuto] = useState(true);

  // simulasi robot CTU mengambil/menaruh box
  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setCells((prev) => {
        const next = prev.map((c) => (c.status === "process" ? settle(c) : c));
        const candidates = next.filter((c) => c.status === "filled" || c.status === "empty" || c.status === "emptyBox");
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        return next.map((c) => (c.id === pick?.id ? { ...c, status: "process" as Status } : c));
      });
    }, 1400);
    return () => clearInterval(timer);
  }, [auto]);

  const stats = useMemo(() => {
    const count = (s: Status) => cells.filter((c) => c.status === s).length;
    const filled = count("filled");
    return {
      util: Math.round((filled / cells.length) * 100),
      filled,
      emptyBox: count("emptyBox"),
      empty: count("empty"),
      process: count("process"),
      abnormal: count("abnormal"),
    };
  }, [cells]);

  const sel = cells.find((c) => c.id === selected);

  const setStatus = (s: Status) =>
    setCells((prev) =>
      prev.map((c) =>
        c.id === selected
          ? {
              ...c,
              status: s,
              part: s === "filled" ? c.part ?? "PN-NEW" : undefined,
              qty: s === "filled" ? c.qty ?? 1 : undefined,
            }
          : c,
      ),
    );

  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-panel ${full ? "flex min-h-0 flex-1 flex-col" : ""}`}>
      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
        <span className="mr-2 text-sm font-semibold">{t(ui.rack.title)}</span>
        <Stat color="#4ade80" label={t(ui.rack.utilization)} value={`${stats.util}%`} />
        <Stat color="#4ade80" label={sl("filled")} value={stats.filled} />
        <Stat color="#3b82f6" label={sl("emptyBox")} value={stats.emptyBox} />
        <Stat color="#8b95b3" label={sl("empty")} value={stats.empty} />
        <Stat color="#f97316" label={sl("process")} value={stats.process} />
        <Stat color="#ef4444" label={sl("abnormal")} value={stats.abnormal} />
        <button
          type="button"
          onClick={() => setAuto((a) => !a)}
          className={`ml-auto rounded-md border px-2.5 py-1 font-mono text-xs ${
            auto ? "border-blue bg-blue text-white" : "border-line text-muted hover:text-ink"
          }`}
        >
          {auto ? t(ui.rack.liveOn) : t(ui.rack.liveOff)}
        </button>
      </div>

      <div className={`grid gap-0 lg:grid-cols-[1fr_280px] ${full ? "min-h-0 flex-1 lg:grid-cols-[1fr_340px] lg:grid-rows-[minmax(0,1fr)]" : ""}`}>
        {/* rack */}
        <div
          ref={areaRef}
          className={`bg-grid overflow-hidden ${full ? "flex min-h-0 items-center justify-center" : "p-4 sm:p-6"}`}
        >
          <div ref={innerRef} style={full ? { transform: `scale(${sc})`, transformOrigin: "center" } : undefined}>
          <div className="mx-auto flex w-fit gap-6 sm:gap-10">
            {(["F", "R"] as Side[]).map((side) => (
              <div key={side}>
                <p className="label mb-2 text-center">{side === "F" ? t(ui.rack.front) : t(ui.rack.rear)} · RACK-A01</p>
                <div className="flex">
                  <div className="w-1.5 rounded-sm bg-blue/70" />
                  <div
                    className="grid gap-x-1 border-y-4 border-orange bg-bg/60"
                    style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0,1fr))` }}
                  >
                    {cells
                      .filter((c) => c.side === side)
                      .map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelected(c.id)}
                          title={`${c.id} · ${sl(c.status)}`}
                          aria-label={`${c.id} ${sl(c.status)}`}
                          className={`relative h-7 w-10 border-b-[3px] border-orange/90 transition sm:h-8 sm:w-12 ${
                            selected === c.id ? "outline-2 outline-offset-[-2px] outline-cyan" : ""
                          }`}
                        >
                          {c.status !== "empty" && (
                            <span
                              className={`absolute inset-x-1.5 bottom-0.5 top-1.5 rounded-sm transition-colors duration-500 ${
                                c.status === "process" ? "animate-pulse" : ""
                              }`}
                              style={{ background: STATUS[c.status].color, opacity: c.status === "emptyBox" ? 0.55 : 0.9 }}
                            />
                          )}
                        </button>
                      ))}
                  </div>
                  <div className="w-1.5 rounded-sm bg-blue/70" />
                  <div className="ml-1.5 flex flex-col">
                    {Array.from({ length: LAYERS }, (_, i) => (
                      <span key={i} className="flex h-7 items-end font-mono text-[10px] text-muted sm:h-8">
                        L{LAYERS - i}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {(Object.keys(STATUS) as Status[]).map((s) => (
              <span key={s} className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                <span className="h-2.5 w-2.5 rounded-sm border border-line-2" style={{ background: STATUS[s].color }} />
                {sl(s)}
              </span>
            ))}
          </div>
          </div>
        </div>

        {/* detail panel */}
        <aside className={`border-t border-line p-4 lg:border-l lg:border-t-0 ${full ? "min-h-0 overflow-auto" : ""}`}>
          <p className="label mb-1">{t(ui.rack.cellDetail)}</p>
          {sel ? (
            <>
              <p className="mb-4 font-mono text-sm font-semibold">{sel.id}</p>
              <div className="mb-4 grid grid-cols-3 gap-2 font-mono text-xs">
                <Field k={t(ui.rack.layer)} v={`L${sel.layer}`} />
                <Field k={t(ui.rack.col)} v={`C${sel.col}`} />
                <Field k={t(ui.rack.depth)} v={(sel.side === "F" ? t(ui.rack.front) : t(ui.rack.rear)).toUpperCase()} />
              </div>
              <p className="label mb-2">{t(ui.rack.status)}</p>
              <div className="mb-4 grid grid-cols-2 gap-1.5">
                {(Object.keys(STATUS) as Status[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-left text-xs transition ${
                      sel.status === s ? "border-cyan bg-cyan/10 text-ink" : "border-line text-muted hover:text-ink"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: STATUS[s].color }} />
                    {sl(s)}
                  </button>
                ))}
              </div>
              <p className="label mb-2">{t(ui.rack.part)}</p>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <Field k="Part No" v={sel.part ?? "—"} />
                <Field k="Qty" v={sel.qty?.toString() ?? "—"} />
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">{t(ui.rack.clickHint)}</p>
          )}
        </aside>
      </div>
    </div>
  );
}

function settle(c: Cell): Cell {
  const filled = Math.random() < 0.55;
  return filled
    ? { ...c, status: "filled", part: c.part ?? `PN-${Math.floor(10000 + Math.random() * 89999)}`, qty: c.qty ?? 24 }
    : { ...c, status: Math.random() < 0.5 ? "emptyBox" : "empty", part: undefined, qty: undefined };
}

function Stat({ color, label, value }: { color: string; label: string; value: string | number }) {
  return (
    <span className="flex items-center gap-1.5 rounded-md border border-line bg-bg px-2 py-1 font-mono text-[11px] text-muted">
      <span className="font-semibold" style={{ color }}>
        {value}
      </span>
      {label}
    </span>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-md border border-line bg-bg px-2 py-1.5">
      <p className="text-[9px] uppercase tracking-wider text-muted">{k}</p>
      <p className="truncate font-semibold">{v}</p>
    </div>
  );
}
