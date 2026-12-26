import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Circle,
  Crown,
  Download,
  Film,
  Flame,
  FlipHorizontal2,
  Heart,
  Image as ImageIcon,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sticker,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import {
  AccessoryCategory,
  DPAnimationState,
  DPBorderCategory,
  DPBorderId,
  DPFilterState,
  PlacedAccessory,
  UiLanguage,
} from '../types/app';
import { TRANSLATIONS } from '../data/i18n';
import {
  DP_BORDER_CATEGORIES,
  DP_BORDER_PRESETS,
  DP_FONT_CHOICES,
  DP_SAMPLE_BACKGROUNDS,
  DP_TEXT_COLORS,
} from '../data/dpPresets';
import {
  ACCESSORY_CATEGORIES,
  ACCESSORY_TEMPLATES,
  DP_FILTER_PRESETS,
  svgToDataUrl,
} from '../data/dpAccessories';
import { containsUrdu, drawCrownEmblem, layoutPoetryInCircle } from '../utils/dpTextLayout';
import { drawAnimatedParticles } from '../utils/dpParticles';
import { drawDpBorder, drawRingParticleAura } from '../utils/dpBorderRenderer';
import { exportCanvasGif, exportCanvasPng, exportCanvasWebM } from '../utils/dpExport';

interface DPMakerTabProps {
  uiLang: UiLanguage;
  incomingText?: string;
  onConsumeIncomingText?: () => void;
}

type StudioPanelTab = 'ring' | 'filters' | 'stickers' | 'text' | 'animate';

const CANVAS_SIZE = 1080;

const DEFAULT_FILTER: DPFilterState = {
  presetId: 'normal',
  brightness: 100,
  contrast: 100,
  saturation: 100,
  sepia: 0,
  neonTint: 0,
};

const DEFAULT_ANIM: DPAnimationState = {
  rotatingRing: false,
  hearts: false,
  sparkles: false,
  fire: false,
  speed: 1,
};

export const DPMakerTab: React.FC<DPMakerTabProps> = ({
  uiLang,
  incomingText,
  onConsumeIncomingText,
}) => {
  const t = TRANSLATIONS[uiLang];
  const isRtl = uiLang === 'ur';

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const accessoryImagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const animTimeRef = useRef(0);
  const isExportingRef = useRef(false);

  const dragStateRef = useRef<{
    mode: 'none' | 'photo' | 'accessory';
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    uid?: string;
  }>({ mode: 'none', startX: 0, startY: 0, origX: 0, origY: 0 });

  const [panelTab, setPanelTab] = useState<StudioPanelTab>('ring');
  const [imageSrc, setImageSrc] = useState<string>(DP_SAMPLE_BACKGROUNDS[0].src);
  const [imageVersion, setImageVersion] = useState(0);
  const [borderCat, setBorderCat] = useState<'all' | DPBorderCategory>('all');
  const [borderId, setBorderId] = useState<DPBorderId>('dual-cyber');
  const [borderWidth, setBorderWidth] = useState(26);
  const [glowStrength, setGlowStrength] = useState(32);
  const [ringAura, setRingAura] = useState(false);
  const [zoom, setZoom] = useState(1.05);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [overlayText, setOverlayText] = useState('SJ BRAND');
  const [fontId, setFontId] = useState('outfit');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [textSize, setTextSize] = useState(74);
  const [textPos, setTextPos] = useState(79);
  const [textGlow, setTextGlow] = useState(true);
  const [showCrown, setShowCrown] = useState(false);
  const [transparentCorners, setTransparentCorners] = useState(false);
  const [renderedFontSize, setRenderedFontSize] = useState(74);
  const [wrappedLineCount, setWrappedLineCount] = useState(1);

  // Filters
  const [filters, setFilters] = useState<DPFilterState>(DEFAULT_FILTER);

  // Draggable/resizable accessories
  const [accessoryCat, setAccessoryCat] = useState<AccessoryCategory>('sunglasses');
  const [placedAccessories, setPlacedAccessories] = useState<PlacedAccessory[]>([]);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  // Animations
  const [anim, setAnim] = useState<DPAnimationState>(DEFAULT_ANIM);

  // Export status
  const [exportStatus, setExportStatus] = useState<{
    mode: 'idle' | 'png' | 'webm' | 'gif';
    progress: number;
    message: string;
  }>({ mode: 'idle', progress: 0, message: '' });

  const activePreset = useMemo(
    () => DP_BORDER_PRESETS.find((p) => p.id === borderId) ?? DP_BORDER_PRESETS[0],
    [borderId],
  );

  const hasActiveAnimation =
    anim.rotatingRing ||
    anim.hearts ||
    anim.sparkles ||
    anim.fire ||
    ringAura ||
    Boolean(activePreset.animated);

  // Accept incoming text forwarded from Names or Status tabs
  useEffect(() => {
    if (incomingText) {
      setOverlayText(incomingText);
      const isUrdu = containsUrdu(incomingText);
      const isLongPoetry = incomingText.includes('\n') || incomingText.trim().length > 26;
      if (isUrdu) {
        setFontId('urdu');
        setTextSize(isLongPoetry ? 48 : 66);
      } else {
        setTextSize(isLongPoetry ? 50 : 72);
      }
      if (isLongPoetry) {
        setTextPos(70);
      }
      setPanelTab('text');
      onConsumeIncomingText?.();
    }
  }, [incomingText, onConsumeIncomingText]);

  // Preload SVG accessory templates into cached HTMLImageElements once
  useEffect(() => {
    ACCESSORY_TEMPLATES.forEach((tpl) => {
      if (!accessoryImagesRef.current.has(tpl.id)) {
        const img = new Image();
        img.src = svgToDataUrl(tpl.svg);
        accessoryImagesRef.current.set(tpl.id, img);
      }
    });
  }, []);

  // Load main photo whenever imageSrc changes
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImageRef.current = img;
      setImageVersion((v) => v + 1);
    };
    img.onerror = () => {
      loadedImageRef.current = null;
      setImageVersion((v) => v + 1);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  const selectedAccessory = useMemo(
    () => placedAccessories.find((a) => a.uid === selectedUid) ?? null,
    [placedAccessories, selectedUid],
  );

  // Core synchronous frame renderer (reused for live preview, PNG, WebM, and GIF export!)
  const renderFrame = useCallback(
    (timeSec: number, includeSelectionUi: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const size = CANVAS_SIZE;
      const center = size / 2;
      const preset = DP_BORDER_PRESETS.find((p) => p.id === borderId) ?? DP_BORDER_PRESETS[0];

      ctx.clearRect(0, 0, size, size);

      if (!transparentCorners) {
        const bgGrad = ctx.createRadialGradient(center, center, 100, center, center, size * 0.72);
        bgGrad.addColorStop(0, '#0F1521');
        bgGrad.addColorStop(1, '#07090E');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, size, size);
      }

      const extraFlare =
        preset.style === 'fire'
          ? borderWidth * 1.95
          : preset.style === 'lightning'
            ? borderWidth * 1.35
            : ringAura
              ? borderWidth * 0.95 + 16
              : 0;
      const outerPadding = Math.max(
        48,
        borderWidth + glowStrength * 0.9,
        borderWidth * 0.65 + extraFlare + glowStrength * 0.45,
      );
      const circleRadius = Math.max(200, center - outerPadding);
      const innerRadius =
        preset.style === 'none' ? circleRadius : Math.max(120, circleRadius - borderWidth * 0.5);

      // 1. Clipped Circular Content
      ctx.save();
      ctx.beginPath();
      ctx.arc(center, center, innerRadius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      ctx.fillStyle = '#0A0E17';
      ctx.fillRect(0, 0, size, size);

      // Draw filtered background photo
      const img = loadedImageRef.current;
      if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
        const diameter = innerRadius * 2;
        const scaleCover = Math.max(diameter / img.naturalWidth, diameter / img.naturalHeight);
        const drawW = img.naturalWidth * scaleCover * zoom;
        const drawH = img.naturalHeight * scaleCover * zoom;
        const offsetX = (panX / 100) * (diameter * 0.45);
        const offsetY = (panY / 100) * (diameter * 0.45);

        ctx.save();
        ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) sepia(${filters.sepia}%)`;
        ctx.drawImage(img, center - drawW / 2 + offsetX, center - drawH / 2 + offsetY, drawW, drawH);
        ctx.restore();
      }

      // Optional Neon Glow Tint overlay inside photo
      if (filters.neonTint > 0) {
        ctx.save();
        const alpha = (filters.neonTint / 100) * 0.36;
        const neonGrad = ctx.createLinearGradient(0, 0, size, size);
        neonGrad.addColorStop(0, `rgba(0, 229, 255, ${alpha})`);
        neonGrad.addColorStop(0.5, `rgba(168, 85, 247, ${alpha * 0.55})`);
        neonGrad.addColorStop(1, `rgba(255, 183, 3, ${alpha})`);
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = neonGrad;
        ctx.fillRect(0, 0, size, size);
        ctx.restore();
      }

      // 2. Placed Draggable/Resizable SVG Accessories
      for (const item of placedAccessories) {
        const tpl = ACCESSORY_TEMPLATES.find((x) => x.id === item.templateId);
        const aImg = accessoryImagesRef.current.get(item.templateId);
        if (!tpl || !aImg || !aImg.complete || aImg.naturalWidth === 0) continue;

        const drawW = 290 * item.scale;
        const aspect = aImg.naturalHeight / aImg.naturalWidth || 0.6;
        const drawH = drawW * aspect;
        const cx = (item.x / 100) * size;
        const cy = (item.y / 100) * size;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((item.rotation * Math.PI) / 180);
        if (item.flipX) ctx.scale(-1, 1);
        ctx.drawImage(aImg, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();

        // Active selection guide box (hidden during PNG/WebM/GIF export)
        if (includeSelectionUi && item.uid === selectedUid) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((item.rotation * Math.PI) / 180);
          ctx.strokeStyle = '#00E5FF';
          ctx.lineWidth = 3.5;
          ctx.setLineDash([12, 10]);
          ctx.strokeRect(-drawW / 2 - 10, -drawH / 2 - 10, drawW + 20, drawH + 20);
          ctx.restore();
        }
      }

      // 3. Animated Particles inside circle (hearts, sparkles, fire)
      if (anim.hearts || anim.sparkles || anim.fire) {
        drawAnimatedParticles(ctx, center, innerRadius, timeSec, anim);
      }

      // 4. Circle-aware Wrapped Urdu/English Poetry Overlay
      const cleanText = overlayText.trim();
      const fontSpec = DP_FONT_CHOICES.find((f) => f.id === fontId) ?? DP_FONT_CHOICES[0];
      const useUrdu = fontSpec.isUrdu || containsUrdu(cleanText);
      const actualFamily = useUrdu
        ? '"Noto Nastaliq Urdu", "Noto Sans Arabic", serif'
        : fontSpec.family;
      const layout = cleanText
        ? layoutPoetryInCircle(
            ctx,
            cleanText,
            fontSpec.weight,
            actualFamily,
            textSize,
            textPos,
            center,
            innerRadius,
            useUrdu,
          )
        : null;

      if (layout && layout.lines.length > 0) {
        const halfBlock = ((layout.lines.length - 1) * layout.lineHeight) / 2;
        const topOfBlock = layout.centerY - halfBlock - layout.fontSize * (useUrdu ? 0.95 : 0.75);
        const bottomOfBlock = layout.centerY + halfBlock + layout.fontSize * (useUrdu ? 0.95 : 0.75);

        const isNearBottom = layout.centerY >= center;
        const scrimStart = Math.max(0, topOfBlock - 90);
        const scrimEnd = isNearBottom
          ? center + innerRadius
          : Math.min(center + innerRadius, bottomOfBlock + 95);

        const scrimGrad = ctx.createLinearGradient(0, scrimStart, 0, scrimEnd);
        if (isNearBottom) {
          scrimGrad.addColorStop(0, 'rgba(7, 9, 14, 0)');
          scrimGrad.addColorStop(0.45, 'rgba(7, 9, 14, 0.56)');
          scrimGrad.addColorStop(1, 'rgba(7, 9, 14, 0.86)');
        } else {
          scrimGrad.addColorStop(0, 'rgba(7, 9, 14, 0)');
          scrimGrad.addColorStop(0.28, 'rgba(7, 9, 14, 0.58)');
          scrimGrad.addColorStop(0.72, 'rgba(7, 9, 14, 0.58)');
          scrimGrad.addColorStop(1, 'rgba(7, 9, 14, 0)');
        }
        ctx.fillStyle = scrimGrad;
        ctx.fillRect(0, scrimStart, size, scrimEnd - scrimStart);

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.direction = useUrdu ? 'rtl' : 'ltr';
        ctx.font = `${fontSpec.weight} ${layout.fontSize}px ${actualFamily}`;

        if (textGlow) {
          ctx.shadowColor = textColor === '#FFFFFF' ? '#00E5FF' : textColor;
          ctx.shadowBlur = 22;
        } else {
          ctx.shadowColor = 'rgba(0,0,0,0.88)';
          ctx.shadowBlur = 12;
        }

        ctx.lineWidth = Math.max(3.5, layout.fontSize * 0.1);
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(7, 9, 14, 0.9)';
        ctx.fillStyle = textColor;

        layout.lines.forEach((line, idx) => {
          const lineY = layout.centerY + (idx - (layout.lines.length - 1) / 2) * layout.lineHeight;
          ctx.strokeText(line, center, lineY);
          ctx.fillText(line, center, lineY);
        });
        ctx.restore();

        if (!isExportingRef.current) {
          setRenderedFontSize((prev) => (prev === layout.fontSize ? prev : layout.fontSize));
          setWrappedLineCount((prev) => (prev === layout.lines.length ? prev : layout.lines.length));
        }
      } else if (!isExportingRef.current) {
        setWrappedLineCount((prev) => (prev === 0 ? prev : 0));
        setRenderedFontSize((prev) => (prev === textSize ? prev : textSize));
      }

      ctx.restore();

      // 5. Glowing Neon, Fire, Lightning, Royal & Rainbow Ring Border
      drawDpBorder(
        ctx,
        center,
        circleRadius,
        borderWidth,
        glowStrength,
        preset,
        timeSec,
        anim.rotatingRing,
        anim.speed,
      );

      // 5b. Optional Orbiting Particle Glow Aura around the ring perimeter
      if (ringAura && preset.style !== 'none') {
        drawRingParticleAura(
          ctx,
          center,
          circleRadius,
          borderWidth,
          timeSec,
          anim.speed,
          preset.glowColor,
        );
      }

      // 6. Optional Crown Emblem on Ring Apex
      if (showCrown) {
        const crownColor =
          preset.id === 'cyan' || preset.id === 'ice'
            ? '#FFD166'
            : preset.colors[0] && preset.colors[0] !== 'transparent'
              ? preset.colors[0]
              : '#FFD166';
        const crownLift =
          preset.style === 'fire'
            ? borderWidth * 0.7
            : preset.style === 'lightning'
              ? borderWidth * 0.45
              : 8;
        drawCrownEmblem(ctx, center, center - circleRadius - crownLift, 92, crownColor);
      }
    },
    [
      anim,
      borderId,
      borderWidth,
      filters,
      fontId,
      glowStrength,
      overlayText,
      panX,
      panY,
      placedAccessories,
      ringAura,
      selectedUid,
      showCrown,
      textColor,
      textGlow,
      textPos,
      textSize,
      transparentCorners,
      zoom,
      imageVersion,
    ],
  );

  // Live animation loop when any effect is active, or single sharp paint when static
  useEffect(() => {
    let rafId = 0;
    let active = true;
    const startPerf = performance.now();

    const start = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with available fonts
      }
      if (!active) return;

      if (!hasActiveAnimation) {
        renderFrame(animTimeRef.current, true);
        return;
      }

      const tick = (now: number) => {
        if (!active || isExportingRef.current) return;
        animTimeRef.current = (now - startPerf) / 1000;
        renderFrame(animTimeRef.current, true);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    start();
    return () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasActiveAnimation, renderFrame]);

  // Add SVG accessory to center/default height of DP
  const handleAddAccessory = (templateId: string) => {
    const tpl = ACCESSORY_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    const img = accessoryImagesRef.current.get(templateId);
    if (img && !img.complete) {
      img.onload = () => setImageVersion((v) => v + 1);
    }
    const uid = `acc-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newItem: PlacedAccessory = {
      uid,
      templateId,
      x: 50,
      y: tpl.defaultY,
      scale: tpl.defaultScale,
      rotation: 0,
      flipX: false,
    };
    setPlacedAccessories((prev) => [...prev, newItem]);
    setSelectedUid(uid);
  };

  const updateSelectedAccessory = (patch: Partial<PlacedAccessory>) => {
    if (!selectedUid) return;
    setPlacedAccessories((prev) =>
      prev.map((a) => (a.uid === selectedUid ? { ...a, ...patch } : a)),
    );
  };

  const handleDeleteSelected = () => {
    if (!selectedUid) return;
    setPlacedAccessories((prev) => prev.filter((a) => a.uid !== selectedUid));
    setSelectedUid(null);
  };

  // Pointer hit-testing in normalized canvas coords (0..1080)
  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE;
    const y = ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE;
    return { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getCanvasPoint(e);
    // Search top-down through placed accessories
    for (let i = placedAccessories.length - 1; i >= 0; i--) {
      const item = placedAccessories[i];
      const aImg = accessoryImagesRef.current.get(item.templateId);
      const drawW = 290 * item.scale;
      const aspect = aImg && aImg.naturalWidth > 0 ? aImg.naturalHeight / aImg.naturalWidth : 0.6;
      const drawH = drawW * aspect;
      const cx = (item.x / 100) * CANVAS_SIZE;
      const cy = (item.y / 100) * CANVAS_SIZE;

      if (
        Math.abs(pt.x - cx) <= drawW * 0.58 &&
        Math.abs(pt.y - cy) <= drawH * 0.68
      ) {
        e.currentTarget.setPointerCapture(e.pointerId);
        setSelectedUid(item.uid);
        dragStateRef.current = {
          mode: 'accessory',
          startX: pt.x,
          startY: pt.y,
          origX: item.x,
          origY: item.y,
          uid: item.uid,
        };
        return;
      }
    }

    // Otherwise drag background photo
    setSelectedUid(null);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      mode: 'photo',
      startX: e.clientX,
      startY: e.clientY,
      origX: panX,
      origY: panY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragStateRef.current;
    if (drag.mode === 'none') return;

    if (drag.mode === 'accessory' && drag.uid) {
      const pt = getCanvasPoint(e);
      const dxPct = ((pt.x - drag.startX) / CANVAS_SIZE) * 100;
      const dyPct = ((pt.y - drag.startY) / CANVAS_SIZE) * 100;
      setPlacedAccessories((prev) =>
        prev.map((a) =>
          a.uid === drag.uid
            ? {
                ...a,
                x: Math.max(8, Math.min(92, drag.origX + dxPct)),
                y: Math.max(8, Math.min(92, drag.origY + dyPct)),
              }
            : a,
        ),
      );
      return;
    }

    if (drag.mode === 'photo') {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      setPanX(Math.max(-100, Math.min(100, Math.round(drag.origX + dx * 0.6))));
      setPanY(Math.max(-100, Math.min(100, Math.round(drag.origY + dy * 0.6))));
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.mode = 'none';
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageSrc(reader.result);
        setZoom(1.05);
        setPanX(0);
        setPanY(0);
      }
    };
    reader.readAsDataURL(file);
  };

  // Exports
  const handleExportPng = async () => {
    const canvas = canvasRef.current;
    if (!canvas || exportStatus.mode !== 'idle') return;
    isExportingRef.current = true;
    setExportStatus({ mode: 'png', progress: 60, message: 'Saving PNG...' });
    try {
      await document.fonts.ready;
    } catch {
      // Ignore
    }
    renderFrame(animTimeRef.current, false);
    exportCanvasPng(canvas, overlayText);
    setExportStatus({ mode: 'idle', progress: 100, message: 'PNG Downloaded ✓' });
    isExportingRef.current = false;
    renderFrame(animTimeRef.current, true);
    window.setTimeout(() => setExportStatus({ mode: 'idle', progress: 0, message: '' }), 2200);
  };

  const handleExportWebM = async () => {
    const canvas = canvasRef.current;
    if (!canvas || exportStatus.mode !== 'idle') return;
    isExportingRef.current = true;
    setExportStatus({ mode: 'webm', progress: 0, message: 'Recording 3s WebM video...' });
    const ok = await exportCanvasWebM(
      canvas,
      (tSec) => renderFrame(tSec, false),
      overlayText,
      (pct) => setExportStatus({ mode: 'webm', progress: pct, message: `Recording WebM ${pct}%` }),
    );
    isExportingRef.current = false;
    setExportStatus({
      mode: 'idle',
      progress: 0,
      message: ok ? 'WebM Video Downloaded ✓' : 'WebM not supported on this browser — try GIF!',
    });
    renderFrame(animTimeRef.current, true);
    window.setTimeout(() => setExportStatus({ mode: 'idle', progress: 0, message: '' }), 2800);
  };

  const handleExportGif = async () => {
    const canvas = canvasRef.current;
    if (!canvas || exportStatus.mode !== 'idle') return;
    isExportingRef.current = true;
    setExportStatus({ mode: 'gif', progress: 0, message: 'Encoding animated GIF...' });
    await exportCanvasGif(
      canvas,
      (tSec) => renderFrame(tSec, false),
      overlayText,
      (pct) => setExportStatus({ mode: 'gif', progress: pct, message: `Encoding GIF ${pct}%` }),
    );
    isExportingRef.current = false;
    setExportStatus({ mode: 'idle', progress: 0, message: 'Animated GIF Downloaded ✓' });
    renderFrame(animTimeRef.current, true);
    window.setTimeout(() => setExportStatus({ mode: 'idle', progress: 0, message: '' }), 2500);
  };

  const handleResetAll = () => {
    setBorderCat('all');
    setBorderId('dual-cyber');
    setBorderWidth(26);
    setGlowStrength(32);
    setRingAura(false);
    setZoom(1.05);
    setPanX(0);
    setPanY(0);
    setOverlayText('SJ BRAND');
    setFontId('outfit');
    setTextColor('#FFFFFF');
    setTextSize(74);
    setTextPos(79);
    setTextGlow(true);
    setShowCrown(false);
    setTransparentCorners(false);
    setFilters(DEFAULT_FILTER);
    setPlacedAccessories([]);
    setSelectedUid(null);
    setAnim(DEFAULT_ANIM);
  };

  const studioTabs: { id: StudioPanelTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'ring', label: 'Ring', icon: Circle },
    { id: 'filters', label: 'Filters', icon: SlidersHorizontal },
    { id: 'stickers', label: 'Stickers', icon: Sticker },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'animate', label: 'Animate', icon: Sparkles },
  ];

  const categoryAccessories = useMemo(
    () => ACCESSORY_TEMPLATES.filter((a) => a.category === accessoryCat),
    [accessoryCat],
  );

  const filteredBorders = useMemo(() => {
    if (borderCat === 'all') return DP_BORDER_PRESETS;
    return DP_BORDER_PRESETS.filter((p) => p.category === borderCat && p.style !== 'none');
  }, [borderCat]);

  const borderCounts = useMemo(() => {
    const counts: Record<'all' | DPBorderCategory, number> = {
      all: 0,
      neon: 0,
      fire: 0,
      royal: 0,
      rainbow: 0,
    };
    DP_BORDER_PRESETS.forEach((p) => {
      if (p.style === 'none') return;
      counts.all += 1;
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  return (
    <section className="animate-panel-in space-y-6">
      {/* Studio Header */}
      <div className={`rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 ${isRtl ? 'text-right' : 'text-left'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1
              className={`text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl ${
                isRtl ? 'font-urdu leading-[1.9]' : 'font-display'
              }`}
            >
              DP &amp; Animation Studio
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-400">
              Add neon rings, photo filters, draggable glasses/pagri/crowns, glowing poetry, and live animation — export as PNG, WebM, or GIF.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-800 bg-[#07090E] px-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.actions.reset}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Sticky Canvas Preview & Exports */}
        <div className="flex flex-col items-center rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:sticky lg:top-20 lg:col-span-5">
          <div className="relative aspect-square w-full max-w-[380px] overflow-hidden rounded-2xl border border-slate-800 bg-[repeating-conic-gradient(#121826_0%_25%,#0A0E17_0%_50%)] bg-[length:20px_20px]">
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
              aria-label="DP and Animation Studio canvas"
            />
          </div>

          <p className="mt-2.5 text-center text-xs text-slate-400">
            {selectedAccessory
              ? 'Drag accessory to reposition · Use sliders to resize or rotate'
              : 'Drag photo to pan · Tap any sticker to drag or resize'}
          </p>

          {/* Upload Button */}
          <div className="mt-4 w-full max-w-[380px]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#151C28] px-4 text-sm font-semibold text-white transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF] cursor-pointer"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{t.actions.uploadPhoto}</span>
            </button>
          </div>

          {/* 3-Format Export Bar: PNG | WebM | GIF */}
          <div className="mt-2.5 grid w-full max-w-[380px] grid-cols-3 gap-2">
            <button
              type="button"
              disabled={exportStatus.mode !== 'idle'}
              onClick={handleExportPng}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#00E5FF] px-3 text-xs font-bold text-[#07090E] shadow-[0_0_16px_rgba(0,229,255,0.28)] transition-all hover:bg-[#38EAFF] disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>PNG</span>
            </button>

            <button
              type="button"
              disabled={exportStatus.mode !== 'idle'}
              onClick={handleExportWebM}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#10F5A0]/45 bg-[#10F5A0]/12 px-3 text-xs font-bold text-[#10F5A0] transition-colors hover:bg-[#10F5A0] hover:text-[#07090E] disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Film className="h-3.5 w-3.5 shrink-0" />
              <span>WebM</span>
            </button>

            <button
              type="button"
              disabled={exportStatus.mode !== 'idle'}
              onClick={handleExportGif}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#FFB703]/45 bg-[#FFB703]/12 px-3 text-xs font-bold text-[#FFB703] transition-colors hover:bg-[#FFB703] hover:text-[#07090E] disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 shrink-0" />
              <span>GIF</span>
            </button>
          </div>

          {/* Export Progress / Confirmation Bar */}
          {exportStatus.message && (
            <div className="mt-3 w-full max-w-[380px] rounded-xl border border-slate-800 bg-[#07090E] px-3 py-2 text-center text-xs font-medium text-slate-200">
              <span>{exportStatus.message}</span>
              {exportStatus.mode !== 'idle' && exportStatus.progress > 0 && (
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-[#00E5FF] transition-all duration-150"
                    style={{ width: `${exportStatus.progress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Quick Sample Backgrounds */}
          <div className="mt-5 w-full max-w-[380px]">
            <p className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.dp.samplePhotos}</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DP_SAMPLE_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => {
                    setImageSrc(bg.src);
                    setZoom(1.05);
                    setPanX(0);
                    setPanY(0);
                  }}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    imageSrc === bg.src
                      ? 'border-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.3)]'
                      : 'border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <img
                    src={bg.src}
                    alt={bg.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-1.5 py-1 text-[10px] font-medium text-white truncate">
                    {bg.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Tabbed Studio Controls Panel */}
        <div className="rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:col-span-7 space-y-5">
          {/* Sub-tool Tab Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-slate-800 bg-[#07090E] p-1.5 no-scrollbar">
            {studioTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = panelTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPanelTab(tab.id)}
                  className={`inline-flex h-10 flex-1 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#00E5FF] text-[#07090E] shadow-[0_0_14px_rgba(0,229,255,0.28)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* PANEL 1: RING & PHOTO */}
          {panelTab === 'ring' && (
            <div className="space-y-5 animate-panel-in">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-white">{t.dp.ringStyle}</h2>
                  <span className="text-xs tabular-nums text-slate-400">
                    {borderCounts.all} shining rings
                  </span>
                </div>

                {/* Border Category Filter Strip */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {DP_BORDER_CATEGORIES.map((cat) => {
                    const isActive = borderCat === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setBorderCat(cat.id)}
                        className={`h-9 shrink-0 rounded-xl px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'border border-[#00E5FF]/60 bg-[#151C28] text-[#00E5FF]'
                            : 'border border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                        }`}
                      >
                        {cat.label} ({borderCounts[cat.id]})
                      </button>
                    );
                  })}
                </div>

                <div className="grid max-h-[300px] grid-cols-2 gap-2 overflow-y-auto pr-0.5 sm:grid-cols-3">
                  {filteredBorders.map((preset) => {
                    const isActive = borderId === preset.id;
                    const swatchStyle: React.CSSProperties =
                      preset.style === 'none'
                        ? { background: '#1E293B', borderStyle: 'solid' }
                        : preset.style === 'rainbow'
                          ? {
                              background: `conic-gradient(${preset.colors.join(', ')})`,
                              boxShadow: `0 0 14px ${preset.glowColor}80`,
                            }
                          : preset.style === 'fire' || preset.style === 'lightning'
                            ? {
                                background: `radial-gradient(circle, ${preset.colors[0]} 0%, ${preset.colors[1] ?? preset.colors[0]} 55%, ${preset.colors[2] ?? preset.glowColor} 100%)`,
                                boxShadow: `0 0 14px ${preset.glowColor}AA`,
                              }
                            : preset.style === 'dashed'
                              ? {
                                  background: 'transparent',
                                  borderStyle: 'dashed',
                                  borderWidth: '3px',
                                  borderColor: preset.colors[0],
                                  boxShadow: `0 0 10px ${preset.glowColor}70`,
                                }
                              : preset.style === 'royal-filigree' || preset.style === 'beaded'
                                ? {
                                    background: `linear-gradient(135deg, ${preset.colors.join(', ')})`,
                                    boxShadow: `0 0 12px ${preset.glowColor}88, inset 0 0 0 2px #07090E`,
                                  }
                                : {
                                    background:
                                      preset.colors.length > 1
                                        ? `linear-gradient(135deg, ${preset.colors.join(', ')})`
                                        : preset.colors[0],
                                    boxShadow: `0 0 12px ${preset.glowColor}66`,
                                  };

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setBorderId(preset.id)}
                        className={`flex h-11 items-center justify-between gap-2 rounded-xl border px-3 text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'border-[#00E5FF] bg-[#00E5FF]/12 text-white'
                            : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                            style={swatchStyle}
                          />
                          <span className="truncate">{preset.name}</span>
                        </span>
                        {preset.animated && (
                          <Sparkles
                            className="h-3 w-3 shrink-0 text-[#FFB703]"
                            aria-label="Animated ring"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>{t.dp.borderWidth}</span>
                    <span className="tabular-nums text-white">{borderWidth}px</span>
                  </div>
                  <input type="range" min={8} max={54} value={borderWidth} onChange={(e) => setBorderWidth(Number(e.target.value))} className="neon-range" />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>{t.dp.glowStrength}</span>
                    <span className="tabular-nums text-white">{glowStrength}</span>
                  </div>
                  <input type="range" min={0} max={64} value={glowStrength} onChange={(e) => setGlowStrength(Number(e.target.value))} className="neon-range" />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>{t.dp.zoom}</span>
                    <span className="tabular-nums text-white">{Math.round(zoom * 100)}%</span>
                  </div>
                  <input type="range" min={1} max={2.4} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="neon-range" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                      <span>Pan X</span>
                      <span className="tabular-nums text-white">{panX}</span>
                    </div>
                    <input type="range" min={-100} max={100} value={panX} onChange={(e) => setPanX(Number(e.target.value))} className="neon-range" />
                  </div>
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                      <span>Pan Y</span>
                      <span className="tabular-nums text-white">{panY}</span>
                    </div>
                    <input type="range" min={-100} max={100} value={panY} onChange={(e) => setPanY(Number(e.target.value))} className="neon-range" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRingAura((v) => !v)}
                  className={`flex h-11 items-center justify-between gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors cursor-pointer sm:col-span-2 ${
                    ringAura
                      ? 'border-[#00E5FF] bg-[#00E5FF]/12 text-[#00E5FF]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <span>Ring Particle Glow Aura</span>
                  </span>
                  <span className="tabular-nums">{ringAura ? 'ON' : 'OFF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCrown((v) => !v)}
                  className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    showCrown
                      ? 'border-[#FFB703]/60 bg-[#FFB703]/12 text-[#FFB703]'
                      : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                  }`}
                >
                  <Crown className="h-4 w-4" />
                  <span>{t.dp.crownTop}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTransparentCorners((v) => !v)}
                  className={`flex h-11 items-center justify-center rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                    transparentCorners
                      ? 'border-[#10F5A0]/60 bg-[#10F5A0]/12 text-[#10F5A0]'
                      : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{t.dp.transparentCorners}</span>
                </button>
              </div>
            </div>
          )}

          {/* PANEL 2: PHOTO FILTERS */}
          {panelTab === 'filters' && (
            <div className="space-y-5 animate-panel-in">
              <div>
                <h2 className="mb-3 text-sm font-semibold text-white">Filter Presets</h2>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {DP_FILTER_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setFilters({ presetId: preset.id, ...preset.values })}
                      className={`h-11 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        filters.presetId === preset.id
                          ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-slate-800/80 pt-5">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>Brightness</span>
                    <span className="tabular-nums text-white">{filters.brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={160}
                    value={filters.brightness}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, presetId: 'custom', brightness: Number(e.target.value) }))
                    }
                    className="neon-range"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>Contrast</span>
                    <span className="tabular-nums text-white">{filters.contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={160}
                    value={filters.contrast}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, presetId: 'custom', contrast: Number(e.target.value) }))
                    }
                    className="neon-range"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>Saturation</span>
                    <span className="tabular-nums text-white">{filters.saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={200}
                    value={filters.saturation}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, presetId: 'custom', saturation: Number(e.target.value) }))
                    }
                    className="neon-range"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>Vintage Sepia</span>
                    <span className="tabular-nums text-white">{filters.sepia}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={filters.sepia}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, presetId: 'custom', sepia: Number(e.target.value) }))
                    }
                    className="neon-range"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                    <span>Neon Glow Wash</span>
                    <span className="tabular-nums text-white">{filters.neonTint}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={filters.neonTint}
                    onChange={(e) =>
                      setFilters((f) => ({ ...f, presetId: 'custom', neonTint: Number(e.target.value) }))
                    }
                    className="neon-range"
                  />
                </div>
              </div>
            </div>
          )}

          {/* PANEL 3: DRAGGABLE ACCESSORIES & STICKERS */}
          {panelTab === 'stickers' && (
            <div className="space-y-5 animate-panel-in">
              {/* Category Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {ACCESSORY_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setAccessoryCat(cat.id)}
                    className={`h-9 shrink-0 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      accessoryCat === cat.id
                        ? 'bg-[#151C28] text-[#00E5FF] border border-[#00E5FF]/50'
                        : 'border border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Accessory Picker Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {categoryAccessories.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleAddAccessory(tpl.id)}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-[#07090E] p-3 transition-all hover:border-[#00E5FF]/60 hover:bg-[#101622] active:scale-[0.97] cursor-pointer"
                  >
                    <img
                      src={svgToDataUrl(tpl.svg)}
                      alt={tpl.name}
                      className="h-14 w-full object-contain"
                    />
                    <span className="truncate text-[11px] font-medium text-slate-300">
                      {tpl.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Accessory Editor */}
              {selectedAccessory ? (
                <div className="space-y-4 rounded-2xl border border-[#00E5FF]/35 bg-[#07090E] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#00E5FF]">
                      Selected Item Controls
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateSelectedAccessory({ flipX: !selectedAccessory.flipX })}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-700 px-2.5 text-xs text-slate-200 hover:border-[#00E5FF] cursor-pointer"
                      >
                        <FlipHorizontal2 className="h-3.5 w-3.5" />
                        <span>Flip</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDeleteSelected}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 text-xs text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>Size</span>
                        <span className="tabular-nums text-white">{Math.round(selectedAccessory.scale * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0.3}
                        max={2.2}
                        step={0.05}
                        value={selectedAccessory.scale}
                        onChange={(e) => updateSelectedAccessory({ scale: Number(e.target.value) })}
                        className="neon-range"
                      />
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-xs text-slate-400">
                        <span>Rotate</span>
                        <span className="tabular-nums text-white">{selectedAccessory.rotation}°</span>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        value={selectedAccessory.rotation}
                        onChange={(e) => updateSelectedAccessory({ rotation: Number(e.target.value) })}
                        className="neon-range"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                placedAccessories.length > 0 && (
                  <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#07090E] px-4 py-3 text-xs text-slate-400">
                    <span>{placedAccessories.length} item(s) on canvas. Tap any item to edit.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setPlacedAccessories([]);
                        setSelectedUid(null);
                      }}
                      className="text-rose-400 hover:text-rose-300 font-medium cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          {/* PANEL 4: TEXT & POETRY (auto-wrapped inside circle!) */}
          {panelTab === 'text' && (
            <div className="space-y-4 animate-panel-in">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label htmlFor="dp-overlay-text" className="text-sm font-semibold text-white">
                    {t.dp.overlayText}
                  </label>
                  {wrappedLineCount > 0 && (
                    <span className="text-xs tabular-nums text-slate-400">
                      {wrappedLineCount} {wrappedLineCount === 1 ? 'line' : 'lines'}
                    </span>
                  )}
                </div>
                <textarea
                  id="dp-overlay-text"
                  dir="auto"
                  rows={3}
                  maxLength={160}
                  value={overlayText}
                  onChange={(e) => setOverlayText(e.target.value)}
                  placeholder={t.dp.overlayPlaceholder}
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#07090E] px-4 py-3 text-base leading-relaxed text-white placeholder:text-slate-500 transition-colors focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20"
                />
              </div>

              <div>
                <p className="mb-2 text-xs text-slate-400">{t.dp.textFont}</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {DP_FONT_CHOICES.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFontId(f.id)}
                      className={`h-10 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        fontId === f.id
                          ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                          : 'border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs text-slate-400">{t.dp.textColor}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {DP_TEXT_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setTextColor(c.value)}
                      aria-label={c.label}
                      className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-medium transition-colors cursor-pointer ${
                        textColor === c.value
                          ? 'border-[#00E5FF] bg-[#151C28] text-white'
                          : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/25"
                        style={{ backgroundColor: c.value }}
                      />
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
                    <span>{t.dp.textSize}</span>
                    <span className="tabular-nums text-white">
                      {renderedFontSize < textSize
                        ? `${renderedFontSize}px (fit from ${textSize}px)`
                        : `${textSize}px`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={24}
                    max={120}
                    value={textSize}
                    onChange={(e) => setTextSize(Number(e.target.value))}
                    className="neon-range"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
                    <span>{t.dp.textPos}</span>
                    <span className="tabular-nums text-white">{textPos}%</span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={86}
                    value={textPos}
                    onChange={(e) => setTextPos(Number(e.target.value))}
                    className="neon-range"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTextGlow((v) => !v)}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  textGlow
                    ? 'border-[#00E5FF]/60 bg-[#00E5FF]/12 text-[#00E5FF]'
                    : 'border-slate-800 bg-[#07090E] text-slate-400 hover:text-white'
                }`}
              >
                <span>{t.dp.textGlow}</span>
              </button>
            </div>
          )}

          {/* PANEL 5: ANIMATED EFFECTS */}
          {panelTab === 'animate' && (
            <div className="space-y-5 animate-panel-in">
              <div>
                <h2 className="text-sm font-semibold text-white">Live Animated Effects</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Combine any effects below, preview live on the canvas, and export as WebM video or animated GIF.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setAnim((a) => ({ ...a, rotatingRing: !a.rotatingRing }))}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    anim.rotatingRing
                      ? 'border-[#00E5FF] bg-[#00E5FF]/12 text-[#00E5FF]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Circle className="h-4 w-4" />
                    Rotating Neon Ring
                  </span>
                  <span className="text-xs">{anim.rotatingRing ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAnim((a) => ({ ...a, hearts: !a.hearts }))}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    anim.hearts
                      ? 'border-[#FF4D6D] bg-[#FF4D6D]/12 text-[#FF758F]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4" />
                    Floating Hearts
                  </span>
                  <span className="text-xs">{anim.hearts ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAnim((a) => ({ ...a, sparkles: !a.sparkles }))}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    anim.sparkles
                      ? 'border-[#FFD166] bg-[#FFD166]/12 text-[#FFD166]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4" />
                    Diamond Sparkles
                  </span>
                  <span className="text-xs">{anim.sparkles ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAnim((a) => ({ ...a, fire: !a.fire }))}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    anim.fire
                      ? 'border-[#F97316] bg-[#F97316]/12 text-[#FB923C]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Flame className="h-4 w-4" />
                    Fire Particles
                  </span>
                  <span className="text-xs">{anim.fire ? 'ON' : 'OFF'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRingAura((v) => !v)}
                  className={`flex h-14 items-center justify-between rounded-2xl border px-4 text-sm font-semibold transition-colors cursor-pointer sm:col-span-2 ${
                    ringAura
                      ? 'border-[#A855F7] bg-[#A855F7]/12 text-[#D8B4FE]'
                      : 'border-slate-800 bg-[#07090E] text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="h-4 w-4" />
                    Ring Particle Glow Aura
                  </span>
                  <span className="text-xs">{ringAura ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              <div className="border-t border-slate-800/80 pt-5">
                <div className="mb-1.5 flex justify-between text-xs text-slate-400">
                  <span>Animation Speed</span>
                  <span className="tabular-nums text-white">{anim.speed.toFixed(1)}×</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={anim.speed}
                  onChange={(e) => setAnim((a) => ({ ...a, speed: Number(e.target.value) }))}
                  className="neon-range"
                />
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#07090E] p-4 text-xs leading-relaxed text-slate-400">
                Tip: Turn on <strong className="text-white">Rotating Neon Ring</strong> with{' '}
                <strong className="text-white">Fire Particles</strong> or{' '}
                <strong className="text-white">Sparkles</strong>, then click{' '}
                <strong className="text-[#FFB703]">GIF</strong> (best for WhatsApp/Telegram) or{' '}
                <strong className="text-[#10F5A0]">WebM</strong> (HD video) below the preview.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
