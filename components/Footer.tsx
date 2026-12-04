"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";
import Sloth from "@/components/Sloth";
import LogoMark from "@/components/LogoMark";
import { site } from "@/lib/site";

export default function Footer() {
  const { d, href } = useI18n();
  return (
    <footer className="bg-forest-deep py-12 text-cream/65">
      <div aria-hidden="true" className="relative -mt-12 mb-8 h-28 overflow-hidden">
        <div className="absolute left-0 right-0 top-0 h-1.5 bg-[#6B4F3A]/80" />
        <div className="flex animate-crawl items-start gap-2">
          <Sloth />
          <span className="mt-6 whitespace-nowrap rounded-full bg-cream/10 px-3 py-1 text-xs text-cream/80">
            {d.footer.sloth}
          </span>
        </div>
      </div>
      <div className="mx-auto max-w-[1180px] px-6">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-cream/10 pb-8">
          <div className="flex items-center gap-3">
            <LogoMark size={38} />
            <span className="font-display text-base text-cream">
              {site.name}
            </span>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link href={href("/")} className="text-[0.85rem] hover:text-cream">
              {d.nav.home}
            </Link>
            <Link href={href("/#about")} className="text-[0.85rem] hover:text-cream">
              {d.nav.about}
            </Link>
            <Link href={href("/servicios")} className="text-[0.85rem] hover:text-cream">
              {d.nav.services}
            </Link>
            <Link href={href("/#contact")} className="text-[0.85rem] hover:text-cream">
              {d.nav.contact}
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2.5 pt-5 text-[0.78rem]">
          <span>
            © {new Date().getFullYear()} {site.name}. {d.footer.rights}
          </span>
          <span>Alajuela, Costa Rica</span>
        </div>
      </div>
    </footer>
  );
}
