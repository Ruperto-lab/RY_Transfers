"use client";

import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import Link from "next/link";
import { localize, services } from "@/lib/services";
import { origin, outline, pins, project } from "@/lib/map";

export default function RouteMap() {
  const [slug, setSlug] = useState<string | null>(null);
  const { d, href, locale } = useI18n();
  const o = project(origin.lon, origin.lat);
  const land = outline.map(([lon, lat], i) => {
    const { x, y } = project(lon, lat);
    return `${i ? "L" : "M"}${x},${y}`;
  });
  const found = services.find((s) => s.slug === slug);
  const selected = found && localize(found, locale);
  const sp = slug ? project(pins[slug].lon, pins[slug].lat) : null;
  const route = sp
    ? `M${o.x},${o.y} Q${(o.x + sp.x) / 2 + 30},${(o.y + sp.y) / 2 - 40} ${sp.x},${sp.y}`
    : "";

  return (
    <section id="rutas" className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="section-head">
          <p className="eyebrow">{d.map.eyebrow}</p>
          <h2>{d.map.title}</h2>
          <p>{d.map.text}</p>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <svg viewBox="0 0 700 620" className="w-full rounded-md bg-cream-deep" role="img" aria-label={d.map.aria}>
            <path d={land.join("") + "Z"} className="fill-white stroke-forest/30" strokeWidth="2" strokeLinejoin="round" />
            {route && (
              <>
                <path id="ruta" key={slug} d={route} fill="none" stroke="#D9822B" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
                <text key={`c-${slug}`} fontSize="20">
                  <animateMotion dur="3s" repeatCount="indefinite" path={route} rotate="0" />
                  🚐
                </text>
              </>
            )}
            {services.map((s) => {
              const p = project(pins[s.slug].lon, pins[s.slug].lat);
              const on = s.slug === slug;
              return (
                <g
                  key={s.slug}
                  role="button"
                  tabIndex={0}
                  aria-label={s.name}
                  className="cursor-pointer outline-none"
                  onClick={() => setSlug(s.slug)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSlug(s.slug)}
                >
                  <circle cx={p.x} cy={p.y} r={on ? 9 : 6.5} className={on ? "fill-blossom-deep" : "fill-forest hover:fill-blossom-deep"} stroke="#fff" strokeWidth="2" />
                  {on && (
                    <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize="14" fontWeight="600" className="fill-forest">
                      {s.name.split(",")[0].split(" - ")[0]}
                    </text>
                  )}
                </g>
              );
            })}
            <circle cx={o.x} cy={o.y} r="8" className="fill-blossom-deep" stroke="#fff" strokeWidth="2.5" />
            <text x={o.x - 14} y={o.y + 4} textAnchor="end" fontSize="13" fontWeight="600" className="fill-forest">✈ SJO</text>
          </svg>

          <div className="rounded-md bg-white p-8 shadow-[0_18px_40px_-28px_rgba(30,61,47,0.35)]">
            {selected ? (
              <>
                <p className="eyebrow">{d.map.from} {d.map.airport}</p>
                <h3 className="mt-2 font-display text-2xl text-forest">{selected.name}</h3>
                <p className="mt-3 text-sm text-charcoal/70">{selected.summary}</p>
                <p className="mt-5 font-display text-3xl text-forest">${selected.price} <span className="font-sans text-sm text-charcoal/50">USD</span></p>
                <p className="mt-1 text-sm text-charcoal/60">{d.map.time} {pins[selected.slug].time.replace("con ferry", d.map.ferry)}</p>
                <Link href={href(`/cotizar?destino=${selected.slug}`)} className="btn btn-dark mt-6 block text-center">
                  {d.map.cta}
                </Link>
              </>
            ) : (
              <p className="text-charcoal/70">
                {d.map.empty}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
