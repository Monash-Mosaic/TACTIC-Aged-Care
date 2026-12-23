import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { NarrativeSection } from "@/components/sections/narrative-section";

export const metadata: Metadata = {
  title: "TACTIC Narrative",
};

export default function NarrativePage() {
  return (
    <>
      <PageIntro title="TACTIC Narrative" />
      <NarrativeSection />
    </>
  );
}
