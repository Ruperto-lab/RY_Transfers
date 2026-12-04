// Perezoso colgado de una rama. El balanceo viene de la animación `sway` (tailwind.config.ts).
export default function Sloth() {
  return (
    <svg viewBox="0 0 100 92" className="h-20 w-20 origin-top animate-sway" aria-hidden="true">
      {/* brazos hacia la rama */}
      <path d="M30 0 L38 36 M64 0 L57 36" stroke="#6B4F3A" strokeWidth="7" strokeLinecap="round" />
      {/* piernas */}
      <path d="M40 58 L35 80 M58 58 L63 80" stroke="#6B4F3A" strokeWidth="7" strokeLinecap="round" />
      {/* cuerpo */}
      <ellipse cx="49" cy="46" rx="21" ry="21" fill="#8A6A50" />
      {/* cabeza */}
      <ellipse cx="50" cy="62" rx="17" ry="14" fill="#B39475" />
      <ellipse cx="50" cy="62" rx="12" ry="9" fill="#E8DCC6" />
      <ellipse cx="44" cy="61" rx="4" ry="2.6" fill="#3B2A1E" transform="rotate(-20 44 61)" />
      <ellipse cx="56" cy="61" rx="4" ry="2.6" fill="#3B2A1E" transform="rotate(20 56 61)" />
      <circle cx="44.5" cy="61" r="1.1" fill="#fff" />
      <circle cx="55.5" cy="61" r="1.1" fill="#fff" />
      <circle cx="50" cy="65.5" r="2" fill="#3B2A1E" />
      <path d="M45 69 Q50 73 55 69" stroke="#3B2A1E" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
