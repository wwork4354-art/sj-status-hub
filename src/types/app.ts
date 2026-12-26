export type TabId = 'names' | 'status' | 'bio' | 'poster' | 'dp';

export type UiLanguage = 'en' | 'roman' | 'ur';

export type BaseStatusCategory =
  | 'islamic'
  | 'attitude'
  | 'sad'
  | 'friendship'
  | 'love'
  | 'jatt'
  | 'salam';

export type StatusCategory = 'all' | BaseStatusCategory | 'custom' | 'saved';

export type StatusLangFilter = 'both' | 'ur' | 'roman';

export interface StatusItem {
  id: string;
  category: BaseStatusCategory;
  urdu: string;
  roman: string;
  poet?: string;
  isCustom?: boolean;
}

export type BioCategory = 'all' | 'attitude' | 'royal' | 'islamic' | 'gaming' | 'minimal' | 'aesthetic' | 'saved';

export interface BioTemplate {
  id: string;
  title: string;
  category: Exclude<BioCategory, 'all' | 'saved'>;
  platform: 'TikTok' | 'Instagram' | 'Both';
  text: string;
}

export type NameCategory = 'all' | 'fonts' | 'gaming' | 'tiktok' | 'decorated' | 'royal' | 'saved';

export interface NameStyleResult {
  id: string;
  label: string;
  category: Exclude<NameCategory, 'all' | 'saved'>;
  value: string;
}

export type DPBorderCategory = 'neon' | 'fire' | 'royal' | 'rainbow';

export type DPBorderId =
  | 'cyan'
  | 'emerald'
  | 'magenta'
  | 'cobalt'
  | 'acid-lime'
  | 'rose-quartz'
  | 'crimson'
  | 'violet'
  | 'ice'
  | 'dual-cyber'
  | 'dashed'
  | 'fire-blaze'
  | 'solar-inferno'
  | 'lightning-blue'
  | 'lightning-gold'
  | 'plasma-storm'
  | 'emerald-spark'
  | 'gold'
  | 'double-gold'
  | 'royal-filigree'
  | 'diamond-luxe'
  | 'bronze-crest'
  | 'platinum-halo'
  | 'rainbow-shimmer'
  | 'prism-aura'
  | 'aurora'
  | 'cosmic-nebula'
  | 'sunset'
  | 'none';

export type DPBorderStyle =
  | 'solid'
  | 'gradient'
  | 'dashed'
  | 'double'
  | 'triple'
  | 'fire'
  | 'lightning'
  | 'rainbow'
  | 'royal-filigree'
  | 'beaded'
  | 'none';

export interface DPBorderPreset {
  id: DPBorderId;
  name: string;
  category: DPBorderCategory;
  colors: string[];
  glowColor: string;
  style: DPBorderStyle;
  animated?: boolean;
}

export type AccessoryCategory = 'sunglasses' | 'crowns' | 'turbans' | 'hair' | 'beards' | 'stickers';

export interface AccessoryTemplate {
  id: string;
  name: string;
  category: AccessoryCategory;
  svg: string;
  defaultScale: number;
  defaultY: number; // 0..100 percent of canvas height
}

export interface PlacedAccessory {
  uid: string;
  templateId: string;
  x: number; // 0..100 percent of canvas width
  y: number; // 0..100 percent of canvas height
  scale: number; // relative multiplier (e.g. 0.4 to 2.2)
  rotation: number; // degrees -180..180
  flipX: boolean;
}

export interface DPFilterState {
  presetId: string;
  brightness: number; // 50..160
  contrast: number; // 50..160
  saturation: number; // 0..200
  sepia: number; // 0..100
  neonTint: number; // 0..100
}

export interface DPAnimationState {
  rotatingRing: boolean;
  hearts: boolean;
  sparkles: boolean;
  fire: boolean;
  speed: number; // 0.5..2.0
}
