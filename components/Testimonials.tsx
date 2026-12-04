"use client";

import TestimonialsCarousel from "./TestimonialsCarousel";
import { useI18n } from "@/components/I18nProvider";

export default function Testimonials() {
  const { d } = useI18n();
  return (
    <section className="bg-cream-deep py-24 text-forest">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="section-head">
          <p className="eyebrow">{d.testi.eyebrow}</p>
          <h2 className="text-forest">{d.testi.title}</h2>
        </div>
        <TestimonialsCarousel />
      </div>
    </section>
  );
}
