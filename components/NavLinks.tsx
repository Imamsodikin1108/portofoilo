"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Tx, type L } from "@/lib/i18n";

type NavItem = { id: string; label: L };

export default function NavLinks({ items }: { items: NavItem[] }) {
  const onHome = usePathname() === "/";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    const update = () => {
      // section aktif = section terakhir yang bagian atasnya sudah melewati header
      let current: string | null = null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items, onHome]);

  return (
    <div className="hidden items-center gap-1 sm:flex">
      {items.map((l) => {
        const isActive = onHome && active === l.id;
        return (
          <Link
            key={l.id}
            href={`/#${l.id}`}
            aria-current={isActive ? "location" : undefined}
            className={`relative rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
              isActive ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="nav-pointer"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-md border border-orange/40 bg-orange/10"
              >
                <span className="absolute -bottom-px left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-orange" />
              </motion.span>
            )}
            <Tx v={l.label} />
          </Link>
        );
      })}
    </div>
  );
}
