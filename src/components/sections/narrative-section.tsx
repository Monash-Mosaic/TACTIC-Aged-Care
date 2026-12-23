import { NarrativeCard } from "@/components/elements/narrative-card";
import { narrative } from "@/lib/site";

export function NarrativeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1240px] px-6 pb-16 lg:px-10 lg:pb-20">
        <h2 className="mb-10 text-center font-serif text-[28px] font-bold leading-9 tracking-[-0.01em] text-ink">
          {narrative.title}
        </h2>
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {narrative.cards.map((card) => (
            <li key={card.id} className="min-w-0">
              <NarrativeCard label={card.label} title={card.title} body={card.body} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
