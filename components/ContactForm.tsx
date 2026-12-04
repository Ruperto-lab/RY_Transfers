"use client";

import { useActionState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { sendEmail } from "@/lib/actions";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendEmail, { success: false });
  const { d } = useI18n();

  return (
    <form
      action={formAction}
      className="rounded-md bg-white p-10 shadow-[0_25px_55px_-30px_rgba(30,61,47,0.35)]"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="mb-4">
          <label className="mb-1.5 block text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-charcoal/50">{d.contact.first}</label>
          <input
            name="firstName"
            type="text"
            required
            className="w-full rounded border border-forest/20 bg-cream px-3.5 py-3 text-sm focus:outline-2 focus:outline-blossom-deep"
          />
        </div>
        <div className="mb-4">
          <label className="mb-1.5 block text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-charcoal/50">{d.contact.last}</label>
          <input
            name="lastName"
            type="text"
            required
            className="w-full rounded border border-forest/20 bg-cream px-3.5 py-3 text-sm focus:outline-2 focus:outline-blossom-deep"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-charcoal/50">{d.contact.mail}</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded border border-forest/20 bg-cream px-3.5 py-3 text-sm focus:outline-2 focus:outline-blossom-deep"
        />
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-charcoal/50">{d.contact.msg}</label>
        <textarea
          name="message"
          required
          rows={4}
          className="w-full rounded border border-forest/20 bg-cream px-3.5 py-3 text-sm focus:outline-2 focus:outline-blossom-deep"
        />
      </div>

      <button type="submit" className="btn btn-dark" disabled={isPending}>
        {isPending ? "Enviando..." : d.contact.send}
      </button>

      {state?.success && (
        <p className="mt-3.5 text-center text-[0.82rem] text-blossom-deep">
          {d.contact.thanks}
        </p>
      )}

      {state?.error && (
        <p className="mt-3.5 text-center text-[0.82rem] text-red-500">
          {state.error}
        </p>
      )}
    </form>
  );
}
