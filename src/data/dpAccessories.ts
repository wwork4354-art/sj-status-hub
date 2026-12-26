import { AccessoryCategory, AccessoryTemplate, DPFilterState } from '../types/app';

export interface DPFilterPreset {
  id: string;
  label: string;
  values: Omit<DPFilterState, 'presetId'>;
}

export const DP_FILTER_PRESETS: DPFilterPreset[] = [
  { id: 'normal', label: 'Normal', values: { brightness: 100, contrast: 100, saturation: 100, sepia: 0, neonTint: 0 } },
  { id: 'neon', label: 'Neon Glow', values: { brightness: 108, contrast: 122, saturation: 148, sepia: 0, neonTint: 38 } },
  { id: 'vintage', label: 'Vintage', values: { brightness: 104, contrast: 96, saturation: 82, sepia: 55, neonTint: 0 } },
  { id: 'moody', label: 'Dark Moody', values: { brightness: 92, contrast: 132, saturation: 72, sepia: 0, neonTint: 12 } },
  { id: 'golden', label: 'Golden Hour', values: { brightness: 108, contrast: 112, saturation: 130, sepia: 28, neonTint: 0 } },
  { id: 'bw', label: 'Noir B&W', values: { brightness: 102, contrast: 128, saturation: 0, sepia: 0, neonTint: 0 } },
];

export const ACCESSORY_CATEGORIES: { id: AccessoryCategory; label: string }[] = [
  { id: 'sunglasses', label: 'Glasses' },
  { id: 'crowns', label: 'Crowns' },
  { id: 'turbans', label: 'Pagri' },
  { id: 'hair', label: 'Hair' },
  { id: 'beards', label: 'Beards' },
  { id: 'stickers', label: 'Stickers' },
];

export const ACCESSORY_TEMPLATES: AccessoryTemplate[] = [
  // VIP SUNGLASSES
  {
    id: 'glass-aviator',
    name: 'Gold Aviator',
    category: 'sunglasses',
    defaultScale: 0.9,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 100">
      <defs>
        <linearGradient id="lens1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="45%" stop-color="#090D16"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
      </defs>
      <path d="M18 32 Q62 18 114 34 L108 66 Q98 88 64 86 Q28 84 20 56 Z" fill="url(#lens1)" stroke="#FFD166" stroke-width="6"/>
      <path d="M146 34 Q198 18 242 32 L240 56 Q232 84 196 86 Q162 88 152 66 Z" fill="url(#lens1)" stroke="#FFD166" stroke-width="6"/>
      <path d="M112 36 Q130 26 148 36" fill="none" stroke="#FFD166" stroke-width="6" stroke-linecap="round"/>
      <line x1="106" y1="26" x2="154" y2="26" stroke="#FFB703" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 42 L68 38 L46 68" stroke="rgba(255,255,255,0.22)" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M164 42 L196 38 L174 68" stroke="rgba(255,255,255,0.22)" stroke-width="5" stroke-linecap="round" fill="none"/>
    </svg>`,
  },
  {
    id: 'glass-cyber',
    name: 'Cyber Visor',
    category: 'sunglasses',
    defaultScale: 0.95,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90">
      <defs>
        <linearGradient id="visor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#00E5FF"/>
          <stop offset="50%" stop-color="#0EA5E9"/>
          <stop offset="100%" stop-color="#A855F7"/>
        </linearGradient>
      </defs>
      <path d="M12 24 L248 24 L236 68 Q170 76 144 52 Q130 40 116 52 Q90 76 24 68 Z" fill="url(#visor)" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 34 L106 34 L82 54 L28 48 Z" fill="rgba(255,255,255,0.32)"/>
      <path d="M154 34 L228 34 L216 46 L168 48 Z" fill="rgba(255,255,255,0.26)"/>
    </svg>`,
  },
  {
    id: 'glass-vip-dark',
    name: 'VIP Black',
    category: 'sunglasses',
    defaultScale: 0.9,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 95">
      <rect x="14" y="20" width="232" height="14" rx="7" fill="#0B0F18"/>
      <path d="M18 24 L118 24 L110 68 Q104 82 68 82 Q30 82 22 64 Z" fill="#07090E" stroke="#334155" stroke-width="4"/>
      <path d="M142 24 L242 24 L238 64 Q230 82 192 82 Q156 82 150 68 Z" fill="#07090E" stroke="#334155" stroke-width="4"/>
      <line x1="34" y1="36" x2="64" y2="36" stroke="#00E5FF" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="158" y1="36" x2="188" y2="36" stroke="#00E5FF" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'glass-neon-rim',
    name: 'Neon Rim',
    category: 'sunglasses',
    defaultScale: 0.9,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 95">
      <path d="M16 26 Q66 16 116 28 L112 64 Q102 82 66 82 Q30 82 20 62 Z" fill="rgba(7,9,14,0.8)" stroke="#00E5FF" stroke-width="6"/>
      <path d="M144 28 Q194 16 244 26 L240 62 Q230 82 194 82 Q158 82 148 64 Z" fill="rgba(7,9,14,0.8)" stroke="#FFB703" stroke-width="6"/>
      <path d="M116 32 Q130 22 144 32" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },

  // CROWNS
  {
    id: 'crown-gold',
    name: 'Royal Gold',
    category: 'crowns',
    defaultScale: 0.85,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFE58A"/>
          <stop offset="55%" stop-color="#FFB703"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>
      <path d="M22 108 L14 38 L66 76 L110 18 L154 76 L206 38 L198 108 Z" fill="url(#cg)" stroke="#FEF3C7" stroke-width="4" stroke-linejoin="round"/>
      <rect x="20" y="108" width="180" height="22" rx="8" fill="#FFB703" stroke="#FEF3C7" stroke-width="4"/>
      <circle cx="110" cy="18" r="9" fill="#00E5FF"/>
      <circle cx="14" cy="36" r="7" fill="#FF4D6D"/>
      <circle cx="206" cy="36" r="7" fill="#FF4D6D"/>
      <polygon points="110,66 122,82 110,98 98,82" fill="#00E5FF" stroke="#FFFFFF" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'crown-neon',
    name: 'Neon Cyber',
    category: 'crowns',
    defaultScale: 0.85,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 130">
      <path d="M22 98 L16 32 L68 70 L110 16 L152 70 L204 32 L198 98 Z" fill="rgba(0,229,255,0.2)" stroke="#00E5FF" stroke-width="7" stroke-linejoin="round"/>
      <line x1="22" y1="112" x2="198" y2="112" stroke="#FFB703" stroke-width="9" stroke-linecap="round"/>
      <polygon points="110,56 120,72 110,88 100,72" fill="#FFB703"/>
    </svg>`,
  },
  {
    id: 'crown-dark',
    name: 'Black King',
    category: 'crowns',
    defaultScale: 0.85,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 135">
      <path d="M20 100 L14 34 L66 72 L110 16 L154 72 L206 34 L200 100 Z" fill="#111827" stroke="#FFD166" stroke-width="6" stroke-linejoin="round"/>
      <rect x="18" y="102" width="184" height="20" rx="8" fill="#111827" stroke="#FFD166" stroke-width="5"/>
      <circle cx="70" cy="112" r="5" fill="#00E5FF"/>
      <circle cx="110" cy="112" r="6" fill="#FFD166"/>
      <circle cx="150" cy="112" r="5" fill="#00E5FF"/>
    </svg>`,
  },

  // PUNJABI TURBAN / PAGRI
  {
    id: 'pagri-maroon',
    name: 'Royal Maroon',
    category: 'turbans',
    defaultScale: 1.05,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <defs>
        <linearGradient id="pm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9F1239"/>
          <stop offset="60%" stop-color="#881337"/>
          <stop offset="100%" stop-color="#4C0519"/>
        </linearGradient>
      </defs>
      <path d="M22 118 Q8 64 56 30 Q120 -2 184 30 Q232 64 218 118 Q180 144 120 112 Q60 144 22 118 Z" fill="url(#pm)" stroke="#3B0712" stroke-width="3"/>
      <path d="M30 82 Q76 48 120 84 Q164 48 210 82" fill="none" stroke="#FB7185" stroke-opacity="0.32" stroke-width="6" stroke-linecap="round"/>
      <path d="M24 100 Q72 64 120 100 Q168 64 216 100" fill="none" stroke="#4C0519" stroke-opacity="0.65" stroke-width="7" stroke-linecap="round"/>
      <path d="M48 48 Q86 24 120 56 Q154 24 192 48" fill="none" stroke="#FDE68A" stroke-opacity="0.25" stroke-width="5" stroke-linecap="round"/>
      <circle cx="120" cy="48" r="10" fill="#FFD166" stroke="#FEF3C7" stroke-width="3"/>
      <path d="M120 38 Q128 16 144 14 Q134 28 126 42" fill="#E2E8F0"/>
    </svg>`,
  },
  {
    id: 'pagri-black',
    name: 'Classic Black',
    category: 'turbans',
    defaultScale: 1.05,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <defs>
        <linearGradient id="pb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="55%" stop-color="#111827"/>
          <stop offset="100%" stop-color="#030712"/>
        </linearGradient>
      </defs>
      <path d="M22 118 Q8 64 56 30 Q120 -2 184 30 Q232 64 218 118 Q180 144 120 112 Q60 144 22 118 Z" fill="url(#pb)" stroke="#000000" stroke-width="3"/>
      <path d="M30 82 Q76 48 120 84 Q164 48 210 82" fill="none" stroke="#94A3B8" stroke-opacity="0.3" stroke-width="6" stroke-linecap="round"/>
      <path d="M24 100 Q72 64 120 100 Q168 64 216 100" fill="none" stroke="#000000" stroke-opacity="0.7" stroke-width="7" stroke-linecap="round"/>
      <path d="M48 48 Q86 24 120 56 Q154 24 192 48" fill="none" stroke="#00E5FF" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round"/>
      <polygon points="120,38 130,52 120,66 110,52" fill="#FFD166" stroke="#FFFFFF" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'pagri-emerald',
    name: 'Patiala Mint',
    category: 'turbans',
    defaultScale: 1.05,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160">
      <defs>
        <linearGradient id="pe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#059669"/>
          <stop offset="55%" stop-color="#065F46"/>
          <stop offset="100%" stop-color="#022C22"/>
        </linearGradient>
      </defs>
      <path d="M22 118 Q8 64 56 30 Q120 -2 184 30 Q232 64 218 118 Q180 144 120 112 Q60 144 22 118 Z" fill="url(#pe)" stroke="#022C22" stroke-width="3"/>
      <path d="M30 82 Q76 48 120 84 Q164 48 210 82" fill="none" stroke="#34D399" stroke-opacity="0.34" stroke-width="6" stroke-linecap="round"/>
      <path d="M24 100 Q72 64 120 100 Q168 64 216 100" fill="none" stroke="#022C22" stroke-opacity="0.7" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="48" r="9" fill="#FFD166"/>
    </svg>`,
  },

  // HAIRSTYLES
  {
    id: 'hair-pompadour',
    name: 'Fade Quiff',
    category: 'hair',
    defaultScale: 1.0,
    defaultY: 25,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140">
      <path d="M24 120 Q12 68 42 42 Q76 8 134 16 Q192 22 214 64 Q226 92 212 124 Q194 84 176 74 Q142 54 96 66 Q58 76 42 108 Z" fill="#0F1115" stroke="#1F2937" stroke-width="2"/>
      <path d="M56 54 Q102 26 164 42" fill="none" stroke="#475569" stroke-opacity="0.4" stroke-width="5" stroke-linecap="round"/>
      <path d="M74 36 Q126 18 180 40" fill="none" stroke="#64748B" stroke-opacity="0.28" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair-spiky',
    name: 'Textured Spikes',
    category: 'hair',
    defaultScale: 1.0,
    defaultY: 25,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140">
      <path d="M26 118 L24 68 L48 76 L58 28 L88 58 L112 14 L136 52 L166 20 L182 58 L210 42 L214 114 Q190 78 164 72 Q120 60 76 72 Q46 82 26 118 Z" fill="#111318" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,
  },

  // BEARDS & MUSTACHE
  {
    id: 'beard-royal',
    name: 'Royal Beard',
    category: 'beards',
    defaultScale: 0.9,
    defaultY: 64,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 150">
      <path d="M22 18 Q28 84 62 118 Q110 148 158 118 Q192 84 198 18 L182 18 Q174 68 148 86 Q130 98 110 92 Q90 98 72 86 Q46 68 38 18 Z" fill="#111318"/>
      <path d="M68 62 Q92 48 110 60 Q128 48 152 62 Q132 76 110 68 Q88 76 68 62 Z" fill="#0B0D12"/>
      <path d="M98 92 L110 112 L122 92 Z" fill="#1F2937" fill-opacity="0.35"/>
    </svg>`,
  },
  {
    id: 'beard-mustache',
    name: 'Jatt Muchh',
    category: 'beards',
    defaultScale: 0.85,
    defaultY: 57,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100">
      <path d="M120 52 Q98 30 68 48 Q42 64 20 42 Q12 34 20 26 Q34 14 48 24 Q24 38 56 58 Q88 76 120 64 Q152 76 184 58 Q216 38 192 24 Q206 14 220 26 Q228 34 220 42 Q198 64 172 48 Q142 30 120 52 Z" fill="#0F1115" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'beard-goatee',
    name: 'Sharp Goatee',
    category: 'beards',
    defaultScale: 0.65,
    defaultY: 66,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120">
      <path d="M36 32 Q66 16 90 28 Q114 16 144 32 Q124 44 90 38 Q56 44 36 32 Z" fill="#0F1115"/>
      <path d="M58 64 Q90 112 122 64 Q108 74 90 70 Q72 74 58 64 Z" fill="#0F1115"/>
      <path d="M82 54 L90 74 L98 54 Z" fill="#0F1115"/>
    </svg>`,
  },

  // STICKERS
  {
    id: 'sticker-fire',
    name: 'Fire Flame',
    category: 'stickers',
    defaultScale: 0.52,
    defaultY: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140">
      <defs>
        <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#DC2626"/>
          <stop offset="55%" stop-color="#F97316"/>
          <stop offset="100%" stop-color="#FDE047"/>
        </linearGradient>
      </defs>
      <path d="M62 8 Q88 38 96 68 Q106 96 86 118 Q68 134 44 126 Q18 116 20 84 Q22 62 38 48 Q38 66 48 68 Q44 40 62 8 Z" fill="url(#fl)"/>
      <path d="M60 66 Q76 86 72 106 Q62 120 48 112 Q36 102 44 84 Q50 76 60 66 Z" fill="#FEF08A"/>
    </svg>`,
  },
  {
    id: 'sticker-heart',
    name: 'Neon Heart',
    category: 'stickers',
    defaultScale: 0.48,
    defaultY: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110">
      <defs>
        <linearGradient id="ht" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF4D6D"/>
          <stop offset="100%" stop-color="#C9184A"/>
        </linearGradient>
      </defs>
      <path d="M60 98 C20 72 8 46 22 24 C34 8 54 14 60 28 C66 14 86 8 98 24 C112 46 100 72 60 98 Z" fill="url(#ht)" stroke="#FFCCD5" stroke-width="5"/>
    </svg>`,
  },
  {
    id: 'sticker-bolt',
    name: 'Thunder',
    category: 'stickers',
    defaultScale: 0.5,
    defaultY: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 140">
      <polygon points="68,6 16,78 52,78 40,134 94,58 58,58" fill="#00E5FF" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'sticker-100',
    name: '100% Real',
    category: 'stickers',
    defaultScale: 0.55,
    defaultY: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110">
      <text x="80" y="64" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-weight="900" font-size="68" fill="#FF2A54" stroke="#FFFFFF" stroke-width="4" transform="rotate(-6 80 55)">100</text>
      <line x1="26" y1="84" x2="136" y2="72" stroke="#FFD166" stroke-width="7" stroke-linecap="round"/>
      <line x1="34" y1="96" x2="128" y2="86" stroke="#FF2A54" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'sticker-vip',
    name: 'VIP Star',
    category: 'stickers',
    defaultScale: 0.55,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 76">
      <rect x="6" y="8" width="138" height="60" rx="30" fill="#07090E" stroke="#FFD166" stroke-width="6"/>
      <text x="75" y="49" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-weight="900" font-size="34" letter-spacing="4" fill="#FFD166">VIP</text>
    </svg>`,
  },
  {
    id: 'sticker-sparkles',
    name: 'Sparkles',
    category: 'stickers',
    defaultScale: 0.6,
    defaultY: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">
      <path d="M58 10 L68 46 L104 56 L68 66 L58 102 L48 66 L12 56 L48 46 Z" fill="#00E5FF" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
      <path d="M104 72 L110 92 L130 98 L110 104 L104 124 L98 104 L78 98 L98 92 Z" fill="#FFD166"/>
      <path d="M106 16 L110 28 L122 32 L110 36 L106 48 L102 36 L90 32 L102 28 Z" fill="#FFFFFF"/>
    </svg>`,
  },
];

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
