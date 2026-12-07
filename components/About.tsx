"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import BranchDivider from "./BranchDivider";
import { useI18n } from "./I18nProvider";

export default function About() {
  const { d } = useI18n();
  const p = d.about.p;
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileOpacity, setMobileOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setMobileOpacity(1);
        return;
      }

      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Empieza a atenuarse cuando la sección llega cerca del header y baja hasta 0.15
      const start = 120;
      const distance = rect.height * 0.45;
      const progress = Math.min(Math.max((start - rect.top) / distance, 0), 1);

      setMobileOpacity(1 - progress * 0.50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-cream-deep py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16">
        {/* Imagen: sticky de fondo en móvil, columna normal en desktop */}
        <div
          style={{ opacity: mobileOpacity }}
          className="sticky top-24 z-0 flex items-center justify-center p-4 transition-opacity duration-150 ease-out pointer-events-none md:static md:z-auto md:opacity-100 md:pointer-events-auto"
        >
          <Image
            src="/flor-cerezo.webp"
            alt="Rama de flores de cerezo"
            width={640}
            height={640}
            className="mx-auto h-auto w-full max-w-[360px] object-contain drop-shadow-[0_12px_18px_rgba(60,40,30,0.18)] md:max-w-[480px]"
          />
        </div>

        {/* Texto: sube por encima de la imagen en móvil, columna derecha en desktop */}
        <div className="relative z-10 -mt-[10vh] pt-8 md:static md:z-auto md:mt-0 md:pt-0">
          <BranchDivider />
          <p className="eyebrow text-left">{d.about.eyebrow}</p>
          <h2 className="mb-5 mt-3 font-display text-[clamp(1.9rem,3vw,2.4rem)] text-forest">
            {d.about.title}
          </h2>
          {p.slice(0, -1).map((t) => (
            <p key={t} className="mb-4 text-[0.98rem] text-charcoal/85 md:text-charcoal/75">
              {t}
            </p>
          ))}
          <p className="text-[0.98rem] font-medium text-forest">
            {p[p.length - 1]}
          </p>
        </div>
      </div>
    </section>
  );
}
