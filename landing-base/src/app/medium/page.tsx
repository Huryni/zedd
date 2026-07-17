import { PageBuilder } from "@/components/page-builder";
import type { SectionKey } from "@/types/tier";

const sections: SectionKey[] = [
  "hero",
  "features",
  "stats",
  "about",
  "faq",
  "cta",
  "footer",
];

export const metadata = {
  title: "ZEDD — Medium",
  description: "Landing page ZEDD nível Medium: todas as seções essenciais com stats e sobre.",
};

export default function MediumPage() {
  return <PageBuilder sections={sections} />;
}
