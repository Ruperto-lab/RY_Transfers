import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesGrid from "@/components/ServicesGrid";
import { dict, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = dict[locale].svc;
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: { canonical: `/${locale}/servicios`, languages: { en: "/en/servicios", es: "/es/servicios" } },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = dict[locale];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="section-head">
          <p className="eyebrow">{d.services.eyebrow}</p>
          <h2>{d.svc.listTitle}</h2>
          <p>{d.svc.listText}</p>
        </div>
        <ServicesGrid />
      </div>
    </section>
  );
}
