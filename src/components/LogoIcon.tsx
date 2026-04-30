export default function LogoIcon({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bulb Rays */}
      <line x1="35" y1="15" x2="35" y2="7" />
      <line x1="21" y1="21" x2="15" y2="15" />
      <line x1="49" y1="21" x2="55" y2="15" />
      <line x1="15" y1="35" x2="7" y2="35" />
      <line x1="55" y1="35" x2="63" y2="35" />

      {/* Lightbulb Glass */}
      <path d="M 23 35 C 23 28 28 23 35 23 C 42 23 47 28 47 35 C 47 43 42 47 42 53 L 28 53 C 28 47 23 43 23 35 Z" />

      {/* Filament */}
      <path d="M 31 53 L 31 40 C 31 36 39 36 39 40 L 39 53" />
      <path d="M 33 40 C 33 38 37 38 37 40" />

      {/* Bulb Base */}
      <line x1="30" y1="57" x2="40" y2="57" />
      <line x1="32" y1="61" x2="38" y2="61" />
      <line x1="33" y1="65" x2="37" y2="65" />

      {/* Curly Wire connecting bulb to pencil */}
      <path d="M 35 65 C 35 75 25 75 28 80 C 31 85 40 85 40 78 C 40 70 30 75 38 85 C 42 90 48 82 52 76" />

      {/* Pencil Tip */}
      <path d="M 52 76 L 57 63 L 67 73 Z" />
      <path d="M 52 76 L 54 71 L 57 75 Z" fill="currentColor" />

      {/* Pencil Body */}
      <path d="M 57 63 L 80 40 L 90 50 L 67 73" />
      <line x1="62" y1="68" x2="85" y2="45" />

      {/* Eraser */}
      <path d="M 80 40 L 84 36 A 8 8 0 0 1 94 46 L 90 50" />
      <line x1="82" y1="38" x2="92" y2="48" />
    </svg>
  );
}
