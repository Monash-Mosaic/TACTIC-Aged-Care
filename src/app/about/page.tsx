import type { Metadata } from "next";

import { AuthorHero } from "@/components/author-hero";
import { FundingCredit } from "@/components/funding-credit";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-6 pt-12 lg:px-[124px]">
        <AuthorHero />
        <FundingCredit />
      </div>
    </div>
  );
}
