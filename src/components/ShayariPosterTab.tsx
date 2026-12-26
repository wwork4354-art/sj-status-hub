import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Crown,
  Download,
  Flower2,
  Heart,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
  Upload,
} from 'lucide-react';
import { UiLanguage } from '../types/app';
import { containsUrdu, drawCrownEmblem } from '../utils/dpTextLayout';
import { exportCanvasPng } from '../utils/dpExport';

interface ShayariPosterTabProps {
  uiLang: UiLanguage;
  incomingText?: string;
  incomingAuthor?: string;
  onConsumeIncoming?: () => void;
}

const POSTER_SIZE = 1080;

type BgMode = 'gradient' | 'solid' | 'photo';
type FrameStyle = 'none' | 'gold-corner' | 'neon-double' | 'minimal' | 'diamond';
type TextAlignMode = 'center' | 'right' | 'left';
type StickerId = 'hearts' | 'flowers' | 'crown' | 'sparkles';

interface SolidPreset {
  id: string;
  label: string;
  color: string;
  isLight?: boolean;
}

interface GradientPreset {
  id: string;
  label: string;
  stops: [string, string, string?];
  angleDeg: number;
}

const SOLID_PRESETS: SolidPreset[] = [
  { id: 'obsidian', label: 'Obsidian', color: '#07090E' },
  { id: 'midnight', label: 'Midnight', color: '#0B132B' },
  { id: 'maroon', label: 'Royal Maroon', color: '#3B0A16' },
  { id: 'emerald', label: 'Deep Forest', color: '#052E22' },
  { id: 'plum', label: 'Royal Plum', color: '#240B36' },
  { id: 'charcoal', label: 'Charcoal', color: '#1A1F2B' },
  { id: 'cream', label: 'Warm Paper', color: '#F5EFE0', isLight: true },
  { id: 'white', label: 'Pure White', color: '#FFFFFF', isLight: true },
];

const GRADIENT_PRESETS: GradientPreset[] = [
  { id: 'cyber-cyan', label: 'Cyber Cyan', stops: ['#04070D', '#0B253A', '#00566B'], angleDeg: 135 },
  { id: 'royal-gold', label: 'Royal Gold', stops: ['#07090E', '#1F1A10', '#4A3408'], angleDeg: 145 },
  { id: 'sunset-fire', label: 'Sunset Fire', stops: ['#1A0610', '#5A1128', '#B83B1D'], angleDeg: 130 },
  { id: 'emerald-night', label: 'Emerald Night', stops: ['#040E0C', '#073B30', '#0F6B50'], angleDeg: 140 },
  { id: 'mystic-violet', label: 'Mystic Neon', stops: ['#09061A', '#2A0E4A', '#0B4D6B'], angleDeg: 135 },
  { id: 'rose-velvet', label: 'Rose Velvet', stops: ['#14050D', '#4A102A', '#8C1D4B'], angleDeg: 135 },
  { id: 'indigo-dusk', label: 'Indigo Dusk', stops: ['#050814', '#162147', '#2D3A72'], angleDeg: 150 },
  { id: 'crimson-noir', label: 'Crimson Noir', stops: ['#050507', '#2E090D', '#6E111B'], angleDeg: 135 },
];

const POSTER_COLORS = [
  { id: 'white', label: 'White', value: '#FFFFFF' },
  { id: 'gold', label: 'Gold', value: '#FFD166' },
  { id: 'cyan', label: 'Cyan', value: '#00E5FF' },
  { id: 'mint', label: 'Mint', value: '#10F5A0' },
  { id: 'rose', label: 'Rose', value: '#FF758F' },
  { id: 'ink', label: 'Black', value: '#0F172A' },
];

const POSTER_FONTS = [
  { id: 'urdu', label: 'Nastaliq Urdu', family: '"Noto Nastaliq Urdu", "Noto Sans Arabic", serif', weight: '700', isUrdu: true },
  { id: 'outfit', label: 'Outfit Bold', family: '"Outfit", sans-serif', weight: '700', isUrdu: false },
  { id: 'jakarta', label: 'Clean Sans', family: '"Plus Jakarta Sans", sans-serif', weight: '600', isUrdu: false },
  { id: 'serif', label: 'Classic Serif', family: 'Georgia, "Times New Roman", serif', weight: '700', isUrdu: false },
];

const FRAME_STYLES: { id: FrameStyle; label: string }[] = [
  { id: 'gold-corner', label: 'Gold Corners' },
  { id: 'neon-double', label: 'Neon Border' },
  { id: 'minimal', label: 'Hairline' },
  { id: 'diamond', label: 'Royal Diamond' },
  { id: 'none', label: 'No Frame' },
];

function wrapPosterLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rotRad: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotRad);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 74);
  ctx.lineTo(0, 0);
  ctx.lineTo(74, 0);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(14, 52);
  ctx.lineTo(14, 14);
  ctx.lineTo(52, 14);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRoseFlower(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.42, size * 0.24, size * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPosterHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.65, -s * 0.15, -s * 0.55, -s * 0.85, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 0.55, -s * 0.85, s * 0.65, -s * 0.15, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkleStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  const inner = r * 0.26;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(inner, -inner);
  ctx.lineTo(r, 0);
  ctx.lineTo(inner, inner);
  ctx.lineTo(0, r);
  ctx.lineTo(-inner, inner);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-inner, -inner);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const ShayariPosterTab: React.FC<ShayariPosterTabProps> = ({
  uiLang,
  incomingText,
  incomingAuthor,
  onConsumeIncoming,
}) => {
  const isRtl = uiLang === 'ur';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const photoImgRef = useRef<HTMLImageElement | null>(null);

  const [poetryText, setPoetryText] = useState(
    'ہماری خاموشی کو کمزوری مت سمجھنا،\nطوفان سے پہلے سمندر بھی خاموش ہوتا ہے۔',
  );
  const [authorText, setAuthorText] = useState('SJ Status Hub');
  const [bgMode, setBgMode] = useState<BgMode>('gradient');
  const [solidId, setSolidId] = useState('obsidian');
  const [gradientId, setGradientId] = useState('royal-gold');
  const [photoSrc, setPhotoSrc] = useState<string>('');
  const [photoVersion, setPhotoVersion] = useState(0);
  const [photoDim, setPhotoDim] = useState(55);
  const [fontId, setFontId] = useState('urdu');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [textSize, setTextSize] = useState(64);
  const [lineSpacing, setLineSpacing] = useState(1.85);
  const [textAlign, setTextAlign] = useState<TextAlignMode>('center');
  const [textGlow, setTextGlow] = useState(true);
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('gold-corner');
  const [activeStickers, setActiveStickers] = useState<StickerId[]>(['crown', 'sparkles']);
  const [downloadedFlash, setDownloadedFlash] = useState(false);

  // Accept shayari sent straight from Status & Poetry Hub
  useEffect(() => {
    if (incomingText) {
      setPoetryText(incomingText);
      const isUrdu = containsUrdu(incomingText);
      setFontId(isUrdu ? 'urdu' : 'outfit');
      setLineSpacing(isUrdu ? 1.85 : 1.38);
      setTextSize(isUrdu ? 62 : 58);
      if (incomingAuthor !== undefined) {
        setAuthorText(incomingAuthor || 'SJ Status Hub');
      }
      onConsumeIncoming?.();
    }
  }, [incomingText, incomingAuthor, onConsumeIncoming]);

  useEffect(() => {
    if (!photoSrc) {
      photoImgRef.current = null;
      return;
    }
    const img = new Image();
    img.onload = () => {
      photoImgRef.current = img;
      setPhotoVersion((v) => v + 1);
    };
    img.src = photoSrc;
  }, [photoSrc]);

  const toggleSticker = (id: StickerId) => {
    setActiveStickers((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const renderPoster = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const S = POSTER_SIZE;
    const cx = S / 2;
    const cy = S / 2;

    ctx.clearRect(0, 0, S, S);

    // 1. Background Layer
    if (bgMode === 'solid') {
      const solid = SOLID_PRESETS.find((s) => s.id === solidId) ?? SOLID_PRESETS[0];
      ctx.fillStyle = solid.color;
      ctx.fillRect(0, 0, S, S);
    } else if (bgMode === 'gradient') {
      const gradPreset = GRADIENT_PRESETS.find((g) => g.id === gradientId) ?? GRADIENT_PRESETS[0];
      const rad = (gradPreset.angleDeg * Math.PI) / 180;
      const dx = Math.cos(rad) * (S * 0.72);
      const dy = Math.sin(rad) * (S * 0.72);
      const g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
      g.addColorStop(0, gradPreset.stops[0]);
      if (gradPreset.stops[2]) {
        g.addColorStop(0.55, gradPreset.stops[1]);
        g.addColorStop(1, gradPreset.stops[2]);
      } else {
        g.addColorStop(1, gradPreset.stops[1]);
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);

      // Subtle atmospheric center radial light
      const halo = ctx.createRadialGradient(cx, cy * 0.9, 60, cx, cy, S * 0.65);
      halo.addColorStop(0, 'rgba(255,255,255,0.08)');
      halo.addColorStop(1, 'rgba(0,0,0,0.28)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, S, S);
    } else if (bgMode === 'photo') {
      ctx.fillStyle = '#07090E';
      ctx.fillRect(0, 0, S, S);
      const img = photoImgRef.current;
      if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const scale = Math.max(S / img.naturalWidth, S / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (S - dw) / 2, (S - dh) / 2, dw, dh);
      }
      // Adjustable dark scrim so poetry pops crisply over any photo
      ctx.fillStyle = `rgba(7, 9, 14, ${photoDim / 100})`;
      ctx.fillRect(0, 0, S, S);
    }

    // 2. Decorative Frame Layer
    const accentColor = textColor === '#0F172A' ? '#B45309' : textColor === '#FFFFFF' ? '#FFD166' : textColor;
    if (frameStyle === 'gold-corner') {
      const m = 64;
      drawCornerFlourish(ctx, m, m, 0, '#FFD166');
      drawCornerFlourish(ctx, S - m, m, Math.PI / 2, '#FFD166');
      drawCornerFlourish(ctx, S - m, S - m, Math.PI, '#FFD166');
      drawCornerFlourish(ctx, m, S - m, -Math.PI / 2, '#FFD166');
    } else if (frameStyle === 'neon-double') {
      ctx.save();
      ctx.strokeStyle = '#00E5FF';
      ctx.shadowColor = '#00E5FF';
      ctx.shadowBlur = 22;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(54, 54, S - 108, S - 108, 36);
      ctx.stroke();

      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#FFD166';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(74, 74, S - 148, S - 148, 24);
      ctx.stroke();
      ctx.restore();
    } else if (frameStyle === 'minimal') {
      ctx.save();
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 3;
      ctx.strokeRect(72, 72, S - 144, S - 144);
      ctx.restore();
    } else if (frameStyle === 'diamond') {
      ctx.save();
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 3.5;
      ctx.strokeRect(64, 64, S - 128, S - 128);
      // Top & bottom center diamond ornaments
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.95;
      [
        [cx, 64],
        [cx, S - 64],
        [64, cy],
        [S - 64, cy],
      ].forEach(([dx, dy]) => {
        ctx.save();
        ctx.translate(dx, dy);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-10, -10, 20, 20);
        ctx.restore();
      });
      ctx.restore();
    }

    // 3. Decorative Stickers Layer
    if (activeStickers.includes('crown')) {
      drawCrownEmblem(ctx, cx, 198, 96, '#FFD166');
    }
    if (activeStickers.includes('sparkles')) {
      drawSparkleStar(ctx, 185, 220, 26, '#00E5FF');
      drawSparkleStar(ctx, S - 190, 240, 20, '#FFD166');
      drawSparkleStar(ctx, 210, S - 210, 18, '#FFFFFF');
      drawSparkleStar(ctx, S - 195, S - 205, 24, '#00E5FF');
    }
    if (activeStickers.includes('hearts')) {
      drawPosterHeart(ctx, 190, S - 170, 32, '#FF4D6D');
      drawPosterHeart(ctx, S - 190, S - 170, 32, '#FF4D6D');
    }
    if (activeStickers.includes('flowers')) {
      drawRoseFlower(ctx, 165, 165, 38, '#FF4D6D');
      drawRoseFlower(ctx, S - 165, S - 165, 38, '#FF4D6D');
    }

    // 4. Poetry Text with Safe Margin Auto-Wrap
    const fontSpec = POSTER_FONTS.find((f) => f.id === fontId) ?? POSTER_FONTS[0];
    const isUrdu = fontSpec.isUrdu || containsUrdu(poetryText);
    const actualFamily = isUrdu
      ? '"Noto Nastaliq Urdu", "Noto Sans Arabic", serif'
      : fontSpec.family;

    const cleanPoetry = poetryText.trim();
    const maxTextWidth = S - 260;

    if (cleanPoetry) {
      const paragraphs = cleanPoetry.split(/\r?\n/);
      let chosenSize = textSize;
      let finalLines: string[] = [];

      // Auto-shrink smoothly if poetry overflows vertical poster space
      for (let sz = textSize; sz >= 28; sz -= 2) {
        ctx.font = `${fontSpec.weight} ${sz}px ${actualFamily}`;
        const wrapped: string[] = [];
        for (const p of paragraphs) {
          if (!p.trim()) {
            wrapped.push('');
          } else {
            wrapped.push(...wrapPosterLine(ctx, p, maxTextWidth));
          }
        }
        const totalH = wrapped.length * sz * lineSpacing;
        if (totalH <= S - 420 || sz <= 28) {
          chosenSize = sz;
          finalLines = wrapped;
          break;
        }
      }

      ctx.save();
      ctx.font = `${fontSpec.weight} ${chosenSize}px ${actualFamily}`;
      ctx.textBaseline = 'middle';
      ctx.direction = isUrdu ? 'rtl' : 'ltr';
      ctx.textAlign = textAlign;
      const anchorX =
        textAlign === 'center' ? cx : textAlign === 'right' ? S - 135 : 135;

      const lineH = chosenSize * lineSpacing;
      const blockH = (finalLines.length - 1) * lineH;
      const baseCenterY = activeStickers.includes('crown') ? cy + 28 : cy - 12;
      const startY = baseCenterY - blockH / 2;

      if (textGlow) {
        ctx.shadowColor =
          textColor === '#FFFFFF'
            ? '#00E5FF'
            : textColor === '#0F172A'
              ? 'rgba(0,0,0,0.2)'
              : textColor;
        ctx.shadowBlur = textColor === '#0F172A' ? 8 : 26;
      }

      ctx.fillStyle = textColor;
      finalLines.forEach((line, idx) => {
        if (line) {
          ctx.fillText(line, anchorX, startY + idx * lineH);
        }
      });
      ctx.restore();
    }

    // 5. Optional Author / Signature Line
    const cleanAuthor = authorText.trim();
    if (cleanAuthor) {
      ctx.save();
      ctx.font = '600 30px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = textColor === '#0F172A' ? '#475569' : '#FFD166';
      ctx.globalAlpha = 0.9;
      ctx.fillText(`— ${cleanAuthor} —`, cx, S - 140);
      ctx.restore();
    }
  }, [
    activeStickers,
    authorText,
    bgMode,
    fontId,
    frameStyle,
    gradientId,
    lineSpacing,
    photoDim,
    photoVersion,
    poetryText,
    solidId,
    textAlign,
    textColor,
    textGlow,
    textSize,
  ]);

  useEffect(() => {
    let active = true;
    const draw = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with loaded fonts
      }
      if (active) renderPoster();
    };
    draw();
    return () => {
      active = false;
    };
  }, [renderPoster]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSrc(reader.result);
        setBgMode('photo');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      await document.fonts.ready;
    } catch {
      // Ignore
    }
    renderPoster();
    exportCanvasPng(canvas, authorText || 'shayari-poster');
    setDownloadedFlash(true);
    window.setTimeout(() => setDownloadedFlash(false), 1800);
  };

  const handleReset = () => {
    setPoetryText('ہماری خاموشی کو کمزوری مت سمجھنا،\nطوفان سے پہلے سمندر بھی خاموش ہوتا ہے۔');
    setAuthorText('SJ Status Hub');
    setBgMode('gradient');
    setGradientId('royal-gold');
    setFontId('urdu');
    setTextColor('#FFFFFF');
    setTextSize(64);
    setLineSpacing(1.85);
    setTextAlign('center');
    setTextGlow(true);
    setFrameStyle('gold-corner');
    setActiveStickers(['crown', 'sparkles']);
  };

  return (
    <section className="animate-panel-in space-y-6">
      {/* Header Banner */}
      <div className={`rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 ${isRtl ? 'text-right' : 'text-left'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shayari Image Maker
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-400">
              Design 1080×1080 HD Urdu &amp; English poetry posters with custom colors, neon gradients, uploaded photos, decorative frames, and stickers.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090E] px-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Live 1080x1080 Poster Canvas */}
        <div className="flex flex-col items-center rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:sticky lg:top-20 lg:col-span-5">
          <div className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-2xl border border-slate-800 bg-[#07090E] shadow-2xl">
            <canvas
              ref={canvasRef}
              width={POSTER_SIZE}
              height={POSTER_SIZE}
              className="h-full w-full"
              aria-label="Shayari Poster Preview Canvas"
            />
          </div>

          <p className="mt-2.5 text-xs text-slate-400">
            1080 × 1080 HD Square Poster · Ready for WhatsApp, Insta &amp; TikTok
          </p>

          <button
            type="button"
            onClick={handleDownload}
            className={`mt-4 inline-flex h-12 w-full max-w-[400px] items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer ${
              downloadedFlash
                ? 'bg-[#10F5A0] text-[#07090E]'
                : 'bg-[#00E5FF] text-[#07090E] shadow-[0_0_20px_rgba(0,229,255,0.28)] hover:bg-[#38EAFF]'
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{downloadedFlash ? 'Poster PNG Downloaded ✓' : 'Download HD Poster PNG'}</span>
          </button>
        </div>

        {/* Right: Controls Panel */}
        <div className="space-y-5 rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:col-span-7">
          {/* 1. Poetry & Author Inputs */}
          <div className="space-y-3">
            <label htmlFor="poster-poetry-input" className="block text-sm font-semibold text-white">
              Poetry Text (Urdu or English)
            </label>
            <textarea
              id="poster-poetry-input"
              dir="auto"
              rows={3}
              value={poetryText}
              onChange={(e) => setPoetryText(e.target.value)}
              placeholder="Write or paste Urdu / Roman English shayari..."
              className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#07090E] px-4 py-3 text-base leading-relaxed text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20"
            />
            <input
              type="text"
              maxLength={40}
              value={authorText}
              onChange={(e) => setAuthorText(e.target.value)}
              placeholder="Signature / Poet name (optional)"
              aria-label="Signature or poet name"
              className="h-11 w-full rounded-xl border border-slate-800 bg-[#07090E] px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          {/* 2. Background Picker: Gradients | Solids | Upload Photo */}
          <div className="space-y-3 border-t border-slate-800/80 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-white">Background</h2>
              <div className="inline-flex rounded-xl border border-slate-800 bg-[#07090E] p-1">
                {(
                  [
                    { id: 'gradient', label: 'Gradients' },
                    { id: 'solid', label: 'Solids' },
                    { id: 'photo', label: 'Photo' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setBgMode(mode.id)}
                    className={`h-8 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      bgMode === mode.id
                        ? 'bg-[#00E5FF] text-[#07090E]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {bgMode === 'gradient' && (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {GRADIENT_PRESETS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGradientId(g.id)}
                    className={`flex h-11 items-center gap-2 rounded-xl border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      gradientId === g.id
                        ? 'border-[#00E5FF] bg-[#151C28] text-white'
                        : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-md border border-white/20"
                      style={{
                        background: `linear-gradient(${g.angleDeg}deg, ${g.stops.filter(Boolean).join(', ')})`,
                      }}
                    />
                    <span className="truncate">{g.label}</span>
                  </button>
                ))}
              </div>
            )}

            {bgMode === 'solid' && (
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SOLID_PRESETS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSolidId(s.id);
                      if (s.isLight && textColor === '#FFFFFF') {
                        setTextColor('#0F172A');
                        setTextGlow(false);
                      } else if (!s.isLight && textColor === '#0F172A') {
                        setTextColor('#FFFFFF');
                        setTextGlow(true);
                      }
                    }}
                    className={`flex h-11 items-center gap-2 rounded-xl border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                      solidId === s.id
                        ? 'border-[#00E5FF] bg-[#151C28] text-white'
                        : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="h-5 w-5 shrink-0 rounded-md border border-white/25"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="truncate">{s.label}</span>
                  </button>
                ))}
              </div>
            )}

            {bgMode === 'photo' && (
              <div className="space-y-3 rounded-2xl border border-slate-800 bg-[#07090E] p-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#151C28] text-xs font-semibold text-white hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
                >
                  {photoSrc ? <ImageIcon className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
                  <span>{photoSrc ? 'Change Background Photo' : 'Upload Background Photo'}</span>
                </button>
                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-400">
                    <span>Dark Overlay Dim</span>
                    <span className="tabular-nums text-white">{photoDim}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={85}
                    value={photoDim}
                    onChange={(e) => setPhotoDim(Number(e.target.value))}
                    className="neon-range"
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Typography & Colors */}
          <div className="space-y-4 border-t border-slate-800/80 pt-5">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {POSTER_FONTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFontId(f.id);
                    setLineSpacing(f.isUrdu ? 1.85 : 1.38);
                  }}
                  className={`h-10 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    fontId === f.id
                      ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {POSTER_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setTextColor(c.value)}
                    aria-label={c.label}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium cursor-pointer ${
                      textColor === c.value
                        ? 'border-[#00E5FF] bg-[#151C28] text-white'
                        : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-white/30" style={{ backgroundColor: c.value }} />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#07090E] p-1">
                {(
                  [
                    { id: 'left', icon: AlignLeft },
                    { id: 'center', icon: AlignCenter },
                    { id: 'right', icon: AlignRight },
                  ] as const
                ).map((a) => {
                  const Icon = a.icon;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      aria-label={`Align ${a.id}`}
                      onClick={() => setTextAlign(a.id)}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer ${
                        textAlign === a.id
                          ? 'bg-[#00E5FF] text-[#07090E]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                  <span>Font Size</span>
                  <span className="tabular-nums text-white">{textSize}px</span>
                </div>
                <input
                  type="range"
                  min={32}
                  max={96}
                  value={textSize}
                  onChange={(e) => setTextSize(Number(e.target.value))}
                  className="neon-range"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                  <span>Line Spacing</span>
                  <span className="tabular-nums text-white">{lineSpacing.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={1.1}
                  max={2.6}
                  step={0.05}
                  value={lineSpacing}
                  onChange={(e) => setLineSpacing(Number(e.target.value))}
                  className="neon-range"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTextGlow((v) => !v)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors cursor-pointer ${
                textGlow
                  ? 'border-[#00E5FF]/60 bg-[#00E5FF]/12 text-[#00E5FF]'
                  : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Text Neon Glow: {textGlow ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* 4. Frames & Decorative Stickers */}
          <div className="space-y-4 border-t border-slate-800/80 pt-5">
            <div>
              <p className="mb-2 text-xs text-slate-400">Decorative Frame</p>
              <div className="flex flex-wrap gap-2">
                {FRAME_STYLES.map((fr) => (
                  <button
                    key={fr.id}
                    type="button"
                    onClick={() => setFrameStyle(fr.id)}
                    className={`h-9 rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      frameStyle === fr.id
                        ? 'border-[#FFB703] bg-[#FFB703]/15 text-[#FFB703]'
                        : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                    }`}
                  >
                    {fr.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs text-slate-400">Decorative Stickers</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(
                  [
                    { id: 'crown', label: 'Crown', icon: Crown },
                    { id: 'hearts', label: 'Hearts', icon: Heart },
                    { id: 'flowers', label: 'Flowers', icon: Flower2 },
                    { id: 'sparkles', label: 'Sparkles', icon: Sparkles },
                  ] as const
                ).map((st) => {
                  const Icon = st.icon;
                  const on = activeStickers.includes(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => toggleSticker(st.id)}
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        on
                          ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{st.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
