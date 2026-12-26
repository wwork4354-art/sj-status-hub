import { DPAnimationState } from '../types/app';

interface ParticleSeed {
  x: number; // -1..1
  phase: number; // 0..1
  size: number;
  speed: number;
  sway: number;
  color: string;
}

const HEART_SEEDS: ParticleSeed[] = Array.from({ length: 14 }, (_, i) => ({
  x: ((i * 37) % 100) / 50 - 1,
  phase: ((i * 19) % 100) / 100,
  size: 16 + (i % 4) * 7,
  speed: 0.72 + (i % 5) * 0.14,
  sway: 18 + (i % 3) * 14,
  color: i % 3 === 0 ? '#FF4D6D' : i % 3 === 1 ? '#FF758F' : '#FF2A54',
}));

const SPARKLE_SEEDS: ParticleSeed[] = Array.from({ length: 24 }, (_, i) => ({
  x: Math.cos(i * 2.399) * Math.sqrt((i + 1) / 24) * 0.88,
  phase: ((i * 29) % 100) / 100,
  size: 10 + (i % 4) * 5,
  speed: 0.8 + (i % 4) * 0.35,
  sway: Math.sin(i * 2.399) * Math.sqrt((i + 1) / 24) * 0.88, // reused as y offset
  color: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#00E5FF' : '#FFD166',
}));

const FIRE_SEEDS: ParticleSeed[] = Array.from({ length: 30 }, (_, i) => ({
  x: ((i * 53) % 100) / 50 - 1,
  phase: ((i * 17) % 100) / 100,
  size: 6 + (i % 5) * 3.5,
  speed: 0.85 + (i % 4) * 0.22,
  sway: 16 + (i % 4) * 10,
  color: i % 3 === 0 ? '#FEF08A' : i % 3 === 1 ? '#F97316' : '#EF4444',
}));

function drawHeartShape(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x - s * 0.65, y - s * 0.15, x - s * 0.55, y - s * 0.85, x, y - s * 0.4);
  ctx.bezierCurveTo(x + s * 0.55, y - s * 0.85, x + s * 0.65, y - s * 0.15, x, y + s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const inner = r * 0.26;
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
 * Draws seamless loopable animated particles inside the clipped circular DP frame.
 * `t` is normalized progress time in seconds.
 */
export function drawAnimatedParticles(
  ctx: CanvasRenderingContext2D,
  center: number,
  radius: number,
  t: number,
  anim: DPAnimationState,
) {
  const time = t * anim.speed;

  // Floating glowing hearts
  if (anim.hearts) {
    ctx.save();
    for (const p of HEART_SEEDS) {
      const progress = (p.phase + time * 0.26 * p.speed) % 1;
      const y = center + radius - progress * radius * 2.15;
      const x = center + p.x * radius * 0.78 + Math.sin(progress * Math.PI * 2 + p.phase * 6.28) * p.sway;
      const fade = Math.sin(progress * Math.PI);
      ctx.globalAlpha = Math.max(0, fade * 0.85);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 16;
      drawHeartShape(ctx, x, y, p.size * (0.85 + fade * 0.3));
    }
    ctx.restore();
  }

  // Twinkling sparkles & diamond stars
  if (anim.sparkles) {
    ctx.save();
    for (const p of SPARKLE_SEEDS) {
      const cycle = (p.phase + time * 0.42 * p.speed) % 1;
      const twinkle = Math.pow(Math.sin(cycle * Math.PI), 2);
      if (twinkle < 0.08) continue;
      const x = center + p.x * radius;
      const y = center + p.sway * radius;
      ctx.globalAlpha = twinkle * 0.92;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 18;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(cycle * Math.PI * 0.5);
      drawFourPointStar(ctx, 0, 0, p.size * (0.55 + twinkle * 0.75));
      ctx.restore();
    }
    ctx.restore();
  }

  // Rising fire embers along the lower arc
  if (anim.fire) {
    ctx.save();
    // Subtle warm bottom glow bed
    const fireBed = ctx.createRadialGradient(
      center,
      center + radius * 0.95,
      radius * 0.05,
      center,
      center + radius * 0.8,
      radius * 0.75,
    );
    const pulse = 0.24 + Math.sin(time * 4.5) * 0.06;
    fireBed.addColorStop(0, `rgba(255, 115, 0, ${pulse})`);
    fireBed.addColorStop(0.55, `rgba(239, 68, 68, ${pulse * 0.42})`);
    fireBed.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = fireBed;
    ctx.fillRect(center - radius, center - radius, radius * 2, radius * 2);

    for (const p of FIRE_SEEDS) {
      const progress = (p.phase + time * 0.42 * p.speed) % 1;
      const y = center + radius * 0.98 - progress * radius * 1.45;
      const x =
        center +
        p.x * radius * 0.84 +
        Math.sin(progress * Math.PI * 3 + p.phase * 6.28) * p.sway;
      const fade = Math.sin(progress * Math.PI);
      const r = p.size * (1 - progress * 0.55);
      ctx.globalAlpha = Math.max(0, fade * 0.95);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(2, r), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
