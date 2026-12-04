export type ServiceCategory = "tour" | "privado";

export type Service = {
  slug: string;
  name: string;
  price: number;
  category: ServiceCategory;
  summary: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "volcan-poas-national-park-one-day-tour",
    name: "Volcán Poás National Park - One Day Tour",
    price: 120,
    category: "tour",
    summary: "Tour de un día al cráter activo del Volcán Poás.",
    description:
      "Un día completo hacia uno de los volcanes más visitados de Costa Rica. Salida desde tu hotel o el aeropuerto, transporte privado y tiempo cómodo para disfrutar del mirador del cráter y los senderos del parque nacional.",
  },
  {
    slug: "hacienda-alsacia-starbucks-coffee-farm",
    name: "Hacienda Alsacia Starbucks Coffee Farm",
    price: 120,
    category: "tour",
    summary: "Traslado a la finca cafetalera Hacienda Alsacia.",
    description:
      "Te llevamos hasta la finca de café de Starbucks en las faldas del Volcán Poás, ideal para conocer el proceso del café costarricense de principio a fin en un traslado privado y sin escalas.",
  },
  {
    slug: "san-jose-downtown",
    name: "San Jose Downtown",
    price: 20,
    category: "privado",
    summary: "Traslado privado al centro de San José.",
    description:
      "Servicio rápido y directo hacia el centro de San José, perfecto para reuniones, compras o conexiones dentro de la ciudad capital.",
  },
  {
    slug: "monteverde-puntarenas",
    name: "Monteverde, Puntarenas",
    price: 180,
    category: "privado",
    summary: "Traslado privado a los bosques nubosos de Monteverde.",
    description:
      "Traslado cómodo y seguro hasta Monteverde, la zona de bosque nuboso más reconocida de Costa Rica, ideal para turismo de naturaleza y aventura.",
  },
  {
    slug: "uvita-puntarenas",
    name: "Uvita, Puntarenas",
    price: 275,
    category: "privado",
    summary: "Traslado privado a Uvita, costa sur del Pacífico.",
    description:
      "Te llevamos hasta Uvita, hogar del Parque Nacional Marino Ballena, con un servicio directo y privado desde tu punto de origen.",
  },
  {
    slug: "puerto-viejo-limon",
    name: "Puerto Viejo, Limón",
    price: 300,
    category: "privado",
    summary: "Traslado privado al Caribe sur, Puerto Viejo de Limón.",
    description:
      "Traslado privado hacia el Caribe costarricense, con playas, cultura afrocaribeña y una vibra completamente distinta al resto del país.",
  },
  {
    slug: "jaco-beach-puntarenas",
    name: "Jaco Beach, Puntarenas",
    price: 100,
    category: "privado",
    summary: "Traslado privado a Jacó, la playa más cercana a San José.",
    description:
      "Una de las playas más populares del Pacífico central, a poco más de una hora de San José. Ideal para escapadas cortas de fin de semana.",
  },
  {
    slug: "manuel-antonio-national-park-quepos",
    name: "Manuel Antonio National Park, Quepos",
    price: 200,
    category: "privado",
    summary: "Traslado privado a Manuel Antonio y Quepos.",
    description:
      "Traslado directo a Manuel Antonio, uno de los parques nacionales más famosos del mundo por su biodiversidad y sus playas.",
  },
  {
    slug: "tamarindo-guanacaste",
    name: "Tamarindo, Guanacaste",
    price: 300,
    category: "privado",
    summary: "Traslado privado a Tamarindo, Guanacaste.",
    description:
      "Servicio privado hasta Tamarindo, en el Pacífico norte, zona conocida por el surf, la vida nocturna y sus atardeceres.",
  },
  {
    slug: "la-fortuna-san-carlos",
    name: "La Fortuna, San Carlos",
    price: 200,
    category: "privado",
    summary: "Traslado privado a La Fortuna y el Volcán Arenal.",
    description:
      "Traslado privado hasta La Fortuna de San Carlos, a los pies del Volcán Arenal, zona de aguas termales y turismo de aventura.",
  },
  {
    slug: "santa-teresa-puntarenas",
    name: "Santa Teresa, Puntarenas",
    price: 350,
    category: "privado",
    summary: "Traslado privado a Santa Teresa, Península de Nicoya.",
    description:
      "Uno de nuestros traslados más largos, hacia Santa Teresa en la Península de Nicoya, zona reconocida internacionalmente por el surf y el yoga.",
  },
  {
    slug: "tortuguero-national-park-limon",
    name: "Tortuguero National Park, Limón",
    price: 240,
    category: "tour",
    summary: "Traslado y coordinación hacia Tortuguero, Limón.",
    description:
      "Te acercamos hasta el punto de embarque hacia Tortuguero, famoso por el desove de tortugas y sus canales navegables en plena selva caribeña.",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

import { servicesEn } from "./services-en";

// Devuelve el servicio con summary/description en el idioma pedido.
export function localize(s: Service, locale: "en" | "es"): Service {
  return locale === "en" ? { ...s, ...servicesEn[s.slug] } : s;
}
