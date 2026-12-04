import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Work_Sans } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/components/I18nProvider";
import { dict, isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["300", "500", "600"], style: ["normal", "italic"] });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", weight: ["300", "400", "500", "600", "700"] });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = dict[locale];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${d.meta.title}`, template: `%s | ${site.name}` },
    description: d.meta.description,
    alternates: { canonical: `/${locale}`, languages: { en: "/en", es: "/es", "x-default": "/en" } },
    openGraph: { title: `${site.name} | ${d.meta.title}`, description: d.meta.description, url: `/${locale}`, siteName: site.name, locale: locale === "es" ? "es_CR" : "en_US", type: "website" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${fraunces.variable} ${workSans.variable}`}>
      <body className="font-sans">
        <I18nProvider locale={locale}>
          <Header />
          <main>{children}</main>
          <Footer />
        </I18nProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
