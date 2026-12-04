"use client";

import { createContext, useContext } from "react";
import { dict, type Locale } from "@/lib/i18n";

const Ctx = createContext<Locale>("en");

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}

// d = textos del idioma actual; href("/servicios") => "/en/servicios"
export function useI18n() {
  const locale = useContext(Ctx);
  return { locale, d: dict[locale], href: (p: string) => `/${locale}${p === "/" ? "" : p}` };
}
