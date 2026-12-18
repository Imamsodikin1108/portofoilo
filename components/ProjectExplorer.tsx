"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { industryLabel, projects, robots, type RobotCode, type Industry } from "@/data/portfolio";
import { fmt, ui } from "@/data/ui";
import { useT } from "@/lib/i18n";

const robotColor = Object.fromEntries(robots.map((r) => [r.code, r.accent])) as Record<RobotCode, string>;

export default function ProjectExplorer() {
  const t = useT();
  const [robot, setRobot] = useState<RobotCode | "ALL">("ALL");
  const [industry, setIndustry] = useState<Industry | "ALL">("ALL");

  const industries = useMemo(
    () => Array.from(new Set(projects.map((p) => p.industry))),
    [],
  );

  const list = projects.filter(
    (p) =>
      (robot === "ALL" || p.robots.includes(robot)) &&
      (industry === "ALL" || p.industry === industry),
  );

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3">
        <FilterRow label={t(ui.projects.robot)}>
          <Chip active={robot === "ALL"} onClick={() => setRobot("ALL")}>
            {t(ui.projects.all)}
          </Chip>
          {robots.map((r) => (
            <Chip key={r.code} active={robot === r.code} onClick={() => setRobot(r.code)} dot={r.accent}>
              {r.code}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label={t(ui.projects.industry)}>
          <Chip active={industry === "ALL"} onClick={() => setIndustry("ALL")}>
            {t(ui.projects.all)}
          </Chip>
          {industries.map((i) => (
            <Chip key={i} active={industry === i} onClick={() => setIndustry(i)}>
              {t(industryLabel[i])}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <p className="label mb-4">
        {fmt(t(ui.projects.count), { n: list.length, total: projects.length })}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className={`group relative flex flex-col rounded-xl border bg-panel p-5 transition hover:-translate-y-0.5 hover:border-line-2 hover:bg-panel-2 ${
              p.featured ? "border-orange/50 sm:col-span-2 lg:col-span-1" : "border-line"
            }`}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{p.customer}</h3>
                {p.fullName && <p className="text-xs text-muted">{p.fullName}</p>}
              </div>
              {p.featured && (
                <span className="shrink-0 rounded-sm bg-orange px-1.5 py-0.5 font-mono text-[10px] font-bold text-black">
                  FEATURED
                </span>
              )}
            </div>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">{t(p.summary)}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {p.robots.map((r) => (
                <span
                  key={r}
                  className="rounded-sm border px-1.5 py-0.5 font-mono text-[11px]"
                  style={{ borderColor: robotColor[r] + "80", color: robotColor[r] }}
                >
                  {r}
                </span>
              ))}
              <span className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">
                {t(industryLabel[p.industry])}
              </span>
              <span className="ml-auto font-mono text-xs text-muted transition group-hover:text-orange">
                {t(ui.projects.detail)}
              </span>
            </div>
          </Link>
        ))}
        {list.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">
            {t(ui.projects.empty)}
          </p>
        )}
      </div>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="label w-20 shrink-0">{label}</span>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
  dot,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  dot?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition ${
        active
          ? "border-blue bg-blue text-white"
          : "border-line bg-panel text-muted hover:border-line-2 hover:text-ink"
      }`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />}
      {children}
    </button>
  );
}
