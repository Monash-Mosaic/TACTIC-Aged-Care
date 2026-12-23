import Image from "next/image";
import Link from "next/link";

import { footerNav } from "@/lib/site";

const ASSETS = "/images/about";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 pt-16 pb-12 lg:px-[124px]">
      <Image
        src={`${ASSETS}/line-footer.svg`}
        alt=""
        width={1192}
        height={2}
        className="h-[2px] w-full"
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-16">
          <Partner
            label="Funded by"
            name="MCCSA"
            mask={`${ASSETS}/mccsa-logo-mask.png`}
            width={168}
          />
          <Partner
            label="Developed by"
            name="Mosaic: Monash Students for AI with Communities"
            mask={`${ASSETS}/mosaic-logo-mask.png`}
            width={143}
          />
        </div>

        <div className="flex flex-col items-start justify-center gap-8">
          <nav aria-label="Footer" className="flex w-full flex-col items-end gap-2">
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-lg/7 text-text-primary hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <CopyrightIcon />
            <p className="font-body text-base/6 font-light whitespace-nowrap text-text-secondary">
              All Rights Reserved . MCCSA
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

type PartnerProps = {
  label: string;
  name: string;
  mask: string;
  width: number;
};

/** Partner logos are tinted via a CSS mask over their alpha channel (as in the design). */
function Partner({ label, name, mask, width }: PartnerProps) {
  return (
    <div className="flex flex-col gap-3" style={{ width }}>
      <p className="font-body text-lg/7 text-text-primary">{label}</p>
      <div
        role="img"
        aria-label={name}
        className="h-8 bg-black-100"
        style={{
          width,
          maskImage: `url("${mask}")`,
          maskMode: "alpha",
          maskRepeat: "no-repeat",
          maskSize: "100% 100%",
          WebkitMaskImage: `url("${mask}")`,
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskSize: "100% 100%",
        }}
      />
    </div>
  );
}

function CopyrightIcon() {
  return (
    <div className="relative size-6 shrink-0 overflow-clip" aria-hidden="true">
      <Image src={`${ASSETS}/copyright.svg`} alt="" fill className="object-contain" />
      <div className="absolute inset-[8.33%]">
        <Image src={`${ASSETS}/copyright-inner.svg`} alt="" fill className="object-contain" />
      </div>
    </div>
  );
}
