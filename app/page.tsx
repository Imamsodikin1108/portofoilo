import Image from "next/image";
import Link from "next/link";
import FleetMap from "@/components/FleetMap";
import ProjectExplorer from "@/components/ProjectExplorer";
import RackDemo from "@/components/RackDemo";
import RobotExplorer from "@/components/RobotExplorer";
import Section from "@/components/Section";
import AnimatedName from "@/components/AnimatedName";
import FullscreenFrame from "@/components/FullscreenFrame";
import RobotCaseDemo from "@/components/RobotCaseDemo";
import SystemFlow from "@/components/SystemFlow";
import Warehouse3D from "@/components/Warehouse3D";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { profile, projects, robots, skills, workflow } from "@/data/portfolio";
import { ui } from "@/data/ui";
import { Tx } from "@/lib/i18n";

export default function Home() {
  const featured = projects.find((p) => p.featured);
  const industries = new Set(projects.map((p) => p.industry)).size;
  const [roleA, roleB] = profile.role.split("&");

  return (
    <main className="flex-1">
      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 opacity-70">
          <FleetMap />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/85 to-bg/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />

        <div className="px-4 pb-20 pt-20 sm:px-6 lg:px-12 2xl:px-20 sm:pt-28">
          <p className="label mb-5 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green" />
            <Tx v={ui.hero.status} /> · {profile.location}
          </p>
          <p className="mb-4 text-3xl font-extrabold sm:text-5xl">
            <AnimatedName line>{profile.name}</AnimatedName>
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            {roleA}
            <span className="text-orange">&amp;</span>
            {roleB}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            <Tx v={profile.tagline} />
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              <Tx v={ui.hero.ctaProjects} />
            </Link>
            <Link
              href="#contact"
              className="rounded-md border border-line-2 bg-panel/70 px-5 py-2.5 text-sm font-semibold transition hover:border-blue"
            >
              <Tx v={ui.hero.ctaContact} />
            </Link>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                className="rounded-md border border-line-2 bg-panel/70 px-5 py-2.5 text-sm font-semibold transition hover:border-cyan"
              >
                <Tx v={ui.hero.cv} />
              </a>
            )}
          </div>

          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {[
              { k: ui.hero.statCustomers, v: projects.length },
              { k: ui.hero.statRobots, v: robots.length },
              { k: ui.hero.statIndustries, v: industries },
            ].map((s) => (
              <div key={s.k.en} className="bg-panel/90 px-4 py-4 sm:px-6">
                <dd className="font-mono text-3xl font-semibold sm:text-4xl">{s.v}</dd>
                <dt className="label mt-1">
                  <Tx v={s.k} />
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================= CUSTOMER STRIP ================= */}
      <section className="border-b border-line bg-panel/40">
        <div className="px-4 py-6 sm:px-6 lg:px-12 2xl:px-20">
          <p className="label mb-3">
            <Tx v={ui.trustedBy} />
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {projects.map((p) => (
              <li key={p.slug} className="font-mono text-sm text-ink/70">
                {p.customer}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <Section id="about" kicker={ui.about.kicker} title={ui.about.title}>
        <div className="grid gap-8">
          <div className="space-y-4 text-lg leading-relaxed text-ink/85">
            {profile.about.map((p) => (
              <p key={p.en}>
                <Tx v={p} />
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {robots.map((r) => (
                <span
                  key={r.code}
                  className="rounded-md border px-2 py-1 font-mono text-xs"
                  style={{ borderColor: r.accent + "70", color: r.accent }}
                >
                  Hikrobot {r.code}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ================= EXPERIENCE ================= */}
      <Section id="experience" kicker={ui.experience.kicker} title={ui.experience.title}>
        <ExperienceTimeline />
      </Section>

      {/* ================= ROBOTS ================= */}
      <Section id="robots" kicker={ui.robots.kicker} title={ui.robots.title} intro={ui.robots.intro}>
        <RobotExplorer />
      </Section>

      {/* ================= FEATURED ================= */}
      {featured?.images?.[0] && (
        <Section id="featured" kicker={ui.featured.kicker} title={{ id: featured.customer, en: featured.customer }}>
          <Link
            href={`/projects/${featured.slug}`}
            className="group grid overflow-hidden rounded-xl border border-line bg-panel transition hover:border-orange/60 lg:grid-cols-[1.4fr_1fr]"
          >
            <div className="relative aspect-[16/8] overflow-hidden border-b border-line lg:border-b-0 lg:border-r">
              <Image
                src={featured.images[0].src}
                alt={featured.images[0].caption.en}
                fill
                sizes="(min-width:1024px) 640px, 100vw"
                className="object-cover object-left-top transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col p-6">
              <p className="label mb-2">{featured.fullName}</p>
              <p className="mb-5 leading-relaxed text-muted">
                <Tx v={featured.summary} />
              </p>
              <ul className="mb-6 space-y-2">
                {featured.results?.slice(0, 3).map((r) => (
                  <li key={r.en} className="flex gap-2 text-sm">
                    <span className="text-green">✓</span>
                    <Tx v={r} />
                  </li>
                ))}
              </ul>
              <span className="mt-auto font-mono text-sm text-orange">
                <Tx v={ui.featured.read} />
              </span>
            </div>
          </Link>
        </Section>
      )}

      {/* ================= DEMO ================= */}
      <Section id="demo" kicker={ui.demo.kicker} title={ui.demo.title} intro={ui.demo.intro}>
        <div className="space-y-8">
          <FullscreenFrame title={ui.caseDemo.title}>
            <RobotCaseDemo />
          </FullscreenFrame>
          <FullscreenFrame title={ui.sim.title}>
            <SystemFlow />
          </FullscreenFrame>
          <FullscreenFrame title={ui.rack.title}>
            <RackDemo />
          </FullscreenFrame>
        </div>
      </Section>

      {/* ================= WAREHOUSE 3D ================= */}
      <Section id="warehouse-3d" kicker={ui.warehouse3d.kicker} title={ui.warehouse3d.title} intro={ui.warehouse3d.intro}>
        <Warehouse3D />
      </Section>

      {/* ================= PROJECTS ================= */}
      <Section id="projects" kicker={ui.projects.kicker} title={ui.projects.title}>
        <ProjectExplorer />
      </Section>

      {/* ================= WORKFLOW ================= */}
      <Section id="workflow" kicker={ui.workflow.kicker} title={ui.workflow.title}>
        <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {workflow.map((w, i) => (
            <li key={w.step.en} className="bg-panel p-5">
              <p className="mb-2 font-mono text-xs text-orange">STEP {String(i + 1).padStart(2, "0")}</p>
              <p className="mb-1.5 font-semibold">
                <Tx v={w.step} />
              </p>
              <p className="text-sm leading-relaxed text-muted">
                <Tx v={w.desc} />
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ================= SKILLS ================= */}
      <Section id="skills" kicker={ui.skills.kicker} title={ui.skills.title} intro={ui.skills.intro}>
        <div className="grid gap-3 lg:grid-cols-6">
          {skills.map((s, i) => (
            <div
              key={s.group.en}
              className={`rounded-xl border p-5 ${
                s.featured
                  ? "border-orange/40 bg-gradient-to-br from-orange/10 to-panel lg:col-span-6"
                  : `border-line bg-panel ${i <= 3 ? "lg:col-span-2" : "lg:col-span-3"}`
              }`}
            >
              <p className={`label ${s.featured ? "text-orange" : "text-cyan"}`}>
                <Tx v={s.group} />
              </p>
              {s.note && (
                <p className="mt-1 max-w-2xl text-sm text-muted">
                  <Tx v={s.note} />
                </p>
              )}
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li
                    key={it.en}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs transition hover:-translate-y-0.5 ${
                      s.featured
                        ? "border-orange/40 bg-orange/10 text-ink hover:border-orange"
                        : "border-line bg-bg text-ink/90 hover:border-cyan/60"
                    }`}
                  >
                    <Tx v={it} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ================= CONTACT ================= */}
      <Section id="contact" kicker={ui.contact.kicker} title={ui.contact.title}>
        <div className="rounded-xl border border-line bg-panel p-6 sm:p-10">
          <p className="mb-6 max-w-xl text-muted">
            <Tx v={ui.contact.text} />
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-orange px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"
            >
              {profile.email}
            </a>
            {profile.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                className="rounded-md border border-line-2 px-5 py-2.5 text-sm font-semibold hover:border-green"
              >
                WhatsApp
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line-2 px-5 py-2.5 text-sm font-semibold hover:border-blue"
              >
                LinkedIn
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line-2 px-5 py-2.5 text-sm font-semibold hover:border-purple"
              >
                GitHub
              </a>
            )}
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                className="rounded-md border border-line-2 px-5 py-2.5 text-sm font-semibold hover:border-cyan"
              >
                <Tx v={ui.hero.cv} />
              </a>
            )}
          </div>
        </div>
      </Section>
    </main>
  );
}
