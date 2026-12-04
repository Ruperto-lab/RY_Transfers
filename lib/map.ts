// Mapa ilustrativo (no a escala exacta). Tiempos aproximados desde el aeropuerto: ajústalos a tu experiencia real.
export const project = (lon: number, lat: number) => ({
  x: (lon + 86) * 190 + 10,
  y: (11.3 - lat) * 190 + 10,
});

export const outline: [number, number][] = [
  [-85.71, 11.07], [-85.55, 11.15], [-85.2, 11.12], [-84.9, 11.0], [-84.7, 10.95],
  [-84.2, 10.78], [-83.9, 10.74], [-83.7, 10.8], [-83.65, 10.93], [-83.5, 10.6],
  [-83.03, 9.99], [-82.75, 9.65], [-82.56, 9.57], [-82.95, 9.47], [-83.15, 9.0],
  [-82.95, 8.55], [-82.87, 8.45], [-83.15, 8.63], [-83.45, 8.42], [-83.68, 8.6],
  [-83.75, 9.15], [-84.16, 9.43], [-84.63, 9.61], [-84.83, 9.97], [-85.0, 10.05],
  [-85.18, 9.85], [-85.1, 9.58], [-85.35, 9.82], [-85.65, 9.92], [-85.84, 10.3],
  [-85.8, 10.65], [-85.68, 10.9],
];

export const origin = { name: "Aeropuerto SJO", lon: -84.21, lat: 10.0 };

export const pins: Record<string, { lon: number; lat: number; time: string }> = {
  "volcan-poas-national-park-one-day-tour": { lon: -84.23, lat: 10.2, time: "~1 h 15 min" },
  "hacienda-alsacia-starbucks-coffee-farm": { lon: -84.12, lat: 10.16, time: "~1 h 15 min" },
  "san-jose-downtown": { lon: -84.09, lat: 9.93, time: "~30 min" },
  "monteverde-puntarenas": { lon: -84.82, lat: 10.3, time: "~3 h 15 min" },
  "uvita-puntarenas": { lon: -83.74, lat: 9.16, time: "~3 h 30 min" },
  "puerto-viejo-limon": { lon: -82.75, lat: 9.66, time: "~4 h" },
  "jaco-beach-puntarenas": { lon: -84.63, lat: 9.61, time: "~1 h 45 min" },
  "manuel-antonio-national-park-quepos": { lon: -84.14, lat: 9.39, time: "~2 h 30 min" },
  "tamarindo-guanacaste": { lon: -85.84, lat: 10.3, time: "~5 h" },
  "la-fortuna-san-carlos": { lon: -84.64, lat: 10.47, time: "~2 h 45 min" },
  "santa-teresa-puntarenas": { lon: -85.17, lat: 9.65, time: "~5 h (con ferry)" },
  "tortuguero-national-park-limon": { lon: -83.5, lat: 10.54, time: "~3 h 30 min" },
};
