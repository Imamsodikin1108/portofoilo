import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { industryLabel, profile, projects, robots } from "@/data/portfolio";
import { ui } from "@/data/ui";
import { Tx, type L } from "@/lib/i18n";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = projects.find((x) => x.slug === slug);
  return {
    title: p ? `${p.customer} — ${profile.name}` : "Project",
    description: p ? `${p.summary.en} | ${p.summary.id}` : undefined,
  };
}

const C = ui.caseStudy;

/** Membaca params (URL data) — harus berada di dalam <Suspense>. */
async function ProjectDetails({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const usedRobots = robots.filter((r) => p.robots.includes(r.code));

  return (
    <main className="flex-1">
      <header className="bg-grid border-b border-line">
        <div className="px-4 py-8 sm:px-6 lg:px-12 sm:py-10 2xl:px-20">
          <Link href="/#projects" className="label mb-4 inline-block hover:text-ink">
            <Tx v={C.back} />
          </Link>
          <p className="label mb-2 text-orange">
            <Tx v={C.label} /> · <Tx v={industryLabel[p.industry]} />
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{p.customer}</h1>
          {p.fullName && <p className="mt-2 text-muted">{p.fullName}</p>}
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            <Tx v={p.summary} />
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            <Meta k={C.robot} v={p.robots.join(" · ")} />
            <Meta k={C.units} v={p.units ? String(p.units) : "—"} />
            <Meta k={C.location} v={p.location ?? "—"} />
            <Meta k={C.year} v={p.year ?? "—"} />
          </dl>
        </div>
      </header>

      <div className="space-y-8 px-4 py-8 sm:px-6 lg:px-12 2xl:px-20">
        {(p.problem || p.solution) && (
          <div className="grid gap-4 md:grid-cols-2">
            {p.problem && <Block title={C.challenge} color="text-red" body={p.problem} />}
            {p.solution && <Block title={C.solution} color="text-green" body={p.solution} />}
          </div>
        )}

        {p.fleet && p.fleet.length > 0 && (
          <section>
            <h2 className="label mb-3 flex flex-wrap items-baseline gap-x-3 text-orange">
              <Tx v={C.fleet} />
              <span className="font-mono text-xs normal-case tracking-normal text-muted">
                <Tx v={C.fleetTotal} />: {p.fleet.reduce((a, f) => a + f.units, 0)}
              </span>
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {p.fleet.map((f) => {
                const r = robots.find((x) => x.code === f.code);
                return (
                  <div key={f.code + f.model} className="overflow-hidden rounded-xl border border-line bg-panel">
                    <div className="relative h-72 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(148,163,184,0.16),transparent_75%)]">
                      <Image
                        src={f.image}
                        alt={`${f.code} ${f.model}`}
                        fill
                        sizes="(min-width:768px) 45vw, 100vw"
                        className="object-contain p-3"
                      />
                      <span className="absolute bottom-1.5 right-2 font-mono text-[10px] text-muted">
                        <Tx v={C.productPhoto} />
                      </span>
                    </div>
                    <div className="flex items-end justify-between gap-3 border-t border-line p-4">
                      <div>
                        <p className="text-lg font-semibold" style={{ color: r?.accent }}>
                          {f.code} · {f.model}
                        </p>
                        <p className="text-sm text-muted">{r?.name}</p>
                      </div>
                      <p className="text-right font-mono">
                        <span className="text-3xl font-semibold">{f.units}</span>{" "}
                        <span className="text-xs text-muted">
                          <Tx v={C.unitsLabel} />
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {p.images && p.images.length > 0 && (
          <section>
            <h2 className="label mb-3 text-orange">
              <Tx v={C.software} />
            </h2>
            <div className="space-y-4">
              {p.images.map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-xl border border-line bg-panel">
                  <Image
                    src={img.src}
                    alt={img.caption.en}
                    width={1916}
                    height={903}
                    sizes="(min-width:1024px) 1000px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
                    <Tx v={img.caption} />
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {p.featured && (
          <section>
            <h2 className="label mb-3 text-orange">
              <Tx v={C.architecture} />
            </h2>
            <Architecture />
          </section>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {p.results && p.results.length > 0 && (
            <ListCard title={C.results} items={p.results} mark="✓" markClass="text-green" />
          )}
          <ListCard title={C.role} items={p.role} mark="▸" markClass="text-orange" />
          {p.modules && <ListCard title={C.modules} items={p.modules} mark="■" markClass="text-purple" />}
          {p.stack && (
            <ListCard title={C.stack} items={p.stack.map((s) => ({ id: s, en: s }))} mark="›" markClass="text-cyan" />
          )}
        </div>

        {usedRobots.length > 0 && (
          <section>
            <h2 className="label mb-3 text-orange">
              <Tx v={C.robotsUsed} />
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {usedRobots.map((r) => (
                <Link
                  href="/#robots"
                  key={r.code}
                  className="rounded-xl border border-line bg-panel p-5 transition hover:bg-panel-2"
                  style={{ borderLeft: `3px solid ${r.accent}` }}
                >
                  <p className="font-mono text-xl font-bold" style={{ color: r.accent }}>
                    {r.code} <span className="text-sm font-normal text-ink">· {r.brand} {r.name}</span>
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    <Tx v={r.summary} />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between rounded-xl border border-line bg-panel p-6 transition hover:border-orange/60"
        >
          <span>
            <span className="label block">
              <Tx v={C.next} />
            </span>
            <span className="text-xl font-semibold">{next.customer}</span>
          </span>
          <span className="font-mono text-orange transition group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </main>
  );
}

function Meta({ k, v }: { k: L; v: string }) {
  return (
    <div className="bg-panel px-4 py-4">
      <dt className="label">
        <Tx v={k} />
      </dt>
      <dd className="mt-1 font-mono text-sm font-semibold">{v}</dd>
    </div>
  );
}

function Block({ title, body, color }: { title: L; body: L; color: string }) {
  return (
    <div className="rounded-xl border border-line bg-panel p-6">
      <p className={`label mb-3 ${color}`}>
        <Tx v={title} />
      </p>
      <p className="leading-relaxed">
        <Tx v={body} />
      </p>
    </div>
  );
}

function ListCard({ title, items, mark, markClass }: { title: L; items: L[]; mark: string; markClass: string }) {
  return (
    <div className="rounded-xl border border-line bg-panel p-6">
      <p className="label mb-4">
        <Tx v={title} />
      </p>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.en} className="flex gap-2.5 text-sm">
            <span className={markClass}>{mark}</span>
            <Tx v={it} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Diagram alur data: Operator ↔ Dashboard ↔ Backend ↔ RCS ↔ Robot, plus DB. */
function Architecture() {
  const a = C.arch;
  const nodes: { t: L; s: L; c: string }[] = [
    { t: a.operator[0], s: a.operator[1], c: "#4ade80" },
    { t: a.dashboard[0], s: a.dashboard[1], c: "#3b82f6" },
    { t: a.backend[0], s: a.backend[1], c: "#8b5cf6" },
    { t: a.rcs[0], s: a.rcs[1], c: "#f97316" },
    { t: a.fleet[0], s: a.fleet[1], c: "#22d3ee" },
  ];
  return (
    <div className="bg-grid rounded-xl border border-line p-6">
      <div className="flex flex-col items-stretch md:flex-row">
        {nodes.map((n, i) => (
          <div key={n.t.en} className="flex flex-1 flex-col items-stretch md:flex-row md:items-center">
            <div className="flex-1 rounded-lg border bg-panel p-3 text-center" style={{ borderColor: n.c + "90" }}>
              <p className="text-sm font-semibold" style={{ color: n.c }}>
                <Tx v={n.t} />
              </p>
              <p className="mt-1 text-[11px] text-muted">
                <Tx v={n.s} />
              </p>
            </div>
            {i < nodes.length - 1 && <span className="py-1 text-center font-mono text-muted md:px-2 md:py-0"><span className="inline-block rotate-90 md:rotate-0">⇄</span></span>}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <div className="w-full md:w-[34%] rounded-lg border border-dashed border-line-2 bg-panel p-3 text-center">
          <p className="text-sm font-semibold">
            <Tx v={a.db[0]} />
          </p>
          <p className="mt-1 text-[11px] text-muted">
            <Tx v={a.db[1]} />
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense
      fallback={
        <main className="flex-1">
          <div className="bg-grid border-b border-line px-4 py-8 sm:px-6 lg:px-12 sm:py-10 2xl:px-20">
            <div className="h-4 w-32 animate-pulse rounded-sm bg-panel-2" />
            <div className="mt-4 h-10 w-72 max-w-full animate-pulse rounded-sm bg-panel-2" />
            <div className="mt-6 h-4 w-96 max-w-full animate-pulse rounded-sm bg-panel-2" />
          </div>
        </main>
      }
    >
      <ProjectDetails params={props.params} />
    </Suspense>
  );
}
