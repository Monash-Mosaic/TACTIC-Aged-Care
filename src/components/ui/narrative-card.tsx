import { cn } from "@/lib/cn";

type NarrativeCardProps = {
  label: string;
  title: string;
  body: string;
  className?: string;
};

export function NarrativeCard({ label, title, body, className }: NarrativeCardProps) {
  return (
    <article
      className={cn(
        "h-full cursor-pointer border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]",
        className
      )}
    >
      <p className="font-jetbrains text-xs font-medium uppercase leading-4 tracking-[0.06em] text-ink">
        {label}
      </p>
      <h3 className="mt-4 break-words font-serif text-[28px] font-semibold leading-9 tracking-[-0.01em] text-ink">
        {title}
      </h3>
      <p className="mt-4 break-words font-zalando text-base font-light leading-6 tracking-normal text-muted">
        {body}
      </p>
    </article>
  );
}
