# Ry Transfers Costa Rica — Next.js

Sitio del negocio de transporte privado **Ry Transfers Costa Rica**, migrado
de Wix a **Next.js 16 (App Router)** + **TypeScript** + **Tailwind CSS**.
Pensado para usarse tanto como sitio real del negocio como proyecto de
portafolio.

## 🚀 Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para producción:

```bash
npm run build
npm run start
```

Funciona directo en **Vercel** (recomendado, es el creador de Next.js),
Netlify, o cualquier hosting con Node.js.

## 🗂️ Estructura

```
app/
  layout.tsx            → layout raíz, fuentes, metadata global (SEO)
  page.tsx               → home (Hero, About, Services, Testimonials, Contact, Team)
  sitemap.ts / robots.ts → SEO técnico generado automáticamente
  servicios/
    page.tsx              → listado completo de servicios con filtro
    [slug]/page.tsx        → página individual por servicio (ruta dinámica)
                             con generateStaticParams + generateMetadata
                             → cada traslado tiene su propia URL, título
                               y descripción indexables por Google
components/               → un componente por sección/bloque de UI
lib/
  site.ts                  → datos de contacto, redes, equipo, testimonios
  services.ts               → catálogo de servicios (nombre, precio, slug, texto)
```

## ✏️ Cómo editar contenido

- **Textos de contacto, redes sociales, equipo:** `lib/site.ts`
- **Servicios y precios:** `lib/services.ts` (agregar un objeto nuevo crea
  automáticamente su página en `/servicios/<slug>`)
- **Colores y tipografías:** `tailwind.config.ts` (tokens `forest`,
  `blossom`, `cream`, `gold`, fuentes Fraunces/Work Sans)

## 📌 Pendiente antes de producción

- [ ] Conectar el formulario de contacto (`components/ContactForm.tsx`) a un
      servicio real de envío (Resend, Formspree, o una API propia).
- [ ] Reemplazar el número de WhatsApp / correo si cambian.
- [ ] Agregar Google Analytics o Vercel Analytics si lo deseas.
- [ ] Registrar el dominio en Google Search Console y enviar el
      `sitemap.xml` (se genera solo en `/sitemap.xml`).

## 💼 Notas para portafolio

Este proyecto demuestra: App Router de Next.js, rutas dinámicas con
`generateStaticParams`, metadata por página (SEO real, no solo visual),
componentes cliente vs. servidor, Tailwind con un design system propio, y
un formulario controlado en React.
