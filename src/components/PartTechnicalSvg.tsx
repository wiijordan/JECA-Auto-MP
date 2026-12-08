import { PartCategoryId } from '../types';

interface PartTechnicalSvgProps {
  category: PartCategoryId;
}

export function PartTechnicalSvg({ category }: PartTechnicalSvgProps) {
  return (
    <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-zinc-900 via-[#111114] to-black flex items-center justify-center overflow-hidden border-b border-zinc-800/80">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(161,161,170,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(161,161,170,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 w-44 h-44 flex items-center justify-center">
        {category === 'filters' && (
          <svg viewBox="0 0 180 180" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="metalGrad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E4E4E7" />
                <stop offset="50%" stopColor="#71717A" />
                <stop offset="100%" stopColor="#27272A" />
              </linearGradient>
            </defs>
            <ellipse cx="90" cy="40" rx="44" ry="12" stroke="url(#metalGrad1)" strokeWidth="2.5" fill="#18181B" />
            <ellipse cx="90" cy="40" rx="18" ry="5" stroke="#DC2626" strokeWidth="2" />
            <path d="M46 40 V134 C46 142 66 148 90 148 C114 148 134 142 134 134 V40" stroke="url(#metalGrad1)" strokeWidth="2.5" fill="#141417" fillOpacity="0.85" />
            {[58, 68, 78, 88, 98, 108, 118, 128].map((x) => (
              <line key={x} x1={x} y1="54" x2={x} y2="132" stroke="#52525B" strokeWidth="1.5" />
            ))}
            <ellipse cx="90" cy="134" rx="44" ry="12" stroke="url(#metalGrad1)" strokeWidth="2" />
            <circle cx="90" cy="40" r="3" fill="#DC2626" />
          </svg>
        )}

        {category === 'ignition' && (
          <svg viewBox="0 0 180 180" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="metalGrad2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4F4F5" />
                <stop offset="55%" stopColor="#71717A" />
                <stop offset="100%" stopColor="#27272A" />
              </linearGradient>
            </defs>
            <rect x="82" y="22" width="16" height="16" rx="2" stroke="url(#metalGrad2)" strokeWidth="2" fill="#27272A" />
            <rect x="76" y="38" width="28" height="44" rx="4" stroke="#E4E4E7" strokeWidth="2" fill="#18181B" />
            {[48, 56, 64, 72].map((y) => (
              <line key={y} x1="76" y1={y} x2="104" y2={y} stroke="#52525B" strokeWidth="1.5" />
            ))}
            <polygon points="68,82 112,82 116,98 64,98" stroke="url(#metalGrad2)" strokeWidth="2.2" fill="#27272A" />
            <rect x="74" y="98" width="32" height="36" stroke="url(#metalGrad2)" strokeWidth="2" fill="#141417" />
            {[106, 113, 120, 127].map((y) => (
              <line key={y} x1="74" y1={y} x2="106" y2={y + 2} stroke="#71717A" strokeWidth="1.5" />
            ))}
            <path d="M84 134 V152 M96 134 V154 H86" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="90" cy="146" r="2.5" fill="#F4F4F5" />
          </svg>
        )}

        {category === 'chassis' && (
          <svg viewBox="0 0 180 180" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="metalGrad3" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E4E4E7" />
                <stop offset="100%" stopColor="#52525B" />
              </linearGradient>
            </defs>
            <path
              d="M36 52 L140 88 L46 132 L68 92 Z"
              stroke="url(#metalGrad3)"
              strokeWidth="3"
              strokeLinejoin="round"
              fill="#18181B"
            />
            <circle cx="42" cy="54" r="14" stroke="#E4E4E7" strokeWidth="2.5" fill="#09090B" />
            <circle cx="42" cy="54" r="6" stroke="#DC2626" strokeWidth="2" />
            <circle cx="48" cy="130" r="14" stroke="#E4E4E7" strokeWidth="2.5" fill="#09090B" />
            <circle cx="48" cy="130" r="6" stroke="#71717A" strokeWidth="2" />
            <circle cx="138" cy="88" r="12" stroke="#DC2626" strokeWidth="2.5" fill="#09090B" />
            <circle cx="138" cy="88" r="4" fill="#E4E4E7" />
            <path d="M74 74 L108 86 M76 110 L108 94" stroke="#52525B" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        )}

        {category === 'wipers' && (
          <svg viewBox="0 0 180 180" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="metalGrad4" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#52525B" />
                <stop offset="50%" stopColor="#F4F4F5" />
                <stop offset="100%" stopColor="#52525B" />
              </linearGradient>
            </defs>
            <path
              d="M26 116 Q90 66 154 78"
              stroke="url(#metalGrad4)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M28 122 Q90 74 152 84"
              stroke="#DC2626"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect x="80" y="70" width="22" height="14" rx="2" stroke="#E4E4E7" strokeWidth="2" fill="#18181B" />
            <path d="M91 84 L126 138" stroke="#A1A1AA" strokeWidth="3" strokeLinecap="round" />
            <circle cx="128" cy="140" r="7" stroke="#E4E4E7" strokeWidth="2" fill="#18181B" />
          </svg>
        )}

        {category === 'brakes' && (
          <svg viewBox="0 0 180 180" className="w-full h-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="metalGrad5" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F4F4F5" />
                <stop offset="50%" stopColor="#71717A" />
                <stop offset="100%" stopColor="#27272A" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" r="56" stroke="url(#metalGrad5)" strokeWidth="2.5" fill="#141417" />
            <circle cx="90" cy="90" r="26" stroke="#A1A1AA" strokeWidth="2" fill="#09090B" />
            <circle cx="90" cy="90" r="10" stroke="#52525B" strokeWidth="1.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = 90 + Math.cos(rad) * 34;
              const y1 = 90 + Math.sin(rad) * 34;
              const x2 = 90 + Math.cos(rad) * 48;
              const y2 = 90 + Math.sin(rad) * 48;
              return (
                <g key={deg}>
                  <circle cx={x1} cy={y1} r="2" fill="#71717A" />
                  <circle cx={x2} cy={y2} r="2" fill="#A1A1AA" />
                </g>
              );
            })}
            <path
              d="M120 42 C142 54 152 78 148 106 L124 102 C126 84 120 68 106 58 Z"
              fill="#DC2626"
              fillOpacity="0.9"
              stroke="#FCA5A5"
              strokeWidth="1.2"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
