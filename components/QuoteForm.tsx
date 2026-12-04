"use client";

import { useState, type FormEvent } from "react";
import Frog from "./Frog";
import { useI18n } from "./I18nProvider";
import { services } from "@/lib/services";
import { buildWhatsAppUrl, estimate, type QuoteData } from "@/lib/quote";

const input =
  "w-full rounded border border-forest/20 bg-cream px-3.5 py-3 text-sm focus:outline-2 focus:outline-blossom-deep";
const label =
  "mb-1.5 block text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-charcoal/50";

export default function QuoteForm({ defaultSlug }: { defaultSlug?: string }) {
  const [q, setQ] = useState<QuoteData>({
    direction: "desde",
    slug: services.some((s) => s.slug === defaultSlug) ? defaultSlug! : services[0].slug,
    date: "",
    time: "",
    passengers: 2,
    bags: 2,
    roundTrip: false,
    name: "",
    phone: "",
    notes: "",
  });
  const set = <K extends keyof QuoteData>(k: K, v: QuoteData[K]) =>
    setQ((prev) => ({ ...prev, [k]: v }));
  const { locale, d: t } = useI18n();
  const [hop, setHop] = useState(0);
  const [thanks, setThanks] = useState(false);
  const total = estimate(q);

  function submit(e: FormEvent) {
    e.preventDefault();
    setHop((n) => n + 1);
    setThanks(true);
    setTimeout(() => setThanks(false), 5000);
    window.open(buildWhatsAppUrl(q, locale), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
      <div className="rounded-md bg-white p-8 shadow-[0_25px_55px_-30px_rgba(30,61,47,0.35)]">
        <div className="mb-5 grid grid-cols-2 gap-2 rounded-full bg-cream-deep p-1">
          {(["desde", "hacia"] as const).map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => set("direction", d)}
              className={`rounded-full py-2.5 text-sm font-semibold transition-colors ${
                q.direction === d ? "bg-forest text-cream" : "text-forest"
              }`}
            >
              {d === "desde" ? t.quote.from : t.quote.to}
            </button>
          ))}
        </div>

        <div className="mb-4">
          <label className={label}>{q.direction === "desde" ? t.quote.dest : t.quote.pickup}</label>
          <select className={input} value={q.slug} onChange={(e) => set("slug", e.target.value)}>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-4">
          <div><label className={label}>{t.quote.date}</label><input type="date" required className={input} value={q.date} onChange={(e) => set("date", e.target.value)} /></div>
          <div><label className={label}>{t.quote.time}</label><input type="time" required className={input} value={q.time} onChange={(e) => set("time", e.target.value)} /></div>
          <div><label className={label}>{t.quote.pax}</label><input type="number" min={1} max={20} required className={input} value={q.passengers} onChange={(e) => set("passengers", +e.target.value)} /></div>
          <div><label className={label}>{t.quote.bags}</label><input type="number" min={0} max={30} className={input} value={q.bags} onChange={(e) => set("bags", +e.target.value)} /></div>
        </div>

        <label className="mb-4 flex items-center gap-2 text-sm text-forest">
          <input type="checkbox" checked={q.roundTrip} onChange={(e) => set("roundTrip", e.target.checked)} />
          {t.quote.round}
        </label>

        <div className="mb-4 grid grid-cols-2 gap-4">
          <div><label className={label}>{t.quote.name}</label><input required className={input} value={q.name} onChange={(e) => set("name", e.target.value)} /></div>
          <div><label className={label}>{t.quote.phone}</label><input required type="tel" className={input} value={q.phone} onChange={(e) => set("phone", e.target.value)} /></div>
        </div>
        <div>
          <label className={label}>{t.quote.notes}</label>
          <textarea rows={3} className={input} value={q.notes} onChange={(e) => set("notes", e.target.value)} />
        </div>
      </div>

      <aside className="relative h-fit rounded-md bg-cream-deep p-8">
        <div key={hop} className={`absolute -top-12 right-8 ${hop ? "animate-hop" : ""}`}>
          <Frog />
        </div>
        <p className="eyebrow">{t.quote.est}</p>
        <p className="mt-2 font-display text-5xl text-forest">
          ${total ?? "—"} <span className="font-sans text-sm text-charcoal/50">USD</span>
        </p>
        <p className="mt-2 text-sm text-charcoal/60">
          {q.roundTrip ? t.quote.rt : t.quote.ow}{t.quote.note.replace("{n}", String(q.passengers))}
        </p>
        <button type="submit" className="btn btn-dark mt-6">{t.quote.send}</button>
        <p className="mt-3 text-center text-xs text-charcoal/50">{t.quote.hint}</p>
        {thanks && (
          <p className="mt-4 rounded bg-white px-3 py-2 text-center text-sm font-semibold text-forest">
            {t.quote.thanks}
          </p>
        )}
      </aside>
    </form>
  );
}
