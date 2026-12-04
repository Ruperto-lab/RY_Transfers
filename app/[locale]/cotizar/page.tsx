import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";
import { dict, isLocale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ destino?: string }>;
};

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const q = dict[locale].quote;
  return {
    title: q.metaTitle,
    description: q.metaDesc,
    alternates: { canonical: `/${locale}/cotizar`, languages: { en: "/en/cotizar", es: "/es/cotizar" } },
  };
}

export default async function QuotePage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { destino } = await searchParams;
  const q = dict[locale].quote;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[1100px] px-6">
        <div className="section-head">
          <p className="eyebrow">{q.eyebrow}</p>
          <h2>{q.title}</h2>
          <p>{q.text}</p>
        </div>
        <QuoteForm defaultSlug={destino} />
      </div>
    </section>
  );
}
