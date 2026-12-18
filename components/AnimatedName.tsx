/**
 * Nama dengan animasi modern & profesional, huruf kapital semua:
 *  1. tiap huruf muncul bergantian (fade + naik + blur hilang), sekali saat dimuat
 *  2. kilau halus menyapu seluruh nama secara berkala
 *  3. garis aksen yang tumbuh di bawah nama (opsional)
 * Style ada di globals.css (.name-fx, .name-letter, .name-line).
 */
export default function AnimatedName({ children, line = false }: { children: string; line?: boolean }) {
  const text = children.toUpperCase();
  let n = 0;
  return (
    <span className="name-fx relative inline-block pb-1" aria-label={text} role="text">
      <span aria-hidden className="inline-block">
        {Array.from(text).map((ch, i) => {
          if (ch === " ") return <span key={i} className="inline-block w-[0.4em]" />;
          const k = n++;
          return (
            <span key={i} className="name-letter" style={{ animationDelay: `${k * 50}ms, ${1500 + k * 80}ms` }}>
              {ch}
            </span>
          );
        })}
      </span>
      {line && <span aria-hidden className="name-line" />}
    </span>
  );
}
