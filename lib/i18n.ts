export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

const es = {
  meta: { title: "Traslados privados", description: "Transporte privado en Costa Rica. Traslados al aeropuerto, rutas locales y tours con conductores bilingües. Un servicio seguro, confiable y accesible." },
  nav: { home: "Inicio", about: "Acerca de", services: "Servicios", routes: "Rutas", contact: "Contacto", quote: "Cotizar viaje", menu: "Abrir menú" },
  hero: {
    eyebrow: "Traslados privados · Costa Rica", pre: "Te llevamos a", post: ", sin sorpresas",
    words: ["el aeropuerto", "la playa", "el volcán", "La Fortuna", "Monteverde"],
    text: "Conductores bilingües, vehículos cómodos y puntualidad tica. Cotiza en un minuto.",
    cta: "Cotizar mi viaje", routes: "Ver rutas", macaw: "Lapa roja de",
  },
  about: {
    eyebrow: "Acerca de nosotros", title: "Una historia de familia, sobre ruedas",
    p: [
      "Ry Transfers Costa Rica es una empresa familiar nacida del esfuerzo, la unión y la visión compartida de Ruperto y Yessica. Más que un proyecto empresarial, Ry Transfers surge como una respuesta valiente ante la falta de oportunidades laborales en Costa Rica y como una apuesta firme por salir adelante con trabajo honesto, compromiso y dedicación.",
      "Nuestra base es el servicio de transporte, pero nuestro motor es el amor que dio origen a esta empresa. Ese vínculo nos impulsó a construir una compañía fundamentada en la confianza, el respeto y la atención personalizada, valores que hoy trasladamos a cada uno de nuestros clientes.",
      "La flor de cerezo nos representa profundamente. Simboliza el amor, la renovación, la perseverancia y la belleza de los nuevos comienzos. Así como la flor de cerezo florece incluso en condiciones difíciles, Ry Transfers Costa Rica nace con la convicción de crecer, adaptarse y brindar un servicio de calidad, dejando huella en cada recorrido.",
      "Nos especializamos en traslados seguros, puntuales y cómodos, ofreciendo una experiencia confiable tanto para clientes nacionales como internacionales. Cada viaje refleja nuestra historia, nuestros valores y el compromiso de una empresa familiar que cree en el trabajo bien hecho.",
      "En Ry Transfers Costa Rica, no solo transportamos personas: acompañamos historias, sueños y destinos.",
    ],
  },
  services: { eyebrow: "Servicios", title: "Nuestros servicios", text: "Desde traslados privados hasta tours de un día por los rincones más pedidos de Costa Rica.", filters: { all: "Todos", tour: "Tours", privado: "Transporte privado" }, tag: { tour: "Tour", privado: "Transporte privado" }, usd: "dólares US", book: "Reservar" },
  map: { eyebrow: "Mapa de rutas", title: "¿A dónde vamos hoy?", text: "Toca un destino y mira la ruta desde el aeropuerto.", from: "Desde", time: "Tiempo aproximado:", cta: "Cotizar este viaje", empty: "Elige un punto en el mapa. Nosotros ponemos la van, la música y el aire acondicionado. 🌴", aria: "Mapa ilustrativo de Costa Rica con destinos", airport: "Aeropuerto SJO", ferry: "con ferry" },
  contact: { eyebrow: "Contacto", title: "Conversemos sobre tu traslado", text: "Escríbenos o llámanos y coordinamos tu servicio con gusto.", location: "Ubicación", phone: "Teléfono", email: "Correo", first: "Nombre", last: "Apellido", mail: "Correo electrónico", msg: "Mensaje", send: "Enviar", thanks: "¡Gracias por escribirnos! Te responderemos muy pronto." },
  team: { eyebrow: "Nuestro equipo", title: "Conoce al equipo" },
  testi: { eyebrow: "Testimonios", title: "Lo que dicen nuestros clientes", aria: "Comentarios de clientes", prev: "Comentario anterior", next: "Comentario siguiente", go: "Ir al comentario" },
  footer: { sloth: "Nosotros sí llegamos a tiempo 🦥", rights: "Todos los derechos reservados." },
  quote: { eyebrow: "Cotizador", title: "Tu traslado, en un minuto", text: "Llena los datos, mira el estimado y envíalo directo a nuestro WhatsApp.", from: "Desde el aeropuerto", to: "Hacia el aeropuerto", dest: "Destino", pickup: "Punto de recogida", date: "Fecha", time: "Hora", pax: "Pasajeros", bags: "Maletas", round: "Ida y vuelta", name: "Nombre", phone: "WhatsApp / Teléfono", notes: "Notas (vuelo, hotel, silla de bebé…)", est: "Tu estimado", rt: "Ida y vuelta, ", ow: "Solo ida, ", note: "hasta {n} pasajero(s). Precio final confirmado por WhatsApp.", send: "Enviar cotización por WhatsApp", hint: "Se abrirá WhatsApp con tu solicitud lista.", thanks: "¡Pura vida! Tu solicitud va en camino 🐸", metaTitle: "Cotizar traslado", metaDesc: "Cotiza tu traslado privado en Costa Rica en un minuto y envía tu solicitud por WhatsApp." },
  svc: { listTitle: "Todos nuestros traslados y tours", listText: "Filtra por tipo de servicio y elige el destino de tu próximo viaje por Costa Rica.", metaTitle: "Servicios", metaDesc: "Traslados privados y tours de un día por Costa Rica: aeropuerto, playas, volcanes y parques nacionales con conductores bilingües.", suffix: "Traslado privado", priceMeta: "Precio", about: "Sobre este traslado", coord: "Coordinamos el punto de recogida contigo (hotel, aeropuerto o domicilio) y viajas en un vehículo privado, sin compartir ruta con otros pasajeros, con un conductor bilingüe.", back: "← Ver todos los servicios", price: "Precio por traslado", wa: "Reservar por WhatsApp", form: "Cotizar con el formulario", alsoEyebrow: "También te puede interesar", alsoTitle: "Otros traslados similares" },
};

type Dict = typeof es;

const en: Dict = {
  meta: { title: "Private transfers", description: "Private transportation in Costa Rica. Airport transfers, local rides and tours with bilingual drivers. Safe, reliable and affordable service." },
  nav: { home: "Home", about: "About", services: "Services", routes: "Routes", contact: "Contact", quote: "Get a quote", menu: "Open menu" },
  hero: {
    eyebrow: "Private transfers · Costa Rica", pre: "We take you to", post: ", no surprises",
    words: ["the airport", "the beach", "the volcano", "La Fortuna", "Monteverde"],
    text: "Bilingual drivers, comfortable vehicles and Tico punctuality. Get a quote in one minute.",
    cta: "Get my quote", routes: "See routes", macaw: "Scarlet macaw:",
  },
  about: {
    eyebrow: "About us", title: "A family story, on wheels",
    p: [
      "Ry Transfers Costa Rica is a family business born from the effort, unity and shared vision of Ruperto and Yessica. More than a business project, Ry Transfers is a brave answer to the lack of job opportunities in Costa Rica and a firm bet on moving forward through honest work, commitment and dedication.",
      "Transportation is our foundation, but love is what set this company in motion. That bond drove us to build a company grounded in trust, respect and personal attention, values we now bring to every one of our clients.",
      "The cherry blossom represents us deeply. It symbolizes love, renewal, perseverance and the beauty of new beginnings. Just as the cherry blossom blooms even in difficult conditions, Ry Transfers Costa Rica was born with the conviction to grow, adapt and offer quality service, leaving a mark on every ride.",
      "We specialize in safe, punctual and comfortable transfers, offering a reliable experience for both local and international travelers. Every trip reflects our story, our values and the commitment of a family business that believes in work well done.",
      "At Ry Transfers Costa Rica, we don't just transport people: we accompany stories, dreams and destinations.",
    ],
  },
  services: { eyebrow: "Services", title: "Our Services", text: "From private transfers to day tours of Costa Rica's most requested places.", filters: { all: "All Services", tour: "Tours", privado: "Private Transfers" }, tag: { tour: "Tour", privado: "Private Transfer" }, usd: "US dollars", book: "Book Now" },
  map: { eyebrow: "Route map", title: "Where to today?", text: "Tap a destination and see the route from the airport.", from: "From", time: "Approx. time:", cta: "Quote this trip", empty: "Pick a point on the map. We bring the van, the music and the A/C. 🌴", aria: "Illustrative map of Costa Rica with destinations", airport: "SJO Airport", ferry: "with ferry" },
  contact: { eyebrow: "Contact", title: "Let's talk about your transfer", text: "Write or call us and we'll happily arrange your service.", location: "Location", phone: "Phone", email: "Email", first: "First name", last: "Last name", mail: "Email address", msg: "Message", send: "Send", thanks: "Thanks for writing to us! We'll reply very soon." },
  team: { eyebrow: "Our team", title: "Meet the Team" },
  testi: { eyebrow: "Testimonials", title: "What our clients say", aria: "Client comments", prev: "Previous comment", next: "Next comment", go: "Go to comment" },
  footer: { sloth: "We do arrive on time 🦥", rights: "All rights reserved." },
  quote: { eyebrow: "Quote", title: "Your transfer, in one minute", text: "Fill in the details, see your estimate and send it straight to our WhatsApp.", from: "From the airport", to: "To the airport", dest: "Destination", pickup: "Pickup point", date: "Date", time: "Time", pax: "Passengers", bags: "Bags", round: "Round trip", name: "Name", phone: "WhatsApp / Phone", notes: "Notes (flight, hotel, baby seat…)", est: "Your estimate", rt: "Round trip, ", ow: "One way, ", note: "up to {n} passenger(s). Final price confirmed via WhatsApp.", send: "Send quote via WhatsApp", hint: "WhatsApp will open with your request ready.", thanks: "Pura vida! Your request is on its way 🐸", metaTitle: "Get a transfer quote", metaDesc: "Get a quote for your private transfer in Costa Rica in one minute and send your request via WhatsApp." },
  svc: { listTitle: "All our transfers and tours", listText: "Filter by service type and pick the destination of your next trip through Costa Rica.", metaTitle: "Services", metaDesc: "Private transfers and day tours across Costa Rica: airport, beaches, volcanoes and national parks with bilingual drivers.", suffix: "Private transfer", priceMeta: "Price", about: "About this transfer", coord: "We arrange the pickup point with you (hotel, airport or home) and you travel in a private vehicle, never sharing the ride with other passengers, with a bilingual driver.", back: "← See all services", price: "Price per transfer", wa: "Book via WhatsApp", form: "Quote with the form", alsoEyebrow: "You may also like", alsoTitle: "Similar transfers" },
};

export const dict: Record<Locale, Dict> = { en, es };
