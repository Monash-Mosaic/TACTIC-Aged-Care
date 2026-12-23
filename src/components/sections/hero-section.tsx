import { Button } from "@/components/elements/button";
import { AsciiRendering } from "@/components/helpers/ascii-rendering";
import { hero } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 py-16 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-x-10 lg:px-10 lg:py-20">
        <div className="flex flex-col justify-center">
          <h1 className="text-[2rem] font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.35rem]">
            {hero.titleLines[0]}
            <br />
            {hero.titleLines[1]}
          </h1>
          <p className="mt-8 text-[15px] leading-[1.7] text-muted">{hero.body}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            {hero.actions.map((action) => (
              <Button
                key={action.href + action.label}
                href={action.href}
                showArrow
                className="h-12 w-full px-6 text-[15px] sm:w-auto sm:min-w-[11.25rem]"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>

        <HeroMedia />
      </div>
    </section>
  );
}

function HeroMedia() {
  // Aspect close to portrait-02’s rendered monospace proportions so contain-fit
  // fills the frame with the complete ASCII (no crop, no letterbox strip).
  return (
    <div className="relative aspect-[11/6] w-full overflow-hidden">
      <AsciiRendering
        fileName="portrait-02.txt"
        alt={hero.imageAlt}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
