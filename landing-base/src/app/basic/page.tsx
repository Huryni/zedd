import { PageBuilder } from "@/components/page-builder";
import type { SectionKey } from "@/types/tier";

const sections: SectionKey[] = ["hero", "features", "faq", "cta", "footer"];

export const metadata = {
  title: "ZEDD — Basic",
  description: "Landing page ZEDD nível Basic: Hero, Serviços, FAQ e CTA.",
};

export default function BasicPage() {
  return <PageBuilder sections={sections} />;
}
