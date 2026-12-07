import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { AuthorHero } from "@/components/sections/author-hero";
import { FundingCredit } from "@/components/sections/funding-credit";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-6 pt-12 lg:px-[124px]">
        <AuthorHero />
        <FundingCredit />
        <SiteFooter />
      </div>
    </div>
  );
}
