"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { employer, experience } from "@/data/portfolio";
import { ui } from "@/data/ui";
import { Tx } from "@/lib/i18n";

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 18 } },
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export default function ExperienceTimeline() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-8">
      {/* Perusahaan + status saat ini */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-panel p-6 sm:p-8"
      >
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={reduce ? undefined : { rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.8 }}
            className="grid h-14 w-14 place-items-center rounded-full border border-line-2 bg-panel-2 font-mono text-sm font-semibold text-orange"
          >
            IG
          </motion.div>
          <div>
            <p className="text-xl font-semibold sm:text-2xl">{employer.name}</p>
            <p className="font-mono text-sm text-muted">
              <Tx v={employer.duration} /> · <Tx v={employer.mode} />
            </p>
          </div>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-green/40 bg-green/10 px-4 py-1.5 text-sm font-medium text-green">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full ping-soft rounded-full bg-green" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
          </span>
          <Tx v={employer.status} />
        </span>
      </motion.div>

      {/* Timeline */}
      <div className="relative pl-8 sm:pl-10">
        <motion.span
          aria-hidden
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ originY: 0 }}
          className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-orange via-line-2 to-line-2 sm:left-[9px]"
        />

        <motion.ol
          variants={list}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          {experience.map((e, i) => {
            const expandable = e.points.length > 0;
            const isOpen = open === i;
            return (
              <motion.li key={e.period.en} variants={item} className="relative">
                <span
                  className={`absolute -left-8 top-6 h-4 w-4 rounded-full border-2 sm:-left-10 sm:h-[18px] sm:w-[18px] ${
                    e.current ? "border-orange bg-orange" : "border-line-2 bg-bg"
                  }`}
                >
                  {e.current && !reduce && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-orange"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                </span>

                <motion.div
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`rounded-xl border bg-panel p-6 transition-colors hover:border-orange/60 sm:p-8 ${
                    e.current ? "border-orange/40" : "border-line"
                  }`}
                >
                  <button
                    type="button"
                    disabled={!expandable}
                    aria-expanded={expandable ? isOpen : undefined}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-4 text-left disabled:cursor-default"
                  >
                    <div>
                      <p className="text-xl font-semibold sm:text-2xl">{e.title}</p>
                      <p className="mt-1 text-sm text-muted">
                        {employer.name} · <Tx v={e.type} />
                      </p>
                      <p className="mt-3 font-mono text-xs text-orange sm:text-sm">
                        <Tx v={e.period} /> · <Tx v={e.duration} />
                      </p>
                      <p className="mt-1 text-sm text-muted">{e.location}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {e.current && (
                        <span className="rounded-md bg-orange px-2 py-0.5 font-mono text-xs font-semibold text-black">
                          <Tx v={ui.experience.current} />
                        </span>
                      )}
                      {expandable && (
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          className="text-muted"
                          aria-hidden
                        >
                          ▾
                        </motion.span>
                      )}
                    </div>
                  </button>

                  {expandable && (
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 pt-5">
                        {e.points.map((pt) => (
                          <li key={pt.en} className="flex gap-2 text-ink/85">
                            <span className="text-muted">–</span>
                            <Tx v={pt} />
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  <motion.ul
                    variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
                    className="mt-5 flex flex-wrap items-center gap-2"
                  >
                    {e.skills.map((s) => (
                      <motion.li
                        key={s}
                        variants={chip}
                        whileHover={reduce ? undefined : { scale: 1.08, y: -2 }}
                        className="rounded-md border border-cyan/40 px-2.5 py-1 font-mono text-xs text-cyan"
                      >
                        {s}
                      </motion.li>
                    ))}
                    <motion.li variants={chip} className="font-mono text-xs text-muted">
                      +{e.moreSkills} <Tx v={ui.experience.skills} />
                    </motion.li>
                  </motion.ul>
                </motion.div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </div>
  );
}
