"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales } from "@/lib/i18n";
import { useI18n } from "./I18nProvider";

export default function LangSwitch() {
  const { locale } = useI18n();
  const rest = (usePathname() ?? "").split("/").slice(2).join("/");
  return (
    <div className="flex items-center gap-1 rounded-full border border-forest/20 p-0.5 text-xs font-semibold">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          hrefLang={l}
          aria-current={l === locale}
          className={`rounded-full px-2.5 py-1 uppercase ${l === locale ? "bg-forest text-cream" : "text-forest"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
