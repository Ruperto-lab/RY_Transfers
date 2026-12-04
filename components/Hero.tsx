"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import { useEffect, useState } from "react";
import Macaw from "./Macaw";

// Las dos lapas representan a Ruperto y Yessi. Cambia nombres o frases aquí.
const macaws = [{ name: "Ruperto" }, { name: "Yessi" }];
const phrases = ["¡Pura vida!", "¡Tuanis!", "¡Qué chiva!", "¡Con mucho gusto!"];

export default function Hero() {
  const [i, setI] = useState(0);
  const { d, href } = useI18n();
  const [say, setSay] = useState<{ i: number; text: string } | null>(null);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % 5), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-cream-deep py-28 md:py-36">
      <div className="absolute left-0 top-10 flex animate-fly items-start hover:[animation-play-state:paused]">
        {macaws.map((m, idx) => (
          <button
            key={m.name}
            onClick={() => {
              setSay({ i: idx, text: phrases[Math.floor(Math.random() * phrases.length)] });
              setTimeout(() => setSay(null), 1800);
            }}
            aria-label={`${d.hero.macaw} ${m.name}`}
            className={`relative ${idx ? "-ml-6 mt-8 scale-90" : ""}`}
          >
            {say?.i === idx && (
              <span className="absolute -top-8 left-8 whitespace-nowrap rounded-full bg-forest px-3 py-1 text-xs font-semibold text-cream">
                {say.text}
              </span>
            )}
            <Macaw delay={idx * 0.2} />
          </button>
        ))}
      </div>

      <div className="relative mx-auto max-w-[760px] px-6 text-center">
        <p className="eyebrow">{d.hero.eyebrow}</p>
        <h1 className="mt-4 font-display text-[clamp(2.3rem,5vw,3.6rem)] font-medium text-forest">
          {d.hero.pre}{" "}
          <span key={i} className="inline-block italic text-blossom-deep [animation:fadeup_.5s_ease]">
            {d.hero.words[i]}
          </span>
          {d.hero.post}
        </h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[1.05rem] text-charcoal/70">
          {d.hero.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={href("/cotizar")} className="btn btn-dark !w-auto">{d.hero.cta}</Link>
          <Link href={href("/#rutas")} className="btn border border-forest/30 text-forest hover:-translate-y-0.5 hover:border-forest">{d.hero.routes}</Link>
        </div>
      </div>
    </section>
  );
}
