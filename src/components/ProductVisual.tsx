import { VisualKind } from '../types/campuscart';

interface ProductVisualProps {
  kind: VisualKind;
  name: string;
  outOfStock?: boolean;
}

function renderArtwork(kind: VisualKind) {
  switch (kind) {
    case 'noodles':
      return (
        <svg
          viewBox="0 0 160 120"
          className="h-24 w-32"
          aria-hidden="true"
        >
          <path
            d="M46 44 L114 44 L104 98 C103 102 99 104 95 104 L65 104 C61 104 57 102 56 98 Z"
            fill="#FFFFFF"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <rect
            x="42"
            y="38"
            width="76"
            height="8"
            rx="4"
            fill="#0F5132"
          />
          <path
            d="M52 62 H108 M54 74 H106"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M66 28 C66 22 72 22 72 16 M80 30 C80 23 86 23 86 16 M94 28 C94 22 100 22 100 16"
            fill="none"
            stroke="#5C635E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="96"
            y1="38"
            x2="122"
            y2="16"
            stroke="#854D0E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="103"
            y1="38"
            x2="128"
            y2="22"
            stroke="#854D0E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'makhana':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M38 62 H122 C120 88 104 102 80 102 C56 102 40 88 38 62 Z"
            fill="#FFFFFF"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <circle cx="62" cy="54" r="10" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <circle cx="80" cy="48" r="11" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.8" />
          <circle cx="98" cy="55" r="9.5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
          <circle cx="72" cy="59" r="8" fill="#FCD34D" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="89" cy="59" r="8" fill="#FDE68A" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="80" cy="48" r="2" fill="#B45309" />
          <circle cx="62" cy="54" r="1.8" fill="#B45309" />
          <circle cx="98" cy="55" r="1.8" fill="#B45309" />
        </svg>
      );
    case 'chips':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M52 24 L108 24 L112 96 L48 96 Z"
            fill="#FEF3C7"
            stroke="#1F2922"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="49" y="20" width="62" height="7" rx="2" fill="#1F2922" />
          <rect x="46" y="94" width="68" height="7" rx="2" fill="#1F2922" />
          <ellipse cx="80" cy="60" rx="18" ry="13" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
          <path
            d="M68 60 Q80 51 92 60"
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'chocolate':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect
            x="48"
            y="22"
            width="64"
            height="76"
            rx="5"
            fill="#3F2418"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <line x1="69" y1="22" x2="69" y2="62" stroke="#6B422E" strokeWidth="1.8" />
          <line x1="91" y1="22" x2="91" y2="62" stroke="#6B422E" strokeWidth="1.8" />
          <line x1="48" y1="42" x2="112" y2="42" stroke="#6B422E" strokeWidth="1.8" />
          <path
            d="M46 58 L114 52 L114 98 C114 100 112 102 110 102 L50 102 C48 102 46 100 46 98 Z"
            fill="#0F5132"
            stroke="#1F2922"
            strokeWidth="2"
          />
          <line x1="58" y1="78" x2="102" y2="78" stroke="#E5E7EB" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'sandwich':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M34 86 L80 30 L126 86 Z"
            fill="#FDE68A"
            stroke="#1F2922"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M42 86 L80 42 L118 86"
            fill="#FFFFFF"
            stroke="#92400E"
            strokeWidth="1.8"
          />
          <line x1="58" y1="70" x2="102" y2="70" stroke="#0F5132" strokeWidth="4" strokeLinecap="round" />
          <line x1="52" y1="77" x2="108" y2="77" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="67" y1="54" x2="93" y2="54" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'chai':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M52 44 L108 44 L98 98 C97 102 93 104 88 104 L72 104 C67 104 63 102 62 98 Z"
            fill="#C26A3D"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <ellipse cx="80" cy="44" rx="28" ry="6" fill="#E7C8A0" stroke="#1F2922" strokeWidth="2" />
          <path
            d="M68 30 C68 24 73 24 73 18 M81 28 C81 21 86 21 86 15 M93 30 C93 24 98 24 98 18"
            fill="none"
            stroke="#5C635E"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M56 36 L104 36 L98 102 L62 102 Z"
            fill="#8C5A3C"
            stroke="#1F2922"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M58 46 L102 46 L100 62 L60 62 Z" fill="#E8D8C8" />
          <rect x="52" y="31" width="56" height="7" rx="3" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2" />
          <line x1="88" y1="14" x2="82" y2="56" stroke="#1F2922" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="66" y="68" width="10" height="10" rx="2" fill="#D4B89B" />
          <rect x="82" y="74" width="9" height="9" rx="2" fill="#D4B89B" />
        </svg>
      );
    case 'bun':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M36 68 C36 42 56 34 80 34 C104 34 124 42 124 68 Z"
            fill="#D99B52"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <rect x="34" y="68" width="92" height="9" rx="4" fill="#FEF08A" stroke="#1F2922" strokeWidth="1.8" />
          <path
            d="M38 77 H122 V87 C122 93 116 96 108 96 H52 C44 96 38 93 38 87 Z"
            fill="#C7853C"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
        </svg>
      );
    case 'notebook':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect
            x="48"
            y="20"
            width="68"
            height="82"
            rx="5"
            fill="#E7D8C3"
            stroke="#1F2922"
            strokeWidth="2.2"
          />
          <rect x="62" y="36" width="40" height="18" rx="2" fill="#FFFFFF" stroke="#1F2922" strokeWidth="1.6" />
          <line x1="68" y1="45" x2="96" y2="45" stroke="#5C635E" strokeWidth="2" strokeLinecap="round" />
          {[28, 40, 52, 64, 76, 88].map((y) => (
            <rect key={y} x="41" y={y} width="12" height="4" rx="2" fill="#1F2922" />
          ))}
        </svg>
      );
    case 'pens':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <g transform="rotate(-18 80 60)">
            <rect x="52" y="22" width="10" height="68" rx="4" fill="#1E3A8A" stroke="#1F2922" strokeWidth="1.8" />
            <polygon points="52,90 62,90 57,102" fill="#1F2922" />
            <rect x="75" y="18" width="10" height="72" rx="4" fill="#0F5132" stroke="#1F2922" strokeWidth="1.8" />
            <polygon points="75,90 85,90 80,102" fill="#1F2922" />
            <rect x="98" y="24" width="10" height="66" rx="4" fill="#1F2922" stroke="#1F2922" strokeWidth="1.8" />
            <polygon points="98,90 108,90 103,102" fill="#1F2922" />
          </g>
        </svg>
      );
    case 'highlighter':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect x="44" y="34" width="72" height="18" rx="5" fill="#A7C4B5" stroke="#1F2922" strokeWidth="2" />
          <rect x="44" y="34" width="22" height="18" rx="4" fill="#0F5132" stroke="#1F2922" strokeWidth="2" />
          <rect x="44" y="64" width="72" height="18" rx="5" fill="#E6B8B8" stroke="#1F2922" strokeWidth="2" />
          <rect x="44" y="64" width="22" height="18" rx="4" fill="#9D4B55" stroke="#1F2922" strokeWidth="2" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect x="46" y="24" width="60" height="76" rx="3" fill="#E6E6E0" stroke="#1F2922" strokeWidth="2" />
          <rect x="54" y="18" width="60" height="76" rx="3" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2.2" />
          <line x1="64" y1="34" x2="104" y2="34" stroke="#CBD5D0" strokeWidth="2" />
          <line x1="64" y1="46" x2="104" y2="46" stroke="#CBD5D0" strokeWidth="2" />
          <line x1="64" y1="58" x2="94" y2="58" stroke="#CBD5D0" strokeWidth="2" />
          <rect x="108" y="30" width="14" height="8" rx="1.5" fill="#0F5132" />
          <rect x="108" y="42" width="14" height="8" rx="1.5" fill="#D97706" />
          <rect x="108" y="54" width="14" height="8" rx="1.5" fill="#64748B" />
        </svg>
      );
    case 'facewash':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path
            d="M58 22 H102 L96 86 H64 Z"
            fill="#6E8B74"
            stroke="#1F2922"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="68" y="86" width="24" height="14" rx="3" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2" />
          <path d="M80 42 C74 49 74 58 80 63 C86 58 86 49 80 42 Z" fill="#F0F5F1" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect x="42" y="48" width="64" height="22" rx="4" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2.2" />
          <rect x="106" y="53" width="10" height="12" rx="2" fill="#0F5132" stroke="#1F2922" strokeWidth="1.8" />
          <rect x="52" y="54" width="38" height="10" rx="2" fill="#D1E7DD" />
          <line x1="42" y1="86" x2="118" y2="86" stroke="#1F2922" strokeWidth="4" strokeLinecap="round" />
          <rect x="96" y="76" width="18" height="8" rx="2" fill="#FFFFFF" stroke="#1F2922" strokeWidth="1.8" />
        </svg>
      );
    case 'tissues':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <path d="M68 48 C66 28 78 24 84 36 C90 24 102 30 96 48 Z" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2" />
          <rect x="40" y="48" width="80" height="44" rx="8" fill="#E8ECE9" stroke="#1F2922" strokeWidth="2.2" />
          <ellipse cx="80" cy="60" rx="18" ry="4" fill="#FFFFFF" stroke="#1F2922" strokeWidth="1.8" />
        </svg>
      );
    case 'detergent':
      return (
        <svg viewBox="0 0 160 120" className="h-24 w-32" aria-hidden="true">
          <rect x="44" y="28" width="52" height="66" rx="6" fill="#E0ECE6" stroke="#1F2922" strokeWidth="2" />
          <rect x="62" y="34" width="54" height="66" rx="6" fill="#FFFFFF" stroke="#1F2922" strokeWidth="2.2" />
          <circle cx="89" cy="63" r="14" fill="#D1E7DD" stroke="#0F5132" strokeWidth="2" />
          <circle cx="83" cy="57" r="4" fill="#FFFFFF" />
          <circle cx="95" cy="70" r="3" fill="#0F5132" />
        </svg>
      );
  }
}

export function ProductVisual({ kind, name, outOfStock }: ProductVisualProps) {
  return (
    <div
      className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F1F1EC] ${
        outOfStock ? 'opacity-60 grayscale' : ''
      }`}
      role="img"
      aria-label={name}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(20, 23, 20, 0.08) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5">
        {renderArtwork(kind)}
      </div>
    </div>
  );
}
