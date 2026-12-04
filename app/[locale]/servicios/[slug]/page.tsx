import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getServiceBySlug, localize, services } from "@/lib/services";
import { dict, isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import BranchDivider from "@/components/BranchDivider";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const base = getServiceBySlug(slug);
  if (!base || !isLocale(locale)) return {};
  const service = localize(base, locale);
  const d = dict[locale].svc;

  const title = `${service.name} — ${d.suffix}`;
  const description = `${service.summary} ${d.priceMeta}: $${service.price} USD. ${site.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/servicios/${service.slug}`,
      languages: { en: `/en/servicios/${service.slug}`, es: `/es/servicios/${service.slug}` },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}/servicios/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const base = getServiceBySlug(slug);
  if (!base || !isLocale(locale)) notFound();
  const service = localize(base, locale);
  const dd = dict[locale];
  const d = dd.svc;

  const tag = dd.services.tag[service.category];
  const related = services
    .filter((s) => s.slug !== service.slug && s.category === service.category)
    .slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-br from-forest-deep to-forest py-20 text-cream">
        <div className="mx-auto max-w-[900px] px-6 text-center">
          <p className="eyebrow text-blossom">{tag}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4vw,2.8rem)]">
            {service.name}
          </h1>
          <p className="mx-auto mt-5 max-w-[560px] text-cream/80">
            {service.summary}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-14 px-6 md:grid-cols-[1.3fr_0.7fr]">
          <div>
            <BranchDivider />
            <h2 className="mb-4 font-display text-2xl text-forest">
              {d.about}
            </h2>
            <p className="mb-4 text-[0.98rem] text-charcoal/75">
              {service.description}
            </p>
            <p className="text-[0.98rem] text-charcoal/75">
              {d.coord}
            </p>

            <Link
              href={`/${locale}/servicios`}
              className="mt-8 inline-block text-sm font-semibold text-blossom-deep hover:underline"
            >
              {d.back}
            </Link>
          </div>

          <div className="h-fit rounded-md bg-cream-deep p-8">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-blossom-deep">
              {d.price}
            </p>
            <p className="mt-2 font-display text-4xl text-forest">
              ${service.price}
              <span className="ml-1 font-sans text-sm font-medium text-charcoal/50">
                USD
              </span>
            </p>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark mt-6 block text-center"
            >
              {d.wa}
            </a>
            <a
              href={`/${locale}/cotizar?destino=${service.slug}`}
              className="mt-3 block rounded border border-forest/20 py-3.5 text-center text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              {d.form}
            </a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream-deep py-20">
          <div className="mx-auto max-w-[1180px] px-6">
            <div className="section-head">
              <p className="eyebrow">{d.alsoEyebrow}</p>
              <h2>{d.alsoTitle}</h2>
            </div>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${locale}/servicios/${r.slug}`}
                  className="rounded-md bg-white p-6 shadow-[0_18px_40px_-28px_rgba(30,61,47,0.35)] transition-transform hover:-translate-y-1"
                >
                  <h3 className="text-[1.05rem] text-forest">{r.name}</h3>
                  <p className="mt-2 font-display text-xl text-forest">
                    ${r.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
