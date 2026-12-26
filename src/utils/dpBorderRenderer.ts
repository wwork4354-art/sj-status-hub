import { DPBorderPreset } from '../types/app';

function buildLinearGrad(
  ctx: CanvasRenderingContext2D,
  radius: number,
  colors: string[],
): CanvasGradient {
  const grad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  if (colors.length === 1) {
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(1, colors[0]);
  } else {
    colors.forEach((c, idx) => {
      grad.addColorStop(idx / (colors.length - 1), c);
    });
  }
  return grad;
}

function drawFourPointSpark(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const inner = r * 0.28;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + inner, y - inner);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + inner, y + inner);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - inner, y + inner);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - inner, y - inner);
  ctx.closePath();
  ctx.fill();
}

/**
 * Draws an animated multi-layered fire ring hugging the circular DP perimeter.
 */
function drawFireRing(
  ctx: CanvasRenderingContext2D,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
  timeSec: number,
  speed: number,
) {
  const t = timeSec * speed;
  const [innerColor, midColor, outerColor] = [
    preset.colors[0] || '#FEF08A',
    preset.colors[1] || '#F97316',
    preset.colors[2] || '#DC2626',
  ];

  // Outer fiery flare halo
  ctx.save();
  ctx.shadowColor = outerColor;
  ctx.shadowBlur = glowStrength + 18;
  ctx.strokeStyle = outerColor;
  ctx.lineWidth = borderWidth * 1.15;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Animated dancing flame tongues around the full 360° circle
  const count = 48;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + t * 0.35;
    const wave =
      Math.sin(t * 7.5 + i * 1.7) * 0.45 +
      Math.sin(t * 11.2 - i * 2.9) * 0.3 +
      0.55;
    const flameLen = borderWidth * (0.9 + Math.max(0, wave) * 1.15);
    const baseR = radius;
    const tipR = radius + flameLen;
    const spread = 0.055;

    const x1 = Math.cos(angle - spread) * baseR;
    const y1 = Math.sin(angle - spread) * baseR;
    const x2 = Math.cos(angle + spread) * baseR;
    const y2 = Math.sin(angle + spread) * baseR;
    const tx = Math.cos(angle + Math.sin(t * 5 + i) * 0.04) * tipR;
    const ty = Math.sin(angle + Math.sin(t * 5 + i) * 0.04) * tipR;

    const fGrad = ctx.createRadialGradient(
      Math.cos(angle) * baseR,
      Math.sin(angle) * baseR,
      2,
      tx,
      ty,
      flameLen,
    );
    fGrad.addColorStop(0, innerColor);
    fGrad.addColorStop(0.45, midColor);
    fGrad.addColorStop(1, 'rgba(220,38,38,0)');

    ctx.fillStyle = fGrad;
    ctx.shadowColor = midColor;
    ctx.shadowBlur = glowStrength * 0.55;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(
      Math.cos(angle) * (radius + flameLen * 0.65),
      Math.sin(angle) * (radius + flameLen * 0.65),
      tx,
      ty,
    );
    ctx.quadraticCurveTo(
      Math.cos(angle + spread * 0.4) * (radius + flameLen * 0.5),
      Math.sin(angle + spread * 0.4) * (radius + flameLen * 0.5),
      x2,
      y2,
    );
    ctx.closePath();
    ctx.fill();
  }

  // Hot white-yellow inner core tube
  ctx.shadowColor = innerColor;
  ctx.shadowBlur = 12;
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = Math.max(4, borderWidth * 0.34);
  ctx.beginPath();
  ctx.arc(0, 0, radius - borderWidth * 0.14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws animated crackling electric lightning bolts branching around the DP circle.
 */
function drawLightningRing(
  ctx: CanvasRenderingContext2D,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
  timeSec: number,
  speed: number,
) {
  const coreColor = preset.colors[0] || '#FFFFFF';
  const arcColor = preset.colors[1] || '#00E5FF';
  const outerColor = preset.colors[2] || '#2563EB';
  // Quantized subtle frame flicker so bolts crackle authentically without nauseating strobe
  const phase = Math.floor(timeSec * speed * 10);

  ctx.save();
  // Base glowing plasma ring
  ctx.shadowColor = outerColor;
  ctx.shadowBlur = glowStrength + 14;
  ctx.strokeStyle = outerColor;
  ctx.lineWidth = borderWidth * 0.72;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Jagged dual electric arcs
  const segments = 96;
  const drawBolt = (seedOffset: number, strokeStyle: string, width: number, amp: number) => {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const n1 = Math.sin(i * 1.9 + phase * 2.13 + seedOffset);
      const n2 = Math.cos(i * 4.7 - phase * 1.67 + seedOffset * 1.3);
      const spike = Math.abs(n1 * n2) > 0.48 ? n1 * amp * 1.75 : (n1 + n2) * amp * 0.45;
      const r = radius + spike;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  };

  ctx.shadowColor = arcColor;
  ctx.shadowBlur = glowStrength;
  drawBolt(0, arcColor, Math.max(4, borderWidth * 0.44), borderWidth * 0.58);
  drawBolt(7.1, arcColor, Math.max(3, borderWidth * 0.28), borderWidth * 0.76);

  ctx.shadowColor = coreColor;
  ctx.shadowBlur = 10;
  drawBolt(0, coreColor, Math.max(2, borderWidth * 0.16), borderWidth * 0.58);

  // Bright energy nodes at occasional arc crests
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + timeSec * speed * 1.4;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    ctx.fillStyle = coreColor;
    ctx.shadowColor = arcColor;
    ctx.shadowBlur = 22;
    drawFourPointSpark(ctx, x, y, borderWidth * 0.55);
  }
  ctx.restore();
}

/**
 * Draws a smooth spinning iridescent rainbow shimmer ring using conic gradients.
 */
function drawRainbowShimmerRing(
  ctx: CanvasRenderingContext2D,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
  timeSec: number,
  speed: number,
) {
  ctx.save();
  const rotAngle = timeSec * speed * ((Math.PI * 2) / 3);
  ctx.rotate(rotAngle);

  let strokeStyle: string | CanvasGradient;
  if (typeof ctx.createConicGradient === 'function') {
    const conic = ctx.createConicGradient(0, 0, 0);
    preset.colors.forEach((c, idx) => {
      conic.addColorStop(idx / (preset.colors.length - 1), c);
    });
    strokeStyle = conic;
  } else {
    strokeStyle = buildLinearGrad(ctx, radius, preset.colors);
  }

  ctx.shadowColor = preset.glowColor;
  ctx.shadowBlur = glowStrength + 8;
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = borderWidth;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Soft white orbiting specular shimmer arcs
  ctx.shadowColor = '#FFFFFF';
  ctx.shadowBlur = 18;
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = Math.max(3, borderWidth * 0.28);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, radius, -0.42, 0.42);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius, Math.PI - 0.35, Math.PI + 0.35);
  ctx.stroke();

  // Crisp inner white rim
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = Math.max(1.5, borderWidth * 0.12);
  ctx.beginPath();
  ctx.arc(0, 0, radius - borderWidth * 0.36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws ornate golden/platinum royal filigree double-frame with studs and cardinal jewels.
 */
function drawRoyalFiligreeRing(
  ctx: CanvasRenderingContext2D,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
) {
  const grad = buildLinearGrad(ctx, radius, preset.colors);
  const bright = preset.colors[0] || '#FEF08A';
  const accent = preset.colors[1] || '#F59E0B';

  ctx.save();
  // Outer thick sculpted rim
  ctx.shadowColor = preset.glowColor;
  ctx.shadowBlur = glowStrength;
  ctx.strokeStyle = grad;
  ctx.lineWidth = Math.max(6, borderWidth * 0.6);
  ctx.beginPath();
  ctx.arc(0, 0, radius + borderWidth * 0.18, 0, Math.PI * 2);
  ctx.stroke();

  // Recessed inner delicate ring
  ctx.shadowBlur = glowStrength * 0.35;
  ctx.lineWidth = Math.max(2.5, borderWidth * 0.22);
  ctx.strokeStyle = bright;
  ctx.beginPath();
  ctx.arc(0, 0, radius - borderWidth * 0.52, 0, Math.PI * 2);
  ctx.stroke();

  // Embossed decorative diamond beads around perimeter
  const beadCount = 24;
  ctx.shadowBlur = 10;
  for (let i = 0; i < beadCount; i++) {
    const a = (i / beadCount) * Math.PI * 2;
    const bx = Math.cos(a) * (radius - borderWidth * 0.18);
    const by = Math.sin(a) * (radius - borderWidth * 0.18);
    const isCardinal = i % 6 === 0;

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(a + Math.PI / 4);
    ctx.fillStyle = isCardinal ? '#FFFFFF' : bright;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    const s = isCardinal ? borderWidth * 0.34 : borderWidth * 0.18;
    ctx.fillRect(-s, -s, s * 2, s * 2);
    ctx.strokeRect(-s, -s, s * 2, s * 2);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Draws a pearl/diamond beaded luxury halo border.
 */
function drawBeadedRing(
  ctx: CanvasRenderingContext2D,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
) {
  const grad = buildLinearGrad(ctx, radius, preset.colors);
  ctx.save();
  ctx.shadowColor = preset.glowColor;
  ctx.shadowBlur = glowStrength;
  ctx.strokeStyle = grad;
  ctx.lineWidth = Math.max(3, borderWidth * 0.28);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  const count = 36;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    const r = i % 2 === 0 ? borderWidth * 0.34 : borderWidth * 0.2;
    ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : preset.colors[1] || '#FDE047';
    ctx.shadowBlur = i % 2 === 0 ? 14 : 6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Main border renderer entrypoint covering all 28 DP presets.
 */
export function drawDpBorder(
  ctx: CanvasRenderingContext2D,
  center: number,
  radius: number,
  borderWidth: number,
  glowStrength: number,
  preset: DPBorderPreset,
  timeSec: number,
  rotatingRing: boolean,
  speed: number,
) {
  if (preset.style === 'none') return;

  ctx.save();
  ctx.translate(center, center);

  if (preset.style === 'fire') {
    drawFireRing(ctx, radius, borderWidth, glowStrength, preset, timeSec, speed);
    ctx.restore();
    return;
  }

  if (preset.style === 'lightning') {
    drawLightningRing(ctx, radius, borderWidth, glowStrength, preset, timeSec, speed);
    ctx.restore();
    return;
  }

  if (preset.style === 'rainbow') {
    drawRainbowShimmerRing(ctx, radius, borderWidth, glowStrength, preset, timeSec, speed);
    ctx.restore();
    return;
  }

  if (preset.style === 'royal-filigree') {
    if (rotatingRing) ctx.rotate(timeSec * speed * 0.55);
    drawRoyalFiligreeRing(ctx, radius, borderWidth, glowStrength, preset);
    ctx.restore();
    return;
  }

  if (preset.style === 'beaded') {
    if (rotatingRing) ctx.rotate(timeSec * speed * 0.65);
    drawBeadedRing(ctx, radius, borderWidth, glowStrength, preset);
    ctx.restore();
    return;
  }

  const rotAngle = rotatingRing || preset.style === 'dashed'
    ? timeSec * speed * ((Math.PI * 2) / (preset.style === 'dashed' ? 6 : 3))
    : 0;
  if (rotAngle !== 0) ctx.rotate(rotAngle);

  const strokeGrad = buildLinearGrad(ctx, radius, preset.colors);
  ctx.shadowColor = preset.glowColor;
  ctx.shadowBlur = glowStrength;
  ctx.strokeStyle = strokeGrad;
  ctx.lineCap = 'round';

  if (preset.style === 'dashed') {
    ctx.lineWidth = borderWidth;
    ctx.setLineDash([42, 24]);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  } else if (preset.style === 'double') {
    ctx.lineWidth = Math.max(6, borderWidth * 0.55);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowBlur = glowStrength * 0.45;
    ctx.lineWidth = Math.max(3, borderWidth * 0.25);
    ctx.beginPath();
    ctx.arc(0, 0, radius - borderWidth * 0.9, 0, Math.PI * 2);
    ctx.stroke();
  } else if (preset.style === 'triple') {
    ctx.lineWidth = Math.max(5, borderWidth * 0.42);
    ctx.beginPath();
    ctx.arc(0, 0, radius + borderWidth * 0.28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowBlur = glowStrength * 0.4;
    ctx.lineWidth = Math.max(2.5, borderWidth * 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, radius - borderWidth * 0.25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = preset.colors[0] || '#FFFFFF';
    ctx.lineWidth = Math.max(2, borderWidth * 0.14);
    ctx.beginPath();
    ctx.arc(0, 0, radius - borderWidth * 0.72, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.lineWidth = borderWidth;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    if (rotatingRing) {
      ctx.shadowColor = '#FFFFFF';
      ctx.shadowBlur = glowStrength * 0.7;
      ctx.lineWidth = Math.max(4, borderWidth * 0.38);
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.arc(0, 0, radius, -0.5, 0.55);
      ctx.stroke();
    } else {
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = Math.max(2, borderWidth * 0.16);
      ctx.strokeStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Optional shimmering particle halo orbiting directly along the circular DP ring perimeter.
 */
export function drawRingParticleAura(
  ctx: CanvasRenderingContext2D,
  center: number,
  radius: number,
  borderWidth: number,
  timeSec: number,
  speed: number,
  glowColor: string,
) {
  const t = timeSec * speed;
  ctx.save();
  ctx.translate(center, center);

  // Orbiting glowing dust & diamond flares around the ring
  const orbCount = 18;
  for (let i = 0; i < orbCount; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const baseAngle = (i / orbCount) * Math.PI * 2 + t * 0.75 * dir;
    const radialWobble = Math.sin(t * 2.8 + i * 1.9) * (borderWidth * 0.85);
    const r = radius + radialWobble;
    const x = Math.cos(baseAngle) * r;
    const y = Math.sin(baseAngle) * r;
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.5 + i * 2.1);

    ctx.globalAlpha = 0.35 + pulse * 0.65;
    ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#FFD166' : glowColor;
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 18;

    if (i % 3 === 0) {
      drawFourPointSpark(ctx, x, y, 7 + pulse * 10);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 3.2 + pulse * 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Two bright sweeping comet heads trailing the ring
  [0, Math.PI].forEach((offset) => {
    const headAngle = t * 1.9 + offset;
    for (let k = 0; k < 6; k++) {
      const a = headAngle - k * 0.08;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius;
      ctx.globalAlpha = (1 - k / 6) * 0.88;
      ctx.fillStyle = k === 0 ? '#FFFFFF' : glowColor;
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(x, y, (1 - k / 6) * (borderWidth * 0.36 + 3), 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.restore();
}
