import Image from "next/image";

import { Button } from "@/components/ui/button";
import { about } from "@/lib/site";

const ASSETS = "/images/about";

export function FundingCredit() {
  const { funding } = about;

  return (
    <section className="flex items-center justify-center gap-12">
      <h2 className="w-[430px] shrink-0 font-serif text-4xl/[44px] font-bold tracking-[-0.015em] text-text-primary">
        {funding.heading}
      </h2>

      <div className="flex min-w-px flex-1 flex-col gap-6 bg-surface-card p-12 shadow-[0_0_24px_rgba(0,0,0,0.05)]">
        <Image
          src={`${ASSETS}/mccsa-logo.png`}
          alt={funding.logoAlt}
          width={405}
          height={77}
          className="h-[72px] w-[378px] max-w-full object-contain object-left"
        />

        <div className="flex w-full flex-col gap-3">
          <p className="font-meta text-xs/4 font-medium tracking-[0.06em] text-text-secondary uppercase">
            {funding.eyebrow}
          </p>
          <p className="font-serif text-[28px]/9 font-semibold tracking-[-0.01em] text-text-primary">
            {funding.organisation}
          </p>
        </div>

        <Button
          href={funding.contactHref}
          variant="dark"
          size="lg"
          icon={<Image src={`${ASSETS}/arrow-forward.svg`} alt="" width={16} height={16} />}
          className="w-full"
        >
          Contact
        </Button>
      </div>
    </section>
  );
}
