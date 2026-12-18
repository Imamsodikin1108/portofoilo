import { Tx, type L } from "@/lib/i18n";

export default function Section({
  id,
  kicker,
  title,
  intro,
  children,
}: {
  id: string;
  kicker: L;
  title: L;
  intro?: L;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-line">
      <div className="px-4 py-16 sm:px-6 lg:px-12 2xl:px-20 sm:py-24">
        <p className="label mb-3 text-orange">
          <Tx v={kicker} />
        </p>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          <Tx v={title} />
        </h2>
        {intro ? (
          <p className="mb-8 max-w-2xl leading-relaxed text-muted">
            <Tx v={intro} />
          </p>
        ) : (
          <div className="mb-8" />
        )}
        {children}
      </div>
    </section>
  );
}
