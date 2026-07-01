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

export const metadata = {
  title: "Mutare — Hyper",
  description: "Landing page Mutare nível Hyper: experiência completa com depoimentos e planos.",
};

export default function HyperPage() {
  return <PageBuilder sections={sections} />;
}
