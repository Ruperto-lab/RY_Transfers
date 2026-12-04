import Image from "next/image";
import { site } from "@/lib/site";

// Muestra solo la lapa del logo (el texto completo sería ilegible a 46px).
// El logo completo está en /logo.webp para usarlo en tamaño grande.
const CROP = 110; // zona recortada del logo original (500px)
const CENTER = { x: 147, y: 150 }; // centro de la lapa en el logo

export default function LogoMark({ size = 46 }: { size?: number }) {
  const scale = size / CROP;
  const full = 500 * scale;

  return (
    <span
      className="relative inline-block overflow-hidden rounded-full bg-white ring-1 ring-forest/10"
      style={{ width: size, height: size }}
    >
      <Image
        src={site.logo}
        alt="Ry Transfers Costa Rica"
        width={Math.round(full)}
        height={Math.round(full)}
        className="absolute max-w-none"
        style={{
          width: full,
          height: full,
          left: size / 2 - CENTER.x * scale,
          top: size / 2 - CENTER.y * scale,
        }}
      />
    </span>
  );
}
