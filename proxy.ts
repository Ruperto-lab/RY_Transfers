import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "es"];

// Redirige "/" (y rutas sin idioma) a /en o /es según el navegador. Inglés por defecto.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }
  const lang = (req.headers.get("accept-language") ?? "").toLowerCase();
  const url = req.nextUrl.clone();
  url.pathname = `/${lang.startsWith("es") ? "es" : "en"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
