import { PageBuilder } from "@/components/page-builder";
import type { SectionKey } from "@/types/tier";

const sections: SectionKey[] = [
  "hero",
  "features",
  "stats",
  "about",
  "testimonials",
  "faq",
  "pricing",
  "cta",
  "footer",
];

export default function Home() {
  return <PageBuilder sections={sections} />;
}
