import { DPBorderPreset } from '../types/app';

export const DP_BORDER_PRESETS: DPBorderPreset[] = [
  {
    id: 'cyan',
    name: 'Neon Cyan',
    colors: ['#00E5FF', '#00B4D8'],
    glowColor: '#00E5FF',
    style: 'solid',
  },
  {
    id: 'emerald',
    name: 'Electric Mint',
    colors: ['#10F5A0', '#00C896'],
    glowColor: '#10F5A0',
    style: 'solid',
  },
  {
    id: 'gold',
    name: 'Royal Gold',
    colors: ['#FFD166', '#FFB703'],
    glowColor: '#FFB703',
    style: 'gradient',
  },
  {
    id: 'dual-cyber',
    name: 'Cyan & Gold',
    colors: ['#00E5FF', '#FFB703', '#00E5FF'],
    glowColor: '#00E5FF',
    style: 'gradient',
  },
  {
    id: 'sunset',
    name: 'Solar Flare',
    colors: ['#FF4D6D', '#FF9F1C', '#FFD166'],
    glowColor: '#FF7B00',
    style: 'gradient',
  },
  {
    id: 'crimson',
    name: 'Crimson Pulse',
    colors: ['#FF2A54', '#C9184A'],
    glowColor: '#FF2A54',
    style: 'solid',
  },
  {
    id: 'violet',
    name: 'Ultra Violet',
    colors: ['#A855F7', '#00E5FF', '#A855F7'],
    glowColor: '#A855F7',
    style: 'gradient',
  },
  {
    id: 'ice',
    name: 'Ice White',
    colors: ['#FFFFFF', '#94A3B8'],
    glowColor: '#E2E8F0',
    style: 'gradient',
  },
  {
    id: 'dashed',
    name: 'Cyber Orbit',
    colors: ['#00E5FF', '#10F5A0'],
    glowColor: '#00E5FF',
    style: 'dashed',
  },
  {
    id: 'double-gold',
    name: 'Double Crown',
    colors: ['#FFB703', '#FFE08A'],
    glowColor: '#FFB703',
    style: 'double',
  },
  {
    id: 'none',
    name: 'No Ring',
    colors: ['transparent'],
    glowColor: 'transparent',
    style: 'none',
  },
];

export const DP_TEXT_COLORS = [
  { id: 'white', label: 'White', value: '#FFFFFF' },
  { id: 'cyan', label: 'Cyan', value: '#00E5FF' },
  { id: 'gold', label: 'Gold', value: '#FFD166' },
  { id: 'emerald', label: 'Mint', value: '#10F5A0' },
  { id: 'coral', label: 'Crimson', value: '#FF4D6D' },
  { id: 'sky', label: 'Ice', value: '#BAE6FD' },
];

export const DP_FONT_CHOICES = [
  { id: 'outfit', label: 'Outfit Bold', family: '"Outfit", sans-serif', weight: '700', isUrdu: false },
  { id: 'urdu', label: 'Nastaliq Urdu', family: '"Noto Nastaliq Urdu", serif', weight: '700', isUrdu: true },
  { id: 'jakarta', label: 'Clean Sans', family: '"Plus Jakarta Sans", sans-serif', weight: '700', isUrdu: false },
  { id: 'serif', label: 'Royal Serif', family: 'Georgia, "Times New Roman", serif', weight: '700', isUrdu: false },
];

export const DP_SAMPLE_BACKGROUNDS = [
  {
    id: 'portrait',
    label: 'Studio Portrait',
    src: '/src/assets/images/sample_dp_portrait_1798295943871.jpg',
  },
  {
    id: 'royal-bg',
    label: 'Obsidian Rays',
    src: '/src/assets/images/dp_bg_royal_1798295941864.jpg',
  },
  {
    id: 'crown-icon',
    label: 'Crown Emblem',
    src: '/src/assets/images/jatt_app_icon_1798295943534.jpg',
  },
];
