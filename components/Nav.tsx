import Link from "next/link";
import { profile } from "@/data/portfolio";
import { ui } from "@/data/ui";
import AnimatedName from "@/components/AnimatedName";
import ThemeToggle from "@/components/ThemeToggle";
import NavLinks from "@/components/NavLinks";
import { LangToggle } from "@/lib/i18n";

const links = [
  { id: "about", label: ui.nav.about },
  { id: "experience", label: ui.nav.experience },
  { id: "robots", label: ui.nav.robots },
  { id: "demo", label: ui.nav.demo },
  { id: "projects", label: ui.nav.projects },
  { id: "contact", label: ui.nav.contact },
];

export default function Nav() {
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6 lg:px-12 2xl:px-20">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-orange text-[13px] font-bold tracking-tight text-black">
            {initials}
          </span>
          <span className="hidden text-[13px] font-bold md:inline">
            <AnimatedName>{profile.name}</AnimatedName>
          </span>
        </Link>
        <div className="flex min-w-0 items-center gap-1">
          <NavLinks items={links} />
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              className="ml-1 shrink-0 rounded-md bg-orange px-2.5 py-1.5 font-mono text-xs font-semibold text-black"
            >
              CV
            </a>
          )}
          <LangToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
