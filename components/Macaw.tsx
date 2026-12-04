// Lapa roja (Ara macao) en vuelo. `delay` desfasa el aleteo para que no se vean idénticas.
export default function Macaw({ delay = 0 }: { delay?: number }) {
  return (
    <svg viewBox="0 0 130 90" className="h-16 w-24" aria-hidden="true">
      {/* cola larga */}
      <polygon points="46,46 6,68 11,76 52,58" fill="#C8102E" />
      <polygon points="30,57 6,68 11,76 38,63" fill="#1F5FBF" />
      {/* cuerpo */}
      <ellipse cx="66" cy="49" rx="26" ry="15" transform="rotate(-12 66 49)" fill="#D62828" />
      {/* ala: roja, franja amarilla y puntas azules */}
      <g className="macaw-wing" style={{ animationDelay: `${delay}s` }}>
        <path d="M58 46 Q44 14 80 6 Q75 30 78 48 Z" fill="#D62828" />
        <path d="M64 44 Q56 24 80 15 Q77 32 78 46 Z" fill="#F2C230" />
        <path d="M72 30 Q82 16 94 14 Q86 30 80 44 Z" fill="#1F5FBF" />
      </g>
      {/* cabeza */}
      <circle cx="90" cy="37" r="13" fill="#D62828" />
      <ellipse cx="94" cy="39" rx="7" ry="6" fill="#F4EBD9" />
      <circle cx="93" cy="36" r="3.6" fill="#F2C230" />
      <circle cx="93.6" cy="36" r="2" fill="#2A2622" />
      {/* pico */}
      <path d="M100 28 Q120 30 115 47 Q110 40 102 40 Z" fill="#F4EBD9" />
      <path d="M102 40 Q111 42 110 49 Q104 47 100 43 Z" fill="#3A3A3A" />
    </svg>
  );
}
