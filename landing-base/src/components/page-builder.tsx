import { Fragment } from "react";
import { siteConfig } from "@/config/site.config";
import { SECTION_REGISTRY } from "@/components/sections/registry";
import type { SectionKey } from "@/types/tier";

const DIVIDER_BEFORE = new Set<SectionKey>(["features", "stats", "about", "faq"]);

export function PageBuilder({ sections }: { sections?: SectionKey[] }) {
  const secs = sections ?? siteConfig.sections;

  return (
    <>
      {secs.map((key) => {
        const Section = SECTION_REGISTRY[key];
        if (!Section) return null;
        return (
          <Fragment key={key}>
            {DIVIDER_BEFORE.has(key) && <div className="section-divider" />}
            <Section />
          </Fragment>
        );
      })}
    </>
  );
}
