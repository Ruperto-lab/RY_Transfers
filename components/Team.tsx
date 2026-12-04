"use client";

import Image from "next/image";
import { useI18n } from "@/components/I18nProvider";
import { team } from "@/lib/site";

export default function Team() {
  const { d } = useI18n();
  return (
    <section className="bg-cream-deep py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="section-head">
          <p className="eyebrow">{d.team.eyebrow}</p>
          <h2>{d.team.title}</h2>
        </div>

        <div className="mx-auto grid max-w-[760px] grid-cols-1 gap-10 sm:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="mx-auto mb-5 h-[180px] w-[180px] overflow-hidden rounded-full border-[3px] border-blossom shadow-[0_20px_40px_-22px_rgba(30,61,47,0.4)]">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={180}
                  height={180}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-blossom-deep">
                {member.role}
              </p>
              <h3 className="mt-1.5 font-display text-xl text-forest">
                {member.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
