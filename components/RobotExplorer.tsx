"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { projects, robots, type RobotCode } from "@/data/portfolio";
import RobotArt from "./RobotArt";
import { fmt, ui } from "@/data/ui";
import { useT } from "@/lib/i18n";

export default function RobotExplorer() {
  const t = useT();
  const reduce = useReducedMotion();
  const [code, setCode] = useState<RobotCode>(robots[0].code);
  const [view, setView] = useState<"art" | "photo">("art");
  const r = robots.find((x) => x.code === code)!;
  const used = projects.filter((p) => p.robots.includes(code));
  const showPhoto = view === "photo" && r.photo;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel">
      {/* tab robot */}
      <div role="tablist" aria-label={t(ui.robots.choose)} className="grid grid-cols-5 border-b border-line">
        {robots.map((x) => {
          const active = x.code === code;
          return (
            <button
              key={x.code}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setCode(x.code);
                setView("art");
              }}
              className={`relative flex min-w-0 flex-col items-start gap-0.5 px-2 py-3 sm:px-4 text-left transition ${
                active ? "bg-panel-2" : "hover:bg-panel-2/60"
              }`}
            >
              <span className="font-mono text-lg font-bold" style={{ color: active ? x.accent : undefined }}>
                {x.code}
              </span>
              <span className="max-w-full truncate text-[11px] text-muted">{x.name}</span>
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 transition"
                style={{ background: active ? x.accent : "transparent" }}
              />
            </button>
          );
        })}
      </div>

      <div key={code} className="fade-up grid lg:grid-cols-[1.1fr_1fr]">
        {/* stage */}
        <div className="relative border-b border-line bg-grid lg:border-b-0 lg:border-r">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(60% 50% at 50% 60%, ${r.accent}22, transparent 70%)` }}
          />
          <div className="relative flex items-center justify-between px-5 pt-4">
            <span className="label">
              {r.brand} · {t(r.category)}
            </span>
            {r.photo && (
              <div className="flex rounded-md border border-line bg-bg p-0.5 font-mono text-[11px]">
                {(["art", "photo"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={`rounded-sm px-2 py-0.5 ${view === v ? "bg-panel-2 text-ink" : "text-muted"}`}
                  >
                    {v === "art" ? t(ui.robots.illustration) : t(ui.robots.photo)}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="relative aspect-[36/25] w-full p-4 sm:p-8">
            {showPhoto ? (
              <div className="relative h-full w-full overflow-hidden rounded-lg bg-[radial-gradient(60%_60%_at_50%_50%,rgba(148,163,184,0.16),transparent_75%)]">
                <motion.div
                  className="absolute inset-0"
                  animate={reduce ? undefined : { x: [-28, 28, -28], y: [0, -4, 0, -4, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image src={r.photo!} alt={`${r.code} — ${t(ui.robots.photo)}`} fill className="object-contain p-2" sizes="600px" />
                </motion.div>
                <span className="absolute bottom-1.5 right-2 font-mono text-[10px] text-muted">© Hikrobot</span>
              </div>
            ) : (
              <RobotArt code={r.code} accent={r.accent} className="h-full w-full" />
            )}
          </div>
        </div>

        {/* info */}
        <div className="flex flex-col p-5 sm:p-7">
          <h3 className="text-2xl font-semibold">
            <span style={{ color: r.accent }}>{r.code}</span> · {r.name}
          </h3>
          <p className="mt-3 leading-relaxed text-muted">{t(r.summary)}</p>

          <dl className="mt-6 divide-y divide-line overflow-hidden rounded-lg border border-line">
            {r.specs.map((s) => (
              <div key={s.k.en} className="grid grid-cols-[120px_1fr] gap-3 bg-bg/50 px-3 py-2 text-sm">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">{t(s.k)}</dt>
                <dd>{t(s.v)}</dd>
              </div>
            ))}
          </dl>

          <p className="label mt-6 mb-3">{t(ui.robots.howItWorks)}</p>
          <ol className="space-y-2">
            {r.howItWorks.map((h, i) => (
              <li key={h.en} className="flex gap-3 text-sm">
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-sm font-mono text-[10px] font-bold text-black"
                  style={{ background: r.accent }}
                >
                  {i + 1}
                </span>
                <span className="text-ink/90">{t(h)}</span>
              </li>
            ))}
          </ol>

          <p className="label mt-6 mb-3">{fmt(t(ui.robots.usedIn), { n: used.length })}</p>
          <div className="flex flex-wrap gap-1.5">
            {used.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-xs text-muted transition hover:border-line-2 hover:text-ink"
              >
                {p.customer} →
              </Link>
            ))}
            {used.length === 0 && <span className="text-sm text-muted">—</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
