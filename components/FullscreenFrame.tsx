"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ui } from "@/data/ui";
import { Tx, type L } from "@/lib/i18n";

/** true saat demo sedang tampil layar penuh; demo memakainya untuk mengisi seluruh jendela. */
const FullscreenContext = createContext(false);
export const useIsFull = () => useContext(FullscreenContext);

/**
 * Pembungkus demo: tombol "Layar penuh" membuka demo sebagai pop-up satu layar.
 * Anak yang sama dipindah gaya (bukan di-mount ulang), jadi animasi tidak ter-reset.
 */
export default function FullscreenFrame({ title, children }: { title: L; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const opener = openRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <div
      role={open ? "dialog" : undefined}
      aria-modal={open || undefined}
      className={open ? "fixed inset-0 z-[100] m-0 flex flex-col overflow-auto bg-bg" : undefined}
    >
      {open ? (
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 py-3 backdrop-blur sm:px-6">
          <p className="truncate font-mono text-sm">
            <Tx v={title} />
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-md border border-line-2 bg-panel px-3 py-1.5 font-mono text-xs transition hover:border-orange"
          >
            <Tx v={ui.fullscreen.close} />
          </button>
        </div>
      ) : (
        <div className="mb-2 flex justify-end">
          <button
            ref={openRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={false}
            className="rounded-md border border-line-2 bg-panel px-3 py-1 font-mono text-xs text-muted transition hover:border-orange hover:text-ink"
          >
            <Tx v={ui.fullscreen.open} />
          </button>
        </div>
      )}
      <div className={open ? "flex min-h-[560px] flex-1 flex-col p-3 sm:p-4" : undefined}>
        <FullscreenContext.Provider value={open}>{children}</FullscreenContext.Provider>
      </div>
    </div>
  );
}
