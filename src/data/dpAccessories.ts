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
  // =========================================================================
  // 1. REALISTIC 3D VIP SUNGLASSES (metallic frames, tinted glass, horizon reflections)
  // =========================================================================
  {
    id: 'glass-aviator',
    name: 'Gold Aviator',
    category: 'sunglasses',
    defaultScale: 0.92,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 116">
      <defs>
        <linearGradient id="goldMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF3B0"/>
          <stop offset="25%" stop-color="#EAB308"/>
          <stop offset="55%" stop-color="#92400E"/>
          <stop offset="80%" stop-color="#FACC15"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <linearGradient id="goldBar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B45309"/>
          <stop offset="30%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#FFFFFF"/>
          <stop offset="70%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <linearGradient id="avLensL" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#3B4252" stop-opacity="0.96"/>
          <stop offset="32%" stop-color="#0F172A" stop-opacity="0.94"/>
          <stop offset="54%" stop-color="#020617" stop-opacity="0.95"/>
          <stop offset="78%" stop-color="#1E293B" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#334155" stop-opacity="0.82"/>
        </linearGradient>
        <linearGradient id="skyReflect" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.52"/>
          <stop offset="45%" stop-color="#7DD3FC" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="nosePad" cx="0.4" cy="0.35" r="0.6">
          <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#78350F" stop-opacity="0.45"/>
        </radialGradient>
        <filter id="avShadow" x="-10%" y="-15%" width="120%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000000" flood-opacity="0.55"/>
        </filter>
      </defs>
      <g filter="url(#avShadow)">
        <!-- Metallic temple arms -->
        <path d="M12 34 L34 38 L32 45 L10 38 Z" fill="url(#goldMetal)"/>
        <path d="M288 34 L266 38 L268 45 L290 38 Z" fill="url(#goldMetal)"/>
        <!-- Double bridge & brow bar -->
        <path d="M118 24 L182 24" stroke="url(#goldBar)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M126 39 Q150 28 174 39" fill="none" stroke="url(#goldMetal)" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Silicone nose pads -->
        <ellipse cx="136" cy="54" rx="4.5" ry="9" transform="rotate(-14 136 54)" fill="url(#nosePad)"/>
        <ellipse cx="164" cy="54" rx="4.5" ry="9" transform="rotate(14 164 54)" fill="url(#nosePad)"/>
        <!-- Left lens -->
        <path d="M28 32 Q74 16 128 31 Q136 33 135 46 L128 74 Q118 102 80 100 Q40 98 28 66 Q24 50 28 32 Z" fill="url(#avLensL)"/>
        <path d="M35 35 Q76 22 122 34 Q102 60 54 64 Q36 56 35 35 Z" fill="url(#skyReflect)"/>
        <path d="M42 40 L94 31 L56 84 L38 66 Z" fill="#FFFFFF" fill-opacity="0.14"/>
        <path d="M84 32 L106 32 L72 90 L61 88 Z" fill="#FFFFFF" fill-opacity="0.09"/>
        <!-- Right lens -->
        <path d="M272 32 Q226 16 172 31 Q164 33 165 46 L172 74 Q182 102 220 100 Q260 98 272 66 Q276 50 272 32 Z" fill="url(#avLensL)"/>
        <path d="M265 35 Q224 22 178 34 Q198 60 246 64 Q264 56 265 35 Z" fill="url(#skyReflect)"/>
        <path d="M186 33 L236 31 L198 86 L180 68 Z" fill="#FFFFFF" fill-opacity="0.14"/>
        <path d="M228 33 L248 34 L214 91 L204 89 Z" fill="#FFFFFF" fill-opacity="0.09"/>
        <!-- Sculpted metallic outer rims -->
        <path d="M28 32 Q74 16 128 31 Q136 33 135 46 L128 74 Q118 102 80 100 Q40 98 28 66 Q24 50 28 32 Z" fill="none" stroke="url(#goldMetal)" stroke-width="5.5"/>
        <path d="M272 32 Q226 16 172 31 Q164 33 165 46 L172 74 Q182 102 220 100 Q260 98 272 66 Q276 50 272 32 Z" fill="none" stroke="url(#goldMetal)" stroke-width="5.5"/>
        <!-- Crisp specular rim glint -->
        <path d="M36 31 Q74 19 118 29" fill="none" stroke="#FFFBEB" stroke-width="1.6" stroke-opacity="0.75" stroke-linecap="round"/>
        <path d="M182 29 Q226 19 264 31" fill="none" stroke="#FFFBEB" stroke-width="1.6" stroke-opacity="0.75" stroke-linecap="round"/>
        <!-- Hinges -->
        <rect x="20" y="31" width="12" height="9" rx="2.5" fill="url(#goldBar)"/>
        <rect x="268" y="31" width="12" height="9" rx="2.5" fill="url(#goldBar)"/>
      </g>
    </svg>`,
  },
  {
    id: 'glass-vip-dark',
    name: 'Obsidian Wayfarer',
    category: 'sunglasses',
    defaultScale: 0.92,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 106">
      <defs>
        <linearGradient id="wfFrame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3F4756"/>
          <stop offset="16%" stop-color="#141820"/>
          <stop offset="65%" stop-color="#05070B"/>
          <stop offset="100%" stop-color="#1E2532"/>
        </linearGradient>
        <linearGradient id="wfLens" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="30%" stop-color="#0B1120"/>
          <stop offset="70%" stop-color="#020617"/>
          <stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
        <linearGradient id="wfSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
          <stop offset="40%" stop-color="#E0F2FE" stop-opacity="0.09"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <filter id="wfDrop" x="-10%" y="-15%" width="120%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="4.5" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <g filter="url(#wfDrop)">
        <!-- Glossy sculpted acetate frame -->
        <path d="M12 22 Q18 14 40 16 L130 22 Q150 24 170 22 L260 16 Q282 14 288 22 L286 38 Q276 42 272 58 Q264 94 218 94 Q174 94 166 64 Q162 46 150 46 Q138 46 134 64 Q126 94 82 94 Q36 94 28 58 Q24 42 14 38 Z" fill="url(#wfFrame)" stroke="#020408" stroke-width="2"/>
        <!-- Inner bevel highlight -->
        <path d="M19 21 Q78 16 146 25 Q222 16 281 21" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Left glass -->
        <path d="M32 28 L128 32 Q128 58 118 76 Q106 86 80 86 Q44 86 36 62 Z" fill="url(#wfLens)"/>
        <path d="M36 30 L98 32 L54 80 L38 60 Z" fill="url(#wfSheen)"/>
        <path d="M104 32 L120 33 L82 82 L72 81 Z" fill="rgba(255,255,255,0.1)"/>
        <!-- Right glass -->
        <path d="M268 28 L172 32 Q172 58 182 76 Q194 86 220 86 Q256 86 264 62 Z" fill="url(#wfLens)"/>
        <path d="M178 33 L242 30 L200 80 L180 62 Z" fill="url(#wfSheen)"/>
        <path d="M248 31 L262 30 L226 82 L214 81 Z" fill="rgba(255,255,255,0.1)"/>
        <!-- Iconic silver corner rivets -->
        <rect x="21" y="26" width="10" height="3.5" rx="1.5" fill="#E2E8F0"/>
        <circle cx="26" cy="34" r="1.8" fill="#CBD5E1"/>
        <rect x="269" y="26" width="10" height="3.5" rx="1.5" fill="#E2E8F0"/>
        <circle cx="274" cy="34" r="1.8" fill="#CBD5E1"/>
      </g>
    </svg>`,
  },
  {
    id: 'glass-cyber',
    name: 'Iridescent Visor',
    category: 'sunglasses',
    defaultScale: 0.96,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 98">
      <defs>
        <linearGradient id="cyShield" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#06B6D4" stop-opacity="0.92"/>
          <stop offset="32%" stop-color="#0F172A" stop-opacity="0.95"/>
          <stop offset="56%" stop-color="#0284C7" stop-opacity="0.92"/>
          <stop offset="82%" stop-color="#6D28D9" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#22D3EE" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="cyRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#67E8F9"/>
          <stop offset="50%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#C084FC"/>
        </linearGradient>
        <linearGradient id="cyGloss" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
          <stop offset="42%" stop-color="#E0F2FE" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <filter id="cyGlow" x="-10%" y="-20%" width="120%" height="150%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#06B6D4" flood-opacity="0.45"/>
        </filter>
      </defs>
      <g filter="url(#cyGlow)">
        <!-- Metallic temple clips -->
        <rect x="8" y="25" width="16" height="14" rx="4" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="276" y="25" width="16" height="14" rx="4" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
        <!-- Wrap shield glass -->
        <path d="M18 22 Q150 10 282 22 L274 66 Q226 86 172 64 Q150 52 128 64 Q74 86 26 66 Z" fill="url(#cyShield)" stroke="url(#cyRim)" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Specular sky streaks -->
        <path d="M30 26 Q150 16 270 26 L262 42 Q150 32 38 42 Z" fill="url(#cyGloss)"/>
        <path d="M52 28 L112 24 L82 68 L42 62 Z" fill="rgba(255,255,255,0.16)"/>
        <path d="M196 25 L242 28 L218 68 L178 60 Z" fill="rgba(255,255,255,0.12)"/>
        <!-- Carbon top nose accent -->
        <path d="M132 16 L168 16 L162 24 L138 24 Z" fill="#0F172A" stroke="#67E8F9" stroke-width="1"/>
      </g>
    </svg>`,
  },
  {
    id: 'glass-neon-rim',
    name: 'Gold Round Retro',
    category: 'sunglasses',
    defaultScale: 0.9,
    defaultY: 42,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 112">
      <defs>
        <linearGradient id="grMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="40%" stop-color="#CA8A04"/>
          <stop offset="70%" stop-color="#FACC15"/>
          <stop offset="100%" stop-color="#713F12"/>
        </linearGradient>
        <radialGradient id="grLens" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="45%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </radialGradient>
        <filter id="grShad" x="-10%" y="-15%" width="120%" height="145%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.58"/>
        </filter>
      </defs>
      <g filter="url(#grShad)">
        <path d="M120 50 Q145 36 170 50" fill="none" stroke="url(#grMetal)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="78" cy="56" r="44" fill="url(#grLens)" stroke="url(#grMetal)" stroke-width="6"/>
        <circle cx="212" cy="56" r="44" fill="url(#grLens)" stroke="url(#grMetal)" stroke-width="6"/>
        <!-- Subtle inner glass bevel & reflections -->
        <circle cx="78" cy="56" r="39" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
        <circle cx="212" cy="56" r="39" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
        <path d="M48 34 Q74 16 106 32 Q80 42 52 54 Z" fill="rgba(255,255,255,0.2)"/>
        <path d="M182 34 Q208 16 240 32 Q214 42 186 54 Z" fill="rgba(255,255,255,0.2)"/>
        <ellipse cx="64" cy="36" rx="10" ry="5" transform="rotate(-24 64 36)" fill="rgba(255,255,255,0.42)"/>
        <ellipse cx="198" cy="36" rx="10" ry="5" transform="rotate(-24 198 36)" fill="rgba(255,255,255,0.42)"/>
        <!-- Gold side lugs -->
        <rect x="24" y="47" width="12" height="8" rx="2.5" fill="url(#grMetal)"/>
        <rect x="254" y="47" width="12" height="8" rx="2.5" fill="url(#grMetal)"/>
      </g>
    </svg>`,
  },

  // =========================================================================
  // 2. REALISTIC 3D METALLIC CROWNS (velvet dome, faceted gems, beveled gold)
  // =========================================================================
  {
    id: 'crown-gold',
    name: 'Imperial Gold',
    category: 'crowns',
    defaultScale: 0.9,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 165">
      <defs>
        <linearGradient id="crGold" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#92400E"/>
          <stop offset="18%" stop-color="#FDE047"/>
          <stop offset="35%" stop-color="#B45309"/>
          <stop offset="52%" stop-color="#FFFBEB"/>
          <stop offset="68%" stop-color="#D97706"/>
          <stop offset="84%" stop-color="#FACC15"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <linearGradient id="crBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="35%" stop-color="#D97706"/>
          <stop offset="75%" stop-color="#92400E"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
        <radialGradient id="crVelvet" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0%" stop-color="#9F1239"/>
          <stop offset="60%" stop-color="#4C0519"/>
          <stop offset="100%" stop-color="#1E020A"/>
        </radialGradient>
        <radialGradient id="gemRuby" cx="0.35" cy="0.3" r="0.65">
          <stop offset="0%" stop-color="#FECDD3"/>
          <stop offset="35%" stop-color="#E11D48"/>
          <stop offset="100%" stop-color="#4C0519"/>
        </radialGradient>
        <radialGradient id="gemCyan" cx="0.35" cy="0.3" r="0.65">
          <stop offset="0%" stop-color="#ECFEFF"/>
          <stop offset="35%" stop-color="#06B6D4"/>
          <stop offset="100%" stop-color="#164E63"/>
        </radialGradient>
        <radialGradient id="gemPearl" cx="0.35" cy="0.3" r="0.65">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="70%" stop-color="#E2E8F0"/>
          <stop offset="100%" stop-color="#64748B"/>
        </radialGradient>
        <filter id="crShad" x="-12%" y="-12%" width="124%" height="135%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <g filter="url(#crShad)">
        <!-- Inner crimson velvet cushion -->
        <path d="M40 120 Q52 44 130 48 Q208 44 220 120 Z" fill="url(#crVelvet)"/>
        <!-- Back recessed gold spikes for 3D perspective -->
        <path d="M56 108 L44 58 L84 88 L130 42 L176 88 L216 58 L204 108 Z" fill="#78350F" opacity="0.88"/>
        <!-- Front sculpted metallic crown body -->
        <path d="M28 122 L18 46 Q50 86 76 82 L88 38 Q112 78 130 16 Q148 78 172 38 L184 82 Q210 86 242 46 L232 122 Z" fill="url(#crGold)" stroke="#451A03" stroke-width="2" stroke-linejoin="round"/>
        <!-- Metallic ridge bevel highlights -->
        <path d="M130 22 L130 118" stroke="#FFFBEB" stroke-opacity="0.55" stroke-width="2.5"/>
        <path d="M26 54 Q52 88 76 85" fill="none" stroke="#FFFBEB" stroke-opacity="0.5" stroke-width="2"/>
        <path d="M234 54 Q208 88 184 85" fill="none" stroke="#FFFBEB" stroke-opacity="0.5" stroke-width="2"/>
        <!-- Tip pearls & orb finials -->
        <circle cx="18" cy="44" r="9" fill="url(#gemPearl)"/>
        <circle cx="88" cy="36" r="8" fill="url(#gemPearl)"/>
        <circle cx="130" cy="14" r="10.5" fill="url(#gemCyan)"/>
        <circle cx="172" cy="36" r="8" fill="url(#gemPearl)"/>
        <circle cx="242" cy="44" r="9" fill="url(#gemPearl)"/>
        <!-- Sculpted heavy base band -->
        <path d="M26 120 Q130 108 234 120 L228 148 Q130 160 32 148 Z" fill="url(#crBand)" stroke="#451A03" stroke-width="2"/>
        <!-- Upper & lower filigree trim rims -->
        <path d="M28 122 Q130 111 232 122" fill="none" stroke="#FEF9C3" stroke-width="2.5"/>
        <path d="M33 144 Q130 155 227 144" fill="none" stroke="#FDE047" stroke-width="2" stroke-opacity="0.7"/>
        <!-- Faceted gemstones on band -->
        <ellipse cx="70" cy="133" rx="9" ry="7" fill="url(#gemCyan)" stroke="#FEF08A" stroke-width="2"/>
        <ellipse cx="130" cy="129" rx="13" ry="9" fill="url(#gemRuby)" stroke="#FEF08A" stroke-width="2.5"/>
        <ellipse cx="190" cy="133" rx="9" ry="7" fill="url(#gemCyan)" stroke="#FEF08A" stroke-width="2"/>
        <!-- Small diamond studs -->
        <circle cx="48" cy="135" r="3.5" fill="url(#gemPearl)"/>
        <circle cx="100" cy="131" r="3.5" fill="url(#gemPearl)"/>
        <circle cx="160" cy="131" r="3.5" fill="url(#gemPearl)"/>
        <circle cx="212" cy="135" r="3.5" fill="url(#gemPearl)"/>
      </g>
    </svg>`,
  },
  {
    id: 'crown-dark',
    name: 'Obsidian King',
    category: 'crowns',
    defaultScale: 0.9,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 156">
      <defs>
        <linearGradient id="obBody" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#090D16"/>
          <stop offset="28%" stop-color="#334155"/>
          <stop offset="50%" stop-color="#0F172A"/>
          <stop offset="72%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="obGold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#B45309"/>
          <stop offset="50%" stop-color="#FEF08A"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
        <radialGradient id="obGem" cx="0.35" cy="0.3" r="0.65">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="45%" stop-color="#00E5FF"/>
          <stop offset="100%" stop-color="#0E7490"/>
        </radialGradient>
        <filter id="obShad" x="-12%" y="-12%" width="124%" height="135%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.65"/>
        </filter>
      </defs>
      <g filter="url(#obShad)">
        <path d="M26 118 L18 42 L74 82 L130 18 L186 82 L242 42 L234 118 Z" fill="url(#obBody)" stroke="url(#obGold)" stroke-width="5" stroke-linejoin="round"/>
        <path d="M28 118 Q130 106 232 118 L226 144 Q130 154 34 144 Z" fill="url(#obBody)" stroke="url(#obGold)" stroke-width="4.5"/>
        <polygon points="130,54 146,80 130,104 114,80" fill="url(#obGem)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="76" cy="128" r="6" fill="url(#obGem)"/>
        <circle cx="130" cy="124" r="8" fill="#FFD166"/>
        <circle cx="184" cy="128" r="6" fill="url(#obGem)"/>
      </g>
    </svg>`,
  },
  {
    id: 'crown-neon',
    name: 'Platinum Diamond',
    category: 'crowns',
    defaultScale: 0.9,
    defaultY: 22,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 156">
      <defs>
        <linearGradient id="ptMet" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="22%" stop-color="#F8FAFC"/>
          <stop offset="45%" stop-color="#64748B"/>
          <stop offset="62%" stop-color="#FFFFFF"/>
          <stop offset="82%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <radialGradient id="sapphire" cx="0.35" cy="0.3" r="0.65">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="40%" stop-color="#0284C7"/>
          <stop offset="100%" stop-color="#0C4A6E"/>
        </radialGradient>
        <filter id="ptShad" x="-12%" y="-12%" width="124%" height="135%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#00E5FF" flood-opacity="0.3"/>
        </filter>
      </defs>
      <g filter="url(#ptShad)">
        <path d="M26 116 L16 44 L76 80 L130 16 L184 80 L244 44 L234 116 Z" fill="url(#ptMet)" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>
        <path d="M28 116 Q130 105 232 116 L226 142 Q130 152 34 142 Z" fill="url(#ptMet)" stroke="#334155" stroke-width="2"/>
        <circle cx="130" cy="14" r="9" fill="url(#sapphire)" stroke="#FFFFFF" stroke-width="1.5"/>
        <ellipse cx="130" cy="126" rx="12" ry="8" fill="url(#sapphire)" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="76" cy="128" r="5" fill="#FFFFFF"/>
        <circle cx="184" cy="128" r="5" fill="#FFFFFF"/>
        <circle cx="52" cy="131" r="3" fill="#E0F2FE"/>
        <circle cx="104" cy="126" r="3" fill="#E0F2FE"/>
        <circle cx="156" cy="126" r="3" fill="#E0F2FE"/>
        <circle cx="208" cy="131" r="3" fill="#E0F2FE"/>
      </g>
    </svg>`,
  },

  // =========================================================================
  // 3. REALISTIC SILK PUNJABI PAGRI / TURBANS (multi-pleat cloth folds, AO creases, kalgi)
  // =========================================================================
  {
    id: 'pagri-maroon',
    name: 'Maroon Patiala',
    category: 'turbans',
    defaultScale: 1.08,
    defaultY: 23,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 186">
      <defs>
        <linearGradient id="pmSilk1" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#4C0519"/>
          <stop offset="30%" stop-color="#9F1239"/>
          <stop offset="58%" stop-color="#BE123C"/>
          <stop offset="85%" stop-color="#881337"/>
          <stop offset="100%" stop-color="#3B0712"/>
        </linearGradient>
        <linearGradient id="pmSilk2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E11D48"/>
          <stop offset="35%" stop-color="#9F1239"/>
          <stop offset="100%" stop-color="#3B0712"/>
        </linearGradient>
        <linearGradient id="pmFold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2D0410" stop-opacity="0.82"/>
          <stop offset="50%" stop-color="#FB7185" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#2D0410" stop-opacity="0.82"/>
        </linearGradient>
        <linearGradient id="kalgiGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#D97706"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <filter id="pgShad" x="-10%" y="-12%" width="120%" height="130%">
          <feDropShadow dx="0" dy="9" stdDeviation="6" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <g filter="url(#pgShad)">
        <!-- Crown top silk dome -->
        <path d="M24 128 Q4 64 62 28 Q140 -6 218 28 Q276 64 256 128 Q210 158 140 120 Q70 158 24 128 Z" fill="url(#pmSilk1)"/>
        <!-- Layered left pleats (lar) with deep crease shadows -->
        <path d="M20 124 Q34 54 140 102 L140 122 Q68 158 20 124 Z" fill="url(#pmSilk2)"/>
        <path d="M18 106 Q46 38 144 82 L140 104 Q54 68 20 124 Z" fill="url(#pmSilk1)"/>
        <path d="M28 84 Q66 26 146 66 L142 84 Q62 46 22 104 Z" fill="url(#pmSilk2)"/>
        <path d="M46 58 Q90 16 148 50 L144 66 Q80 34 32 82 Z" fill="url(#pmSilk1)"/>
        <!-- Layered right pleats (lar) overlapping cleanly -->
        <path d="M260 124 Q246 54 140 102 L140 122 Q212 158 260 124 Z" fill="url(#pmSilk2)"/>
        <path d="M262 106 Q234 38 136 82 L140 104 Q226 68 260 124 Z" fill="url(#pmSilk1)"/>
        <path d="M252 84 Q214 26 134 66 L138 84 Q218 46 258 104 Z" fill="url(#pmSilk2)"/>
        <path d="M234 58 Q190 16 132 50 L136 66 Q200 34 248 82 Z" fill="url(#pmSilk1)"/>
        <!-- Ambient occlusion fold lines -->
        <path d="M24 114 Q68 62 140 102 Q212 62 256 114" fill="none" stroke="#2D0410" stroke-opacity="0.72" stroke-width="4.5"/>
        <path d="M28 96 Q72 44 140 84 Q208 44 252 96" fill="none" stroke="#2D0410" stroke-opacity="0.65" stroke-width="4"/>
        <path d="M42 74 Q84 30 140 66 Q196 30 238 74" fill="none" stroke="#2D0410" stroke-opacity="0.58" stroke-width="3.5"/>
        <!-- Soft silk sheen highlights along ridges -->
        <path d="M44 108 Q82 64 132 94" fill="none" stroke="#FDA4AF" stroke-opacity="0.32" stroke-width="4" stroke-linecap="round"/>
        <path d="M236 108 Q198 64 148 94" fill="none" stroke="#FDA4AF" stroke-opacity="0.28" stroke-width="4" stroke-linecap="round"/>
        <path d="M62 66 Q98 30 136 56" fill="none" stroke="#FECDD3" stroke-opacity="0.26" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Subtle inner brow shadow -->
        <path d="M26 128 Q84 156 140 120 Q196 156 254 128" fill="none" stroke="#1E020A" stroke-width="6" stroke-linecap="round" stroke-opacity="0.75"/>
        <!-- Jeweled Kalgi feather ornament -->
        <path d="M140 50 Q150 20 176 10 Q162 28 152 46 Q158 34 170 28 Q154 44 146 56 Z" fill="#F8FAFC" opacity="0.92"/>
        <ellipse cx="140" cy="60" rx="11" ry="15" fill="url(#kalgiGold)" stroke="#FEF9C3" stroke-width="2"/>
        <ellipse cx="140" cy="60" rx="5.5" ry="8.5" fill="#E11D48"/>
      </g>
    </svg>`,
  },
  {
    id: 'pagri-black',
    name: 'Jet Black Silk',
    category: 'turbans',
    defaultScale: 1.08,
    defaultY: 23,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 186">
      <defs>
        <linearGradient id="pbSilk1" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#020617"/>
          <stop offset="28%" stop-color="#334155"/>
          <stop offset="56%" stop-color="#1E293B"/>
          <stop offset="84%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="pbSilk2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="35%" stop-color="#111827"/>
          <stop offset="100%" stop-color="#030712"/>
        </linearGradient>
        <filter id="pbShad" x="-10%" y="-12%" width="120%" height="130%">
          <feDropShadow dx="0" dy="9" stdDeviation="6" flood-color="#000" flood-opacity="0.68"/>
        </filter>
      </defs>
      <g filter="url(#pbShad)">
        <path d="M24 128 Q4 64 62 28 Q140 -6 218 28 Q276 64 256 128 Q210 158 140 120 Q70 158 24 128 Z" fill="url(#pbSilk1)"/>
        <path d="M20 124 Q34 54 140 102 L140 122 Q68 158 20 124 Z" fill="url(#pbSilk2)"/>
        <path d="M18 106 Q46 38 144 82 L140 104 Q54 68 20 124 Z" fill="url(#pbSilk1)"/>
        <path d="M28 84 Q66 26 146 66 L142 84 Q62 46 22 104 Z" fill="url(#pbSilk2)"/>
        <path d="M46 58 Q90 16 148 50 L144 66 Q80 34 32 82 Z" fill="url(#pbSilk1)"/>
        <path d="M260 124 Q246 54 140 102 L140 122 Q212 158 260 124 Z" fill="url(#pbSilk2)"/>
        <path d="M262 106 Q234 38 136 82 L140 104 Q226 68 260 124 Z" fill="url(#pbSilk1)"/>
        <path d="M252 84 Q214 26 134 66 L138 84 Q218 46 258 104 Z" fill="url(#pbSilk2)"/>
        <path d="M234 58 Q190 16 132 50 L136 66 Q200 34 248 82 Z" fill="url(#pbSilk1)"/>
        <path d="M24 114 Q68 62 140 102 Q212 62 256 114" fill="none" stroke="#020617" stroke-opacity="0.88" stroke-width="4.5"/>
        <path d="M28 96 Q72 44 140 84 Q208 44 252 96" fill="none" stroke="#020617" stroke-opacity="0.8" stroke-width="4"/>
        <path d="M42 74 Q84 30 140 66 Q196 30 238 74" fill="none" stroke="#020617" stroke-opacity="0.72" stroke-width="3.5"/>
        <path d="M44 108 Q82 64 132 94" fill="none" stroke="#94A3B8" stroke-opacity="0.34" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M236 108 Q198 64 148 94" fill="none" stroke="#94A3B8" stroke-opacity="0.28" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M62 66 Q98 30 136 56" fill="none" stroke="#CBD5E1" stroke-opacity="0.26" stroke-width="3" stroke-linecap="round"/>
        <!-- Gold & Cyan brooch pin -->
        <polygon points="140,42 153,60 140,78 127,60" fill="#FACC15" stroke="#FEF9C3" stroke-width="2"/>
        <polygon points="140,49 147,60 140,71 133,60" fill="#06B6D4"/>
      </g>
    </svg>`,
  },
  {
    id: 'pagri-emerald',
    name: 'Emerald Royal',
    category: 'turbans',
    defaultScale: 1.08,
    defaultY: 23,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 186">
      <defs>
        <linearGradient id="peSilk1" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stop-color="#022C22"/>
          <stop offset="30%" stop-color="#047857"/>
          <stop offset="56%" stop-color="#10B981"/>
          <stop offset="84%" stop-color="#065F46"/>
          <stop offset="100%" stop-color="#022C22"/>
        </linearGradient>
        <linearGradient id="peSilk2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34D399"/>
          <stop offset="35%" stop-color="#047857"/>
          <stop offset="100%" stop-color="#022C22"/>
        </linearGradient>
        <filter id="peShad" x="-10%" y="-12%" width="120%" height="130%">
          <feDropShadow dx="0" dy="9" stdDeviation="6" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <g filter="url(#peShad)">
        <path d="M24 128 Q4 64 62 28 Q140 -6 218 28 Q276 64 256 128 Q210 158 140 120 Q70 158 24 128 Z" fill="url(#peSilk1)"/>
        <path d="M20 124 Q34 54 140 102 L140 122 Q68 158 20 124 Z" fill="url(#peSilk2)"/>
        <path d="M18 106 Q46 38 144 82 L140 104 Q54 68 20 124 Z" fill="url(#peSilk1)"/>
        <path d="M28 84 Q66 26 146 66 L142 84 Q62 46 22 104 Z" fill="url(#peSilk2)"/>
        <path d="M46 58 Q90 16 148 50 L144 66 Q80 34 32 82 Z" fill="url(#peSilk1)"/>
        <path d="M260 124 Q246 54 140 102 L140 122 Q212 158 260 124 Z" fill="url(#peSilk2)"/>
        <path d="M262 106 Q234 38 136 82 L140 104 Q226 68 260 124 Z" fill="url(#peSilk1)"/>
        <path d="M252 84 Q214 26 134 66 L138 84 Q218 46 258 104 Z" fill="url(#peSilk2)"/>
        <path d="M234 58 Q190 16 132 50 L136 66 Q200 34 248 82 Z" fill="url(#peSilk1)"/>
        <path d="M24 114 Q68 62 140 102 Q212 62 256 114" fill="none" stroke="#022C22" stroke-opacity="0.76" stroke-width="4.5"/>
        <path d="M28 96 Q72 44 140 84 Q208 44 252 96" fill="none" stroke="#022C22" stroke-opacity="0.68" stroke-width="4"/>
        <path d="M42 74 Q84 30 140 66 Q196 30 238 74" fill="none" stroke="#022C22" stroke-opacity="0.62" stroke-width="3.5"/>
        <path d="M44 108 Q82 64 132 94" fill="none" stroke="#A7F3D0" stroke-opacity="0.32" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M236 108 Q198 64 148 94" fill="none" stroke="#A7F3D0" stroke-opacity="0.28" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="140" cy="60" rx="11" ry="14" fill="#FACC15" stroke="#FEF9C3" stroke-width="2"/>
        <ellipse cx="140" cy="60" rx="5" ry="7.5" fill="#065F46"/>
      </g>
    </svg>`,
  },

  // =========================================================================
  // 4. REALISTIC TEXTURED HAIRSTYLES (natural strand sweeps, fade depth, sheen)
  // =========================================================================
  {
    id: 'hair-pompadour',
    name: 'Executive Quiff',
    category: 'hair',
    defaultScale: 1.04,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 154">
      <defs>
        <linearGradient id="hqBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272A"/>
          <stop offset="40%" stop-color="#111318"/>
          <stop offset="100%" stop-color="#040507"/>
        </linearGradient>
        <linearGradient id="hqSheen" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#71717A" stop-opacity="0.1"/>
          <stop offset="45%" stop-color="#D4D4D8" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#71717A" stop-opacity="0.06"/>
        </linearGradient>
        <filter id="hqShad" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000" flood-opacity="0.5"/>
        </filter>
      </defs>
      <g filter="url(#hqShad)">
        <!-- Full volume silhouette -->
        <path d="M22 134 Q10 78 36 44 Q64 8 124 8 Q186 8 220 42 Q248 72 238 134 Q224 108 214 96 Q200 72 174 62 Q132 46 84 62 Q52 72 34 114 Z" fill="url(#hqBase)"/>
        <!-- Natural swept hair locks with light-catching sheen -->
        <path d="M40 56 Q96 14 176 32 Q198 38 214 58 Q166 36 106 38 Q68 42 40 56 Z" fill="url(#hqSheen)"/>
        <path d="M36 74 Q82 32 152 38 Q184 42 212 68" fill="none" stroke="#3F3F46" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
        <path d="M46 60 Q98 22 164 32 Q194 36 218 60" fill="none" stroke="#52525B" stroke-opacity="0.48" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M58 44 Q112 12 176 28" fill="none" stroke="#71717A" stroke-opacity="0.42" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M42 86 Q88 46 154 48 Q192 50 220 82" fill="none" stroke="#09090B" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>
        <path d="M64 32 Q114 10 156 20" fill="none" stroke="#A1A1AA" stroke-opacity="0.28" stroke-width="2" stroke-linecap="round"/>
        <path d="M84 52 Q126 36 184 52" fill="none" stroke="#71717A" stroke-opacity="0.34" stroke-width="2" stroke-linecap="round"/>
        <!-- Fine tapered sideburn fade wisps -->
        <path d="M24 114 L26 138 M29 108 L31 132 M34 100 L35 124" stroke="#18181B" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>
        <path d="M236 114 L234 138 M231 108 L229 132 M226 100 L225 124" stroke="#18181B" stroke-opacity="0.85" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>`,
  },
  {
    id: 'hair-spiky',
    name: 'Modern Textured',
    category: 'hair',
    defaultScale: 1.04,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 154">
      <defs>
        <linearGradient id="msBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3F3F46"/>
          <stop offset="35%" stop-color="#18181B"/>
          <stop offset="100%" stop-color="#040507"/>
        </linearGradient>
        <filter id="msShad" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000" flood-opacity="0.52"/>
        </filter>
      </defs>
      <g filter="url(#msShad)">
        <path d="M24 132 Q18 92 26 68 L44 74 Q42 42 62 24 L82 50 Q94 14 120 10 Q138 30 148 44 Q168 14 190 20 L196 52 Q216 32 228 46 Q240 84 234 130 Q216 92 188 76 Q132 58 76 76 Q44 92 24 132 Z" fill="url(#msBase)"/>
        <!-- Multi-direction textured strand highlights -->
        <path d="M62 28 Q76 52 84 72 M118 14 Q124 44 128 66 M186 24 Q174 52 164 70 M222 48 Q208 70 198 86 M46 72 Q56 80 62 94" fill="none" stroke="#71717A" stroke-opacity="0.45" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M98 30 Q106 54 110 68 M152 38 Q144 54 140 66" fill="none" stroke="#A1A1AA" stroke-opacity="0.32" stroke-width="2" stroke-linecap="round"/>
        <path d="M74 44 Q90 66 96 76 M136 32 Q132 52 132 68 M174 36 Q160 58 152 74" fill="none" stroke="#09090B" stroke-opacity="0.72" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    </svg>`,
  },

  // =========================================================================
  // 5. REALISTIC TEXTURED BEARDS & PUNJABI MUSTACHE (layered hair wisps & fade)
  // =========================================================================
  {
    id: 'beard-royal',
    name: 'Full Royal Beard',
    category: 'beards',
    defaultScale: 0.94,
    defaultY: 64,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 164">
      <defs>
        <linearGradient id="brMain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272A" stop-opacity="0.88"/>
          <stop offset="28%" stop-color="#111318" stop-opacity="0.98"/>
          <stop offset="78%" stop-color="#050608"/>
          <stop offset="100%" stop-color="#000000"/>
        </linearGradient>
        <linearGradient id="brFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#18181B" stop-opacity="0"/>
          <stop offset="100%" stop-color="#09090B" stop-opacity="0.95"/>
        </linearGradient>
        <filter id="brShad" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.5"/>
        </filter>
      </defs>
      <g filter="url(#brShad)">
        <!-- Soft side cheek fade -->
        <path d="M18 14 Q28 84 62 124 Q120 164 178 124 Q212 84 222 14 L204 16 Q190 74 164 94 Q142 110 120 100 Q98 110 76 94 Q50 74 36 16 Z" fill="url(#brMain)"/>
        <!-- Natural textured beard hair wisps -->
        <path d="M40 34 L46 86 M52 50 L56 102 M66 66 L72 118 M82 78 L88 134 M98 90 L102 146 M114 96 L114 152 M126 96 L126 152 M142 90 L138 146 M158 78 L152 134 M174 66 L168 118 M188 50 L184 102 M200 34 L194 86" stroke="#3F3F46" stroke-opacity="0.48" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M74 80 L78 128 M92 92 L94 142 M108 100 L108 150 M132 100 L132 150 M148 92 L146 142 M166 80 L162 128" stroke="#52525B" stroke-opacity="0.28" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Sculpted full mustache -->
        <path d="M74 68 Q98 48 120 62 Q142 48 166 68 Q144 84 120 74 Q96 84 74 68 Z" fill="#0B0D12"/>
        <path d="M84 66 Q104 54 120 65 Q136 54 156 66" fill="none" stroke="#52525B" stroke-opacity="0.42" stroke-width="2" stroke-linecap="round"/>
        <!-- Soul patch under lip -->
        <path d="M106 94 L120 116 L134 94 Q120 100 106 94 Z" fill="#18181B"/>
      </g>
    </svg>`,
  },
  {
    id: 'beard-mustache',
    name: 'Royal Punjabi Muchh',
    category: 'beards',
    defaultScale: 0.9,
    defaultY: 57,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 112">
      <defs>
        <linearGradient id="muGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3F3F46"/>
          <stop offset="40%" stop-color="#111318"/>
          <stop offset="100%" stop-color="#020305"/>
        </linearGradient>
        <filter id="muShad" x="-10%" y="-15%" width="120%" height="145%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#000" flood-opacity="0.58"/>
        </filter>
      </defs>
      <g filter="url(#muShad)">
        <path d="M130 56 Q106 32 72 52 Q42 68 20 42 Q10 30 22 20 Q36 10 48 24 Q28 38 60 60 Q94 82 130 68 Q166 82 200 60 Q232 38 212 24 Q224 10 238 20 Q250 30 240 42 Q218 68 188 52 Q154 32 130 56 Z" fill="url(#muGrad)"/>
        <!-- Swept hair texture strokes -->
        <path d="M128 58 Q98 42 66 56 Q38 68 24 40" fill="none" stroke="#52525B" stroke-opacity="0.52" stroke-width="2" stroke-linecap="round"/>
        <path d="M132 58 Q162 42 194 56 Q222 68 236 40" fill="none" stroke="#52525B" stroke-opacity="0.52" stroke-width="2" stroke-linecap="round"/>
        <path d="M128 64 Q96 74 64 58" fill="none" stroke="#71717A" stroke-opacity="0.3" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M132 64 Q164 74 196 58" fill="none" stroke="#71717A" stroke-opacity="0.3" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    </svg>`,
  },
  {
    id: 'beard-goatee',
    name: 'Sculpted Goatee',
    category: 'beards',
    defaultScale: 0.72,
    defaultY: 66,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 132">
      <defs>
        <linearGradient id="gtGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#27272A"/>
          <stop offset="45%" stop-color="#0E1015"/>
          <stop offset="100%" stop-color="#000000"/>
        </linearGradient>
        <filter id="gtShad" x="-12%" y="-12%" width="124%" height="135%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#000" flood-opacity="0.55"/>
        </filter>
      </defs>
      <g filter="url(#gtShad)">
        <path d="M36 36 Q66 16 95 30 Q124 16 154 36 Q132 48 95 40 Q58 48 36 36 Z" fill="url(#gtGrad)"/>
        <path d="M58 68 Q95 124 132 68 Q114 78 95 74 Q76 78 58 68 Z" fill="url(#gtGrad)"/>
        <path d="M85 56 L95 78 L105 56 Z" fill="#18181B"/>
        <path d="M72 74 L76 100 M84 78 L86 112 M95 78 L95 116 M106 78 L104 112 M118 74 L114 100" stroke="#52525B" stroke-opacity="0.4" stroke-width="1.8" stroke-linecap="round"/>
      </g>
    </svg>`,
  },

  // =========================================================================
  // 6. 3D GLOSSY STICKERS (flame, glass heart, plasma bolt, chrome badges, lens sparkles)
  // =========================================================================
  {
    id: 'sticker-fire',
    name: '3D Fire Flame',
    category: 'stickers',
    defaultScale: 0.54,
    defaultY: 74,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 154">
      <defs>
        <radialGradient id="flOuter" cx="0.5" cy="0.72" r="0.65">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="40%" stop-color="#F97316"/>
          <stop offset="78%" stop-color="#DC2626"/>
          <stop offset="100%" stop-color="#7F1D1D"/>
        </radialGradient>
        <radialGradient id="flInner" cx="0.5" cy="0.8" r="0.55">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="45%" stop-color="#FEF08A"/>
          <stop offset="100%" stop-color="#F97316" stop-opacity="0"/>
        </radialGradient>
        <filter id="flGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#F97316" flood-opacity="0.7"/>
        </filter>
      </defs>
      <g filter="url(#flGlow)">
        <path d="M68 8 Q98 42 106 76 Q116 110 92 132 Q70 150 42 140 Q14 128 18 90 Q20 66 38 48 Q38 72 52 74 Q46 42 68 8 Z" fill="url(#flOuter)"/>
        <path d="M66 56 Q88 86 84 114 Q72 134 50 124 Q34 112 42 86 Q50 72 66 56 Z" fill="url(#flInner)"/>
      </g>
    </svg>`,
  },
  {
    id: 'sticker-heart',
    name: 'Ruby 3D Heart',
    category: 'stickers',
    defaultScale: 0.5,
    defaultY: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 120">
      <defs>
        <radialGradient id="ht3d" cx="0.34" cy="0.28" r="0.75">
          <stop offset="0%" stop-color="#FECDD3"/>
          <stop offset="28%" stop-color="#FB7185"/>
          <stop offset="68%" stop-color="#E11D48"/>
          <stop offset="100%" stop-color="#881337"/>
        </radialGradient>
        <filter id="htGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#E11D48" flood-opacity="0.55"/>
        </filter>
      </defs>
      <g filter="url(#htGlow)">
        <path d="M65 106 C20 76 6 48 22 24 C36 6 58 14 65 30 C72 14 94 6 108 24 C124 48 110 76 65 106 Z" fill="url(#ht3d)"/>
        <ellipse cx="42" cy="34" rx="14" ry="8" transform="rotate(-32 42 34)" fill="rgba(255,255,255,0.48)"/>
      </g>
    </svg>`,
  },
  {
    id: 'sticker-bolt',
    name: 'Plasma Bolt',
    category: 'stickers',
    defaultScale: 0.52,
    defaultY: 28,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150">
      <defs>
        <linearGradient id="bltGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="35%" stop-color="#22D3EE"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
        <filter id="bltGlow" x="-25%" y="-20%" width="150%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#00E5FF" flood-opacity="0.75"/>
        </filter>
      </defs>
      <g filter="url(#bltGlow)">
        <polygon points="74,8 16,84 56,84 42,142 104,62 64,62" fill="url(#bltGrad)" stroke="#ECFEFF" stroke-width="3" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  {
    id: 'sticker-vip',
    name: 'Gold VIP Crest',
    category: 'stickers',
    defaultScale: 0.58,
    defaultY: 24,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 168 86">
      <defs>
        <linearGradient id="vipGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="45%" stop-color="#CA8A04"/>
          <stop offset="80%" stop-color="#FACC15"/>
          <stop offset="100%" stop-color="#713F12"/>
        </linearGradient>
        <linearGradient id="vipDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <filter id="vipShad" x="-15%" y="-20%" width="130%" height="145%">
          <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#000" flood-opacity="0.65"/>
        </filter>
      </defs>
      <g filter="url(#vipShad)">
        <rect x="8" y="10" width="152" height="66" rx="33" fill="url(#vipDark)" stroke="url(#vipGold)" stroke-width="6"/>
        <rect x="15" y="17" width="138" height="52" rx="26" fill="none" stroke="rgba(254,240,138,0.32)" stroke-width="1.5"/>
        <text x="84" y="55" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-weight="900" font-size="36" letter-spacing="5" fill="url(#vipGold)">VIP</text>
      </g>
    </svg>`,
  },
  {
    id: 'sticker-100',
    name: '3D 100% Chrome',
    category: 'stickers',
    defaultScale: 0.56,
    defaultY: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 118">
      <defs>
        <linearGradient id="c100" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FDA4AF"/>
          <stop offset="45%" stop-color="#E11D48"/>
          <stop offset="100%" stop-color="#881337"/>
        </linearGradient>
        <filter id="s100" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.6"/>
        </filter>
      </defs>
      <g filter="url(#s100)" transform="rotate(-6 88 59)">
        <text x="88" y="68" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-weight="900" font-size="70" fill="url(#c100)" stroke="#FFFFFF" stroke-width="3.5">100</text>
        <line x1="28" y1="84" x2="148" y2="84" stroke="#FACC15" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="38" y1="98" x2="138" y2="98" stroke="#E11D48" stroke-width="5.5" stroke-linecap="round"/>
      </g>
    </svg>`,
  },
  {
    id: 'sticker-sparkles',
    name: 'Diamond Flare',
    category: 'stickers',
    defaultScale: 0.62,
    defaultY: 26,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
      <defs>
        <radialGradient id="spCore" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="40%" stop-color="#67E8F9"/>
          <stop offset="100%" stop-color="#06B6D4" stop-opacity="0"/>
        </radialGradient>
        <filter id="spGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#00E5FF" flood-opacity="0.8"/>
        </filter>
      </defs>
      <g filter="url(#spGlow)">
        <circle cx="62" cy="60" r="32" fill="url(#spCore)"/>
        <path d="M62 8 L70 50 L112 60 L70 70 L62 112 L54 70 L12 60 L54 50 Z" fill="#FFFFFF"/>
        <path d="M110 76 L115 96 L135 102 L115 108 L110 128 L105 108 L85 102 L105 96 Z" fill="#FEF08A"/>
        <path d="M112 18 L115 30 L127 33 L115 36 L112 48 L109 36 L97 33 L109 30 Z" fill="#67E8F9"/>
      </g>
    </svg>`,
  },
];

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
