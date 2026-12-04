// Rana de ojos rojos (Agalychnis callidryas).
export default function Frog() {
  return (
    <svg viewBox="0 0 100 70" className="h-14 w-20" aria-hidden="true">
      {/* patas traseras */}
      <ellipse cx="22" cy="58" rx="16" ry="8" fill="#4E9A3E" />
      <ellipse cx="78" cy="58" rx="16" ry="8" fill="#4E9A3E" />
      {/* cuerpo y vientre */}
      <ellipse cx="50" cy="42" rx="32" ry="22" fill="#5FAE4B" />
      <ellipse cx="50" cy="50" rx="20" ry="13" fill="#CFE8A8" />
      {/* franjas azules del costado */}
      <path d="M20 44 L26 52 M80 44 L74 52" stroke="#3E7FD1" strokeWidth="4" strokeLinecap="round" />
      {/* ojos rojos */}
      <circle cx="35" cy="22" r="11" fill="#5FAE4B" />
      <circle cx="65" cy="22" r="11" fill="#5FAE4B" />
      <circle cx="35" cy="21" r="8" fill="#E02424" />
      <circle cx="65" cy="21" r="8" fill="#E02424" />
      <ellipse cx="35" cy="21" rx="2" ry="6" fill="#1A1A1A" />
      <ellipse cx="65" cy="21" rx="2" ry="6" fill="#1A1A1A" />
      {/* sonrisa */}
      <path d="M40 40 Q50 46 60 40" stroke="#2F6B2A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* patas delanteras (naranjas) */}
      <ellipse cx="34" cy="64" rx="9" ry="4" fill="#F28C28" />
      <ellipse cx="66" cy="64" rx="9" ry="4" fill="#F28C28" />
    </svg>
  );
}
