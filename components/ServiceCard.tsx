"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import type { Service } from "@/lib/services";

export default function ServiceCard({ service }: { service: Service }) {
  const { d, href } = useI18n();
  const tag = d.services.tag[service.category];

  return (
    <Link
      href={href(`/servicios/${service.slug}`)}
      className="group flex flex-col overflow-hidden rounded-md bg-white shadow-[0_18px_40px_-28px_rgba(30,61,47,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_50px_-26px_rgba(30,61,47,0.45)]"
    >
      <span className="px-5 pt-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-blossom-deep">
        {tag}
      </span>
      <h3 className="px-5 pt-2 text-[1.1rem] font-medium text-forest">
        {service.name}
      </h3>
      <div className="px-5 pt-3.5 font-display text-2xl text-forest">
        ${service.price}
        <span className="block font-sans text-[0.72rem] font-medium text-charcoal/50">
          {d.services.usd}
        </span>
      </div>
      <div className="m-5 mt-5 rounded border border-forest/15 bg-cream-deep py-3 text-center text-sm font-semibold text-forest transition-colors group-hover:bg-forest group-hover:text-cream">
        {d.services.book}
      </div>
    </Link>
  );
}
