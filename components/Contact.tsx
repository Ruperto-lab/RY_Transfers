"use client";

import { site } from "@/lib/site";
import { useI18n } from "@/components/I18nProvider";
import ContactForm from "./ContactForm";

const items = [
  { icon: "📍", title: "location" as const, value: site.address },
  { icon: "📞", title: "phone" as const, value: site.phone, href: site.phoneHref },
  { icon: "✉️", title: "email" as const, value: site.email, href: `mailto:${site.email}` },
];

export default function Contact() {
  const { d } = useI18n();
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-left">{d.contact.eyebrow}</p>
          <h2 className="mb-5 mt-3 font-display text-[clamp(1.9rem,3vw,2.4rem)] text-forest">
            {d.contact.title}
          </h2>
          <p className="mb-8 text-charcoal/70">
            {d.contact.text}
          </p>

          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[0.92rem] text-forest">{d.contact[item.title]}</h4>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-[0.9rem] text-charcoal/70 hover:text-blossom-deep"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[0.9rem] text-charcoal/70">
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-forest/25 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              IG
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-forest/25 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              FB
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-forest/25 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
            >
              WA
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
