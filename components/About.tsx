"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import BranchDivider from "./BranchDivider";
import { useI18n } from "./I18nProvider";

export default function About() {
  const { d } = useI18n();
  const p = d.about.p;
  return (
    <section id="about" className="bg-cream-deep py-24">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div className="relative">
          <div aria-hidden="true" className="absolute -left-6 -top-6 -z-10 h-28 w-28 rounded border border-blossom-deep" />
          <Image src={site.aboutImage} alt={site.name} width={640} height={420} className="rounded-md shadow-[0_30px_60px_-25px_rgba(30,61,47,0.35)]" />
        </div>
        <div>
          <BranchDivider />
          <p className="eyebrow text-left">{d.about.eyebrow}</p>
          <h2 className="mb-5 mt-3 font-display text-[clamp(1.9rem,3vw,2.4rem)] text-forest">{d.about.title}</h2>
          {p.slice(0, -1).map((t) => (
            <p key={t} className="mb-4 text-[0.98rem] text-charcoal/75">{t}</p>
          ))}
          <p className="text-[0.98rem] font-medium text-forest">{p[p.length - 1]}</p>
        </div>
      </div>
    </section>
  );
}
