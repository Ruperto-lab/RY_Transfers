import { getServiceBySlug } from "./services";
import type { Locale } from "./i18n";

export type QuoteData = {
  direction: "desde" | "hacia";
  slug: string;
  date: string;
  time: string;
  passengers: number;
  bags: number;
  roundTrip: boolean;
  name: string;
  phone: string;
  notes: string;
};

// Número de WhatsApp del negocio (solo dígitos, con código de país).
// Cuando automatices, este es el punto único a reemplazar (API de WhatsApp Business, Make, n8n, etc.).
export const WHATSAPP_NUMBER = "50661448195";

export function estimate(q: Pick<QuoteData, "slug" | "roundTrip">) {
  const s = getServiceBySlug(q.slug);
  if (!s) return null;
  return q.roundTrip ? s.price * 2 : s.price;
}

export function buildWhatsAppUrl(q: QuoteData, locale: Locale = "en") {
  const en = locale === "en";
  const s = getServiceBySlug(q.slug);
  const total = estimate(q);
  const route =
    q.direction === "desde"
      ? `Aeropuerto SJO → ${s?.name}`
      : `${s?.name} → Aeropuerto SJO`;
  const lines = [
    en ? "Hello Ry Transfers! I'd like a quote for a transfer:" : "¡Hola Ry Transfers! Quiero cotizar un traslado:",
    `${en ? "Route" : "Ruta"}: ${route}`,
    `${en ? "Date and time" : "Fecha y hora"}: ${q.date} ${q.time}`,
    en ? `Passengers: ${q.passengers} | Bags: ${q.bags}` : `Pasajeros: ${q.passengers} | Maletas: ${q.bags}`,
    en ? `Type: ${q.roundTrip ? "Round trip" : "One way"}` : `Tipo: ${q.roundTrip ? "Ida y vuelta" : "Solo ida"}`,
    total !== null ? `${en ? "Estimate" : "Estimado"}: $${total} USD` : "",
    `${en ? "Name" : "Nombre"}: ${q.name}`,
    `${en ? "Phone" : "Teléfono"}: ${q.phone}`,
    q.notes ? `${en ? "Notes" : "Notas"}: ${q.notes}` : "",
  ].filter(Boolean);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
