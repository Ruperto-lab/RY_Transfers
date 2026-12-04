"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { testimonials, site } from "@/lib/site";

const AUTOPLAY_MS = 6000;

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const { d } = useI18n();
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const total = testimonials.length;

  const go = useCallback(
    (i: number) => setIndex(((i % total) + total) % total),
    [total]
  );

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, total]);

  function onPointerDown(e: React.PointerEvent) {
    startX.current = e.clientX;
  }

  function onPointerUp(e: React.PointerEvent) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    startX.current = null;
  }

  return (
    <div
      className="relative mx-auto max-w-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carrusel"
      aria-label={d.testi.aria}
    >
      <div
        className="overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ touchAction: "pan-y" }}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live="polite"
        >
          {testimonials.map((t, i) => (
            <figure
              key={t.author}
              className="w-full flex-shrink-0 px-2"
              aria-hidden={i !== index}
            >
              <a
                href={site.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-md border border-forest/10 bg-white p-10 text-center transition-all duration-200 hover:-translate-y-1 hover:border-blossom-deep hover:shadow-xl"
              >
                <div className="mb-4 flex items-center justify-center gap-1.5 text-lg tracking-widest text-blossom-deep" aria-hidden="true">
                  <span>★★★★★</span>
                  <span className="text-[0.7rem] font-sans font-medium text-charcoal/40 group-hover:text-blossom-deep transition-colors">
                    (Ver en Google Maps ↗)
                  </span>
                </div>
                <blockquote className="font-display text-[1.25rem] italic leading-relaxed text-forest">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-blossom-deep">
                  {t.author}
                </figcaption>
              </a>
            </figure>
          ))}
        </div>
      </div>

      <button
        onClick={() => go(index - 1)}
        aria-label={d.testi.prev}
        className="absolute left-0 top-1/2 hidden h-10 w-10 -translate-x-14 -translate-y-1/2 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-blossom hover:text-forest-deep md:flex"
      >
        ←
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label={d.testi.next}
        className="absolute right-0 top-1/2 hidden h-10 w-10 -translate-y-1/2 translate-x-14 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:bg-blossom hover:text-forest-deep md:flex"
      >
        →
      </button>

      <div className="mt-6 flex justify-center gap-2.5">
        {testimonials.map((t, i) => (
          <button
            key={t.author}
            onClick={() => go(i)}
            aria-label={`${d.testi.go} ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-7 bg-blossom" : "w-2.5 bg-forest/20 hover:bg-forest/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
