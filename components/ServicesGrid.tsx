"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { services, type ServiceCategory } from "@/lib/services";
import ServiceCard from "./ServiceCard";

type Filter = "all" | ServiceCategory;

const filterValues: Filter[] = ["all", "tour", "privado"];

export default function ServicesGrid() {
  const [active, setActive] = useState<Filter>("all");
  const { d } = useI18n();

  const filtered = useMemo(
    () =>
      active === "all"
        ? services
        : services.filter((s) => s.category === active),
    [active]
  );

  return (
    <div>
      <div className="mb-12 flex flex-wrap justify-center gap-3">
        {filterValues.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-5 py-2 text-[0.82rem] font-medium transition-colors ${
              active === f
                ? "border-forest bg-forest text-cream"
                : "border-forest/25 text-forest hover:bg-forest hover:text-cream"
            }`}
          >
            {d.services.filters[f]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
