"use client";

import { useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import Link from "next/link";
import LangSwitch from "./LangSwitch";
import LogoMark from "@/components/LogoMark";
import { site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { d, href } = useI18n();
  const links = [
    { href: "/", label: d.nav.home },
    { href: "/#about", label: d.nav.about },
    { href: "/servicios", label: d.nav.services },
    { href: "/#rutas", label: d.nav.routes },
    { href: "/#contact", label: d.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-3.5">
        <Link href={href("/")} className="flex items-center gap-3">
          <LogoMark size={46} />
          <span className="font-display text-[1.05rem] leading-tight text-forest">
            Ry Transfers
            <small className="block text-[0.62rem] font-sans font-semibold uppercase tracking-[0.15em] text-blossom-deep">
              Costa Rica
            </small>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={href(link.href)}
              className="text-sm font-medium text-forest transition-colors hover:text-blossom-deep"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={href("/cotizar")}
            className="rounded bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            {d.nav.quote}
          </a>
        </nav>

        <LangSwitch />
        <button
          aria-label={d.nav.menu}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-[5px] p-1.5 md:hidden"
        >
          <span className="h-[2px] w-6 bg-forest" />
          <span className="h-[2px] w-6 bg-forest" />
          <span className="h-[2px] w-6 bg-forest" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-5 border-b border-forest/10 bg-cream px-6 py-6 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={href(link.href)}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-forest"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={href("/cotizar")}
            className="rounded bg-forest px-5 py-2.5 text-center text-sm font-semibold text-cream"
          >
            {d.nav.quote}
          </a>
        </nav>
      )}
    </header>
  );
}
