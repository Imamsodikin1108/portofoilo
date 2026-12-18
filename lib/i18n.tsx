"use client";

import { useEffect, useSyncExternalStore } from "react";

/** Teks dwibahasa. */
export type L = { id: string; en: string };
export type Lang = keyof L;

const KEY = "lang";
const EVENT = "langchange";

function read(): Lang {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function setLang(lang: Lang) {
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    /* storage tidak tersedia — tetap ganti untuk sesi ini */
    memo = lang;
  }
  document.documentElement.lang = lang;
  window.dispatchEvent(new Event(EVENT));
}

let memo: Lang | null = null;

/** Bahasa aktif. Default "en". Render server selalu "en", lalu klien menyesuaikan. */
export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => memo ?? read(),
    () => "en",
  );
}

/** Helper untuk komponen klien: const t = useT(); t(teks) */
export function useT() {
  const lang = useLang();
  return (v: L) => v[lang];
}

/** Untuk dipakai di server component: <Tx v={{ id: "...", en: "..." }} /> */
export function Tx({ v }: { v: L }) {
  const lang = useLang();
  return <>{v[lang]}</>;
}

export function LangToggle() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <div
      role="group"
      aria-label="Language"
      className="ml-1 flex shrink-0 rounded-md border border-line bg-panel p-0.5 font-mono text-[11px]"
    >
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded px-2 py-1 font-semibold uppercase transition ${
            lang === l ? "bg-blue text-white" : "text-muted hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
