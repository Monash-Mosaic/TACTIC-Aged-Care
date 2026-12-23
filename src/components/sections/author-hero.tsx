import Image from "next/image";

import { AuthorPortrait } from "@/components/elements/author-portrait";
import { Button } from "@/components/elements/button";
import { about } from "@/lib/site";

const ASSETS = "/images/about";

export function AuthorHero() {
  return (
    <section className="flex items-center justify-between gap-10 py-4">
      <div className="flex w-[581px] shrink-0 flex-col items-start gap-8">
        <div className="flex w-full flex-col gap-3 text-text-primary">
          <p className="font-meta text-xs/4 font-medium tracking-[0.06em] uppercase">
            {about.eyebrow}
          </p>
          <h1 className="font-serif text-4xl/[44px] font-bold tracking-[-0.015em]">{about.name}</h1>
        </div>

        <p className="w-full text-justify font-body text-base/6 font-light text-text-secondary">
          {about.bio}
        </p>

        <div className="flex w-full items-start gap-3">
          <Button
            href={about.messageHref}
            variant="dark"
            size="lg"
            icon={<AssetIcon src={`${ASSETS}/arrow-forward.svg`} />}
            className="min-w-px flex-1"
          >
            Send a Message
          </Button>
          <Button
            href={about.linkedinHref}
            variant="light"
            size="lg"
            icon={<AssetIcon src={`${ASSETS}/linkedin.svg`} />}
            className="min-w-px flex-1"
          >
            Connect on LinkedIn
          </Button>
        </div>
      </div>

      <div className="flex min-w-px flex-1 flex-col items-center justify-center">
        <AuthorPortrait src="/images/dithered/author-portrait.png" alt={about.portraitAlt} />
        <Image
          src={`${ASSETS}/line-hero.svg`}
          alt=""
          width={611}
          height={2}
          className="h-[2px] w-full"
        />
      </div>
    </section>
  );
}

function AssetIcon({ src }: { src: string }) {
  return <Image src={src} alt="" width={16} height={16} className="size-4 shrink-0" />;
}
