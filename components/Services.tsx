"use client";

import ServicesGrid from "./ServicesGrid";
import { useI18n } from "@/components/I18nProvider";

export default function Services() {
  const { d } = useI18n();
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="section-head">
          <p className="eyebrow">{d.services.eyebrow}</p>
          <h2>{d.services.title}</h2>
          <p>{d.services.text}</p>
        </div>
        <ServicesGrid />
      </div>
    </section>
  );
}
