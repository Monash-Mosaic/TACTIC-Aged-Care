import type { Metadata } from "next";

import { NarrativeSection } from "@/components/sections/narrative-section";
import { PageIntro } from "@/components/sections/page-intro";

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
