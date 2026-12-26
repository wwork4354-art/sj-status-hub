import { NameStyleResult } from '../types/app';

const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';

function mapChars(
  text: string,
  upperMap: string[],
  lowerMap: string[],
  digitMap?: string[],
): string {
  return Array.from(text)
    .map((ch) => {
      const ui = UPPER.indexOf(ch);
      if (ui !== -1 && upperMap[ui]) return upperMap[ui];
      const li = LOWER.indexOf(ch);
      if (li !== -1 && lowerMap[li]) return lowerMap[li];
      if (digitMap) {
        const di = DIGITS.indexOf(ch);
        if (di !== -1 && digitMap[di]) return digitMap[di];
      }
      return ch;
    })
    .join('');
}

function rangeMap(startUpper: number, startLower: number, startDigit?: number) {
  const upper = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(startUpper + i));
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(startLower + i));
  const digits = startDigit
    ? Array.from({ length: 10 }, (_, i) => String.fromCodePoint(startDigit + i))
    : undefined;
  return (text: string) => mapChars(text, upper, lower, digits);
}

// Careful hand-verified maps for blocks that have Unicode holes (Script, Fraktur, Double-Struck, Italic)
const toBoldSerif = rangeMap(0x1d400, 0x1d41a, 0x1d7ce);
const toItalicSerif = (text: string) => {
  const upper = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1d434 + i));
  const lower = Array.from({ length: 26 }, (_, i) =>
    i === 7 ? 'ℎ' : String.fromCodePoint(0x1d44e + i),
  );
  return mapChars(text, upper, lower);
};
const toBoldItalicSerif = rangeMap(0x1d468, 0x1d482);
const toBoldSans = rangeMap(0x1d5d4, 0x1d5ee, 0x1d7ec);
const toItalicSans = rangeMap(0x1d608, 0x1d622);
const toBoldItalicSans = rangeMap(0x1d63c, 0x1d656);
const toBoldScript = rangeMap(0x1d4d0, 0x1d4ea);
const toBoldFraktur = rangeMap(0x1d56c, 0x1d586);
const toMonospace = rangeMap(0x1d670, 0x1d68a, 0x1d7f6);

const toScript = (text: string) => {
  const upper = [
    '𝒜','ℬ','𝒞','𝒟','ℰ','ℱ','𝒢','ℋ','ℐ','𝒥','𝒦','ℒ','ℳ',
    '𝒩','𝒪','𝒫','𝒬','ℛ','𝒮','𝒯','𝒰','𝒱','𝒲','𝒳','𝒴','𝒵',
  ];
  const lower = [
    '𝒶','𝒷','𝒸','𝒹','ℯ','𝒻','ℊ','𝒽','𝒾','𝒿','𝓀','𝓁','𝓂',
    '𝓃','ℴ','𝓅','𝓆','𝓇','𝓈','𝓉','𝓊','𝓋','𝓌','𝓍','𝓎','𝓏',
  ];
  return mapChars(text, upper, lower);
};

const toFraktur = (text: string) => {
  const upper = [
    '𝔄','𝔅','ℭ','𝔇','𝔈','𝔉','𝔊','ℌ','ℑ','𝔍','𝔎','𝔏','𝔐',
    '𝔑','𝔒','𝔓','𝔔','ℜ','𝔖','𝔗','𝔘','𝔙','𝔚','𝔛','𝔜','ℨ',
  ];
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1d51e + i));
  return mapChars(text, upper, lower);
};

const toDoubleStruck = (text: string) => {
  const upper = [
    '𝔸','𝔹','ℂ','𝔻','𝔼','𝔽','𝔾','ℍ','𝕀','𝕁','𝕂','𝕃','𝕄',
    'ℕ','𝕆','ℙ','ℚ','ℝ','𝕊','𝕋','𝕌','𝕍','𝕎','𝕏','𝕐','ℤ',
  ];
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1d552 + i));
  const digits = Array.from({ length: 10 }, (_, i) => String.fromCodePoint(0x1d7d8 + i));
  return mapChars(text, upper, lower, digits);
};

const toSmallCaps = (text: string) => {
  const small = [
    'ᴀ','ʙ','ᴄ','ᴅ','ᴇ','ғ','ɢ','ʜ','ɪ','ᴊ','ᴋ','ʟ','ᴍ',
    'ɴ','ᴏ','ᴘ','ǫ','ʀ','s','ᴛ','ᴜ','ᴠ','ᴡ','x','ʏ','ᴢ',
  ];
  return mapChars(text, small, small);
};

const toBubble = (text: string) => {
  const upper = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x24b6 + i));
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x24d0 + i));
  const digits = ['⓪','①','②','③','④','⑤','⑥','⑦','⑧','⑨'];
  return mapChars(text, upper, lower, digits);
};

const toBubbleFilled = (text: string) => {
  const chars = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1f150 + i));
  const digits = ['⓿','❶','❷','❸','❹','❺','❻','❼','❽','❾'];
  return mapChars(text, chars, chars, digits);
};

const toSquare = (text: string) => {
  const chars = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1f130 + i));
  return mapChars(text, chars, chars);
};

const toSquareFilled = (text: string) => {
  const chars = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1f170 + i));
  return mapChars(text, chars, chars);
};

const toFullwidth = (text: string) => {
  const upper = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0xff21 + i));
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0xff41 + i));
  const digits = Array.from({ length: 10 }, (_, i) => String.fromCodePoint(0xff10 + i));
  return mapChars(text, upper, lower, digits);
};

const toParenthesized = (text: string) => {
  const upper = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x1f110 + i));
  const lower = Array.from({ length: 26 }, (_, i) => String.fromCodePoint(0x249c + i));
  return mapChars(text, upper, lower);
};

const toStrikethrough = (text: string) =>
  Array.from(text)
    .map((c) => (c === ' ' ? ' ' : c + '\u0336'))
    .join('');

const toUnderline = (text: string) =>
  Array.from(text)
    .map((c) => (c === ' ' ? ' ' : c + '\u0332'))
    .join('');

const toSlashThrough = (text: string) =>
  Array.from(text)
    .map((c) => (c === ' ' ? ' ' : c + '\u0337'))
    .join('');

const toDoubleUnderline = (text: string) =>
  Array.from(text)
    .map((c) => (c === ' ' ? ' ' : c + '\u0333'))
    .join('');

const toSpacedDots = (text: string) =>
  Array.from(text)
    .filter((c) => c !== ' ')
    .join('•');

const toDesiStylish = (text: string) => {
  const upper = [
    '丹','乃','匚','刀','巳','下','呂','卄','工','丿','长','乚','爪',
    '几','口','尸','甲','尺','丂','丁','凵','リ','山','乂','丫','乙',
  ];
  const lower = upper;
  return mapChars(text, upper, lower);
};

const toThaiStyle = (text: string) => {
  const chars = [
    'ค','๒','ς','๔','є','Ŧ','ﻮ','ђ','เ','ן','к','ɭ','๓',
    'ภ','๏','ק','ợ','г','ร','Շ','ย','ש','ฬ','א','ץ','չ',
  ];
  return mapChars(text, chars, chars);
};

const toCurrencyStyle = (text: string) => {
  const chars = [
    '₳','฿','₵','Đ','Ɇ','₣','₲','Ⱨ','ł','J','₭','Ⱡ','₥',
    '₦','Ø','₱','Q','Ɽ','₴','₮','Ʉ','V','₩','Ӿ','Ɏ','Ⱬ',
  ];
  return mapChars(text, chars, chars);
};

const toNordicRunes = (text: string) => {
  const chars = [
    'ᛅ','ᛒ','ᚲ','ᛞ','ᛖ','ᚠ','ᚷ','ᚺ','ᛁ','ᛃ','ᚲ','ᛚ','ᛗ',
    'ᚾ','ᛟ','ᛈ','ᚹ','ᚱ','ᛋ','ᛏ','ᚢ','ᚡ','ᚹ','ᛪ','ᛦ','ᛉ',
  ];
  return mapChars(text, chars, chars);
};

const toGreekStyled = (text: string) => {
  const chars = [
    'α','в','¢','∂','є','ƒ','g','н','ι','נ','к','ℓ','м',
    'η','σ','ρ','q','я','ѕ','т','υ','ν','ω','χ','у','z',
  ];
  return mapChars(text, chars, chars);
};

const toReversedGlow = (text: string) => {
  const chars = [
    'Д','Ɓ','Ͼ','Đ','Є','Ƒ','Ɠ','Ħ','Ĩ','Ĵ','Ҡ','Ł','Ӎ',
    'Ɲ','Ø','Ƥ','Q','Ɍ','Ş','Ƭ','Ů','Ѵ','Ŵ','Ӿ','¥','Ƶ',
  ];
  return mapChars(text, chars, chars);
};

export const QUICK_SYMBOLS = [
  '么', '乡', 'ツ', '〆', '亗', '王', '♛', '♚', '★', '⚡', '×', '༄', '᭄', '꧁', '꧂', '❖', '†', '♡', '『', '』',
];

export const BIO_FONT_OPTIONS = [
  { id: 'normal', label: 'Normal', transform: (s: string) => s },
  { id: 'bold-sans', label: 'Bold Sans', transform: toBoldSans },
  { id: 'bold-script', label: 'Royal Script', transform: toBoldScript },
  { id: 'small-caps', label: 'Small Caps', transform: toSmallCaps },
  { id: 'bold-fraktur', label: 'Gothic', transform: toBoldFraktur },
  { id: 'double', label: 'Outline', transform: toDoubleStruck },
  { id: 'italic-bold', label: 'Bold Italic', transform: toBoldItalicSerif },
  { id: 'mono', label: 'Typewriter', transform: toMonospace },
];

export function generateStylishNames(rawInput: string): NameStyleResult[] {
  const clean = rawInput.trim() || 'Jatt';

  return [
    // Fancy Unicode Fonts (16 styles)
    { id: 'bold-fraktur', label: 'Gothic Bold', category: 'fonts', value: toBoldFraktur(clean) },
    { id: 'bold-script', label: 'Royal Cursive', category: 'fonts', value: toBoldScript(clean) },
    { id: 'double-struck', label: 'Double Outline', category: 'fonts', value: toDoubleStruck(clean) },
    { id: 'small-caps', label: 'Clean Small Caps', category: 'fonts', value: toSmallCaps(clean) },
    { id: 'bold-sans', label: 'Bold Sans', category: 'fonts', value: toBoldSans(clean) },
    { id: 'bold-italic-serif', label: 'Bold Italic', category: 'fonts', value: toBoldItalicSerif(clean) },
    { id: 'fraktur-classic', label: 'Old English', category: 'fonts', value: toFraktur(clean) },
    { id: 'script-classic', label: 'Signature Script', category: 'fonts', value: toScript(clean) },
    { id: 'bubble-open', label: 'Circle Outline', category: 'fonts', value: toBubble(clean) },
    { id: 'bubble-dark', label: 'Dark Bubble', category: 'fonts', value: toBubbleFilled(clean) },
    { id: 'square-box', label: 'Square Box', category: 'fonts', value: toSquare(clean) },
    { id: 'square-solid', label: 'Solid Block', category: 'fonts', value: toSquareFilled(clean) },
    { id: 'fullwidth', label: 'Wide Aesthetic', category: 'fonts', value: toFullwidth(clean) },
    { id: 'currency-neon', label: 'Cyber Currency', category: 'fonts', value: toCurrencyStyle(clean) },
    { id: 'greek-mix', label: 'Sleek Mix', category: 'fonts', value: toGreekStyled(clean) },
    { id: 'monospace', label: 'Monospace', category: 'fonts', value: toMonospace(clean) },
    { id: 'italic-sans', label: 'Slanted Sans', category: 'fonts', value: toItalicSans(clean) },
    { id: 'bold-italic-sans', label: 'Bold Slant', category: 'fonts', value: toBoldItalicSans(clean) },
    { id: 'bold-serif', label: 'Classic Bold', category: 'fonts', value: toBoldSerif(clean) },
    { id: 'italic-serif', label: 'Poetic Italic', category: 'fonts', value: toItalicSerif(clean) },
    { id: 'parenthesized', label: 'Bracketed', category: 'fonts', value: toParenthesized(clean) },

    // PUBG / Gaming (8 styles)
    { id: 'pubg-pro', label: 'PUBG Conqueror', category: 'gaming', value: `亗 ${toBoldSans(clean)} 亗` },
    { id: 'pubg-clan', label: 'Clan Leader', category: 'gaming', value: `么${toBoldFraktur(clean)}乡` },
    { id: 'pubg-sniper', label: 'Headshot X', category: 'gaming', value: `〆${toCurrencyStyle(clean)}×͜×` },
    { id: 'pubg-killer', label: 'Thunder Pro', category: 'gaming', value: `⚡${toReversedGlow(clean)} ツ` },
    { id: 'pubg-op', label: 'OP Esports', category: 'gaming', value: `『${toSmallCaps(clean)}』么` },
    { id: 'pubg-shadow', label: 'Shadow Blade', category: 'gaming', value: `༄ᶦᶰᵈ᭄${toBoldScript(clean)}࿐` },
    { id: 'pubg-ninja', label: 'Katana Ninja', category: 'gaming', value: `▄︻┻═┳一 ${toBoldSans(clean)}` },
    { id: 'pubg-desi', label: 'Samurai Brush', category: 'gaming', value: `乡 ${toDesiStylish(clean)} 乡` },

    // TikTok / VIP (6 styles)
    { id: 'tt-verified', label: 'TikTok VIP', category: 'tiktok', value: `꧁${toBoldScript(clean)}꧂` },
    { id: 'tt-star', label: 'Neon Star', category: 'tiktok', value: `★彡 ${toDoubleStruck(clean)} 彡★` },
    { id: 'tt-heart', label: 'Trendy Aesthetic', category: 'tiktok', value: `♡ ${toScript(clean)} ♡` },
    { id: 'tt-official', label: 'Official Tag', category: 'tiktok', value: `°•${toSmallCaps(clean)}•°ツ` },
    { id: 'tt-thai', label: 'Smooth Swirl', category: 'tiktok', value: `『${toThaiStyle(clean)}』` },
    { id: 'tt-spark', label: 'Minimal Luxe', category: 'tiktok', value: `✦ ${toSpacedDots(clean.toUpperCase())} ✦` },

    // Decorated (5 styles)
    { id: 'dec-strike', label: 'Strike Line', category: 'decorated', value: toStrikethrough(clean) },
    { id: 'dec-under', label: 'Underline', category: 'decorated', value: toUnderline(clean) },
    { id: 'dec-double-under', label: 'Double Underline', category: 'decorated', value: toDoubleUnderline(clean) },
    { id: 'dec-slash', label: 'Slash Cut', category: 'decorated', value: toSlashThrough(clean) },
    { id: 'dec-wings', label: 'Angel Wings', category: 'decorated', value: `꧁༺ ${toBoldFraktur(clean)} ༻꧂` },

    // Royal & Crown (5 styles)
    { id: 'royal-king', label: 'King Crown', category: 'royal', value: `♛ ${toBoldFraktur(clean)} ♛` },
    { id: 'royal-badshah', label: 'Badshah Edition', category: 'royal', value: `王 ${toBoldSerif(clean)} 王` },
    { id: 'royal-sardar', label: 'Royal Crest', category: 'royal', value: `❖ ♚ ${toBoldScript(clean)} ♚ ❖` },
    { id: 'royal-runes', label: 'Nordic Warrior', category: 'royal', value: `ᛟ ${toNordicRunes(clean)} ᛟ` },
    { id: 'royal-emperor', label: 'Emperor Frame', category: 'royal', value: `『♛』 ${toDoubleStruck(clean)} 『♛』` },
  ];
}
