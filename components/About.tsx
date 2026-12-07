"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import BranchDivider from "./BranchDivider";
import { useI18n } from "./I18nProvider";

export default function About() {
  const { d } = useI18n();
  const p = d.about.p;
  const containerRef = useRef<HTMLDivElement>(null);

  // useScroll con el target en la sección completa
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Transformaciones para el efecto de scroll
  // En móvil: la imagen se va atenuando mientras el texto sube
  // 0 -> start end (cuando empieza a asomar por abajo)
  // 0.3 -> cuando ya está en pantalla
  // 0.8 -> hacia el final de la lectura
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.7, 0.9], [0, 1, 0.15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.7], [0.95, 1, 1.05]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="bg-cream-deep py-24 md:py-32 relative"
    >
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-[0.9fr_1.1fr] md:items-center">

          {/* Contenedor de Imagen: Sticky en móvil, estático en desktop */}
          <div className="sticky top-20 md:static md:top-auto h-[50vh] md:h-auto flex items-center justify-center z-0 md:z-auto order-1 md:order-none overflow-hidden md:overflow-visible">
            <motion.div
              style={{
                opacity: typeof window !== 'undefined' && window.innerWidth < 768 ? opacity : 1,
                scale: typeof window !== 'undefined' && window.innerWidth < 768 ? scale : 1
              }}
              className="relative w-full h-full md:h-auto flex items-center justify-center"
            >
              <Image
                src="/flor-cerezo.webp"
                alt="Rama de flores de cerezo"
                width={640}
                height={640}
                className="w-full max-w-[480px] h-auto object-contain mx-auto drop-shadow-[0_12px_18px_rgba(60,40,30,0.18)]"
                priority
              />
            </motion.div>
          </div>

          {/* Bloque de Texto: Pasa por encima en móvil */}
          <div className="relative z-10 md:z-auto bg-transparent mt-[-10vh] md:mt-0 pt-[10vh] md:pt-0">
            <div className="bg-cream-deep/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-6 md:p-0 rounded-2xl md:rounded-none">
              <BranchDivider />
              <p className="eyebrow text-left">{d.about.eyebrow}</p>
              <h2 className="mb-5 mt-3 font-display text-[clamp(1.9rem,3vw,2.4rem)] text-forest leading-tight">
                {d.about.title}
              </h2>
              <div className="space-y-6">
                {p.slice(0, -1).map((t, i) => (
                  <p key={i} className="text-[1.05rem] md:text-[0.98rem] text-charcoal/85 leading-relaxed">
                    {t}
                  </p>
                ))}
                <p className="text-[1.05rem] md:text-[0.98rem] font-semibold text-forest leading-relaxed">
                  {p[p.length - 1]}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
