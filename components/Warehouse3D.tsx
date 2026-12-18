"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { warehouse3d } from "@/data/portfolio";
import { ui } from "@/data/ui";
import { Tx, useT } from "@/lib/i18n";

/**
 * Warehouse 3D untuk monitoring data.
 * Iframe baru dimuat setelah tombol ditekan supaya halaman tetap ringan.
 */
export default function Warehouse3D() {
  const t = useT();
  const reduce = useReducedMotion();
  const [live, setLive] = useState(false);
  const hasUrl = Boolean(warehouse3d.url);
  const w = ui.warehouse3d;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-2xl border border-line bg-panel"
    >
      <div className="relative aspect-[16/9] w-full bg-bg">
        {live && hasUrl ? (
          <iframe
            src={warehouse3d.url}
            title={t(w.title)}
            loading="lazy"
            allow="fullscreen"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <>
            <Image
              src={warehouse3d.poster}
              alt={t(w.title)}
              fill
              sizes="(min-width:1024px) 90vw, 100vw"
              className="object-cover"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            {hasUrl && (
              <motion.button
                type="button"
                onClick={() => setLive(true)}
                whileHover={reduce ? undefined : { scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-black/40"
              >
                <Tx v={w.run} />
              </motion.button>
            )}
          </>
        )}
        <span
          className={`absolute left-3 top-3 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
            live && hasUrl ? "bg-green text-black" : "bg-black/60 text-white"
          }`}
        >
          <Tx v={live && hasUrl ? w.live : w.screenshot} />
        </span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.4fr_1fr]">
        <ul className="space-y-2">
          {w.points.map((p) => (
            <li key={p.en} className="flex gap-2 text-sm text-ink/85">
              <span className="text-green">✓</span>
              <Tx v={p} />
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 lg:items-end">
          {hasUrl && (
            <a
              href={warehouse3d.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-line-2 px-4 py-2 text-center text-sm font-semibold transition hover:border-orange"
            >
              <Tx v={w.open} />
            </a>
          )}
          <p className="font-mono text-xs text-muted lg:text-right">
            <Tx v={w.dummy} />
          </p>
        </div>
      </div>
    </motion.div>
  );
}
