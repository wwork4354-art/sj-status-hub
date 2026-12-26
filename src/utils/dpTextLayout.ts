export function containsUrdu(text: string): boolean {
  return /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
}

/**
 * Returns the usable horizontal width (chord) of the circle at vertical position `y`,
 * keeping a generous margin inside the glowing border so letters never clip.
 */
function getCircleSafeWidth(
  y: number,
  center: number,
  innerRadius: number,
  sideMargin: number,
): number {
  const usableRadius = Math.max(80, innerRadius - sideMargin);
  const dy = Math.abs(y - center);
  if (dy >= usableRadius * 0.96) {
    return usableRadius * 0.45;
  }
  return 2 * Math.sqrt(usableRadius * usableRadius - dy * dy);
}

/**
 * Breaks a single paragraph into word-wrapped lines fitting within `maxWidth`,
 * balancing line lengths when wrapping into 2 or 3 lines.
 */
function wrapParagraph(
  ctx: CanvasRenderingContext2D,
  paragraph: string,
  maxWidth: number,
): string[] {
  const trimmed = paragraph.trim();
  if (!trimmed) return [];
  if (ctx.measureText(trimmed).width <= maxWidth) return [trimmed];

  const words = trimmed.split(/\s+/);
  if (words.length === 1) {
    const chars = Array.from(words[0]);
    const chunks: string[] = [];
    let current = '';
    for (const ch of chars) {
      const candidate = current + ch;
      if (current && ctx.measureText(candidate).width > maxWidth) {
        chunks.push(current);
        current = ch;
      } else {
        current = candidate;
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  const greedyLines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      greedyLines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) greedyLines.push(line);

  if (greedyLines.length === 2) {
    let bestSplit = -1;
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i++) {
      const left = words.slice(0, i).join(' ');
      const right = words.slice(i).join(' ');
      const lw = ctx.measureText(left).width;
      const rw = ctx.measureText(right).width;
      if (lw <= maxWidth && rw <= maxWidth) {
        const diff = Math.abs(lw - rw);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSplit = i;
        }
      }
    }
    if (bestSplit !== -1) {
      return [words.slice(0, bestSplit).join(' '), words.slice(bestSplit).join(' ')];
    }
  }

  if (greedyLines.length === 3 && words.length >= 3) {
    let bestI = -1;
    let bestJ = -1;
    let bestMax = Infinity;
    for (let i = 1; i < words.length - 1; i++) {
      const l1 = words.slice(0, i).join(' ');
      const w1 = ctx.measureText(l1).width;
      if (w1 > maxWidth) break;
      for (let j = i + 1; j < words.length; j++) {
        const l2 = words.slice(i, j).join(' ');
        const l3 = words.slice(j).join(' ');
        const w2 = ctx.measureText(l2).width;
        const w3 = ctx.measureText(l3).width;
        if (w2 <= maxWidth && w3 <= maxWidth) {
          const spread = Math.max(w1, w2, w3) - Math.min(w1, w2, w3);
          if (spread < bestMax) {
            bestMax = spread;
            bestI = i;
            bestJ = j;
          }
        }
      }
    }
    if (bestI !== -1 && bestJ !== -1) {
      return [
        words.slice(0, bestI).join(' '),
        words.slice(bestI, bestJ).join(' '),
        words.slice(bestJ).join(' '),
      ];
    }
  }

  return greedyLines;
}

export interface WrappedLayout {
  lines: string[];
  fontSize: number;
  lineHeight: number;
  centerY: number;
}

export function layoutPoetryInCircle(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  fontWeight: string,
  fontFamily: string,
  requestedSize: number,
  targetYPercent: number,
  center: number,
  innerRadius: number,
  useUrdu: boolean,
): WrappedLayout {
  const paragraphs = rawText
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const lineFactor = useUrdu ? 1.82 : 1.24;
  const sideMargin = Math.max(48, innerRadius * 0.13);
  const verticalMargin = Math.max(54, innerRadius * 0.14);
  const maxLinesAllowed = Math.max(3, paragraphs.length);
  const minFontSize = 24;

  for (let size = requestedSize; size >= minFontSize; size -= 2) {
    ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
    const lineHeight = size * lineFactor;

    const desiredCenterY = (targetYPercent / 100) * (center * 2);
    const estLinesCount = Math.min(maxLinesAllowed, Math.max(1, paragraphs.length));
    const estHalfH = ((estLinesCount - 1) * lineHeight) / 2 + size * (useUrdu ? 0.72 : 0.62);
    const minCY = center - innerRadius + verticalMargin + estHalfH;
    const maxCY = center + innerRadius - verticalMargin - estHalfH;
    const clampedCY = minCY <= maxCY ? Math.max(minCY, Math.min(maxCY, desiredCenterY)) : center;

    const safeHalfH = Math.max(0, (estLinesCount - 1) * lineHeight * 0.5);
    const topChord = getCircleSafeWidth(clampedCY - safeHalfH, center, innerRadius, sideMargin);
    const botChord = getCircleSafeWidth(clampedCY + safeHalfH, center, innerRadius, sideMargin);
    const safeWidth = Math.max(180, Math.min(topChord, botChord));

    const lines: string[] = [];
    for (const para of paragraphs) {
      lines.push(...wrapParagraph(ctx, para, safeWidth));
    }

    if (lines.length === 0) {
      return { lines: [], fontSize: size, lineHeight, centerY: clampedCY };
    }

    const halfBlockH = ((lines.length - 1) * lineHeight) / 2 + size * (useUrdu ? 0.72 : 0.62);
    const realMinCY = center - innerRadius + verticalMargin + halfBlockH;
    const realMaxCY = center + innerRadius - verticalMargin - halfBlockH;
    const realCY =
      realMinCY <= realMaxCY ? Math.max(realMinCY, Math.min(realMaxCY, desiredCenterY)) : center;

    const allLinesFit =
      lines.length <= maxLinesAllowed &&
      halfBlockH * 2 <= (innerRadius - verticalMargin) * 1.92 &&
      lines.every((ln, idx) => {
        const lineY = realCY + (idx - (lines.length - 1) / 2) * lineHeight;
        const rowPadY = size * (useUrdu ? 0.42 : 0.34);
        const wTop = getCircleSafeWidth(lineY - rowPadY, center, innerRadius, sideMargin);
        const wBot = getCircleSafeWidth(lineY + rowPadY, center, innerRadius, sideMargin);
        return ctx.measureText(ln).width <= Math.min(wTop, wBot);
      });

    if (allLinesFit || size <= minFontSize) {
      return { lines, fontSize: size, lineHeight, centerY: realCY };
    }
  }

  ctx.font = `${fontWeight} ${minFontSize}px ${fontFamily}`;
  return {
    lines: paragraphs.flatMap((p) => wrapParagraph(ctx, p, innerRadius * 1.35)),
    fontSize: minFontSize,
    lineHeight: minFontSize * lineFactor,
    centerY: (targetYPercent / 100) * (center * 2),
  };
}

export function drawCrownEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 22;

  const w = size;
  const h = size * 0.62;
  ctx.beginPath();
  ctx.moveTo(-w * 0.5, h * 0.45);
  ctx.lineTo(-w * 0.42, -h * 0.35);
  ctx.lineTo(-w * 0.18, h * 0.05);
  ctx.lineTo(0, -h * 0.55);
  ctx.lineTo(w * 0.18, h * 0.05);
  ctx.lineTo(w * 0.42, -h * 0.35);
  ctx.lineTo(w * 0.5, h * 0.45);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.roundRect(-w * 0.48, h * 0.52, w * 0.96, h * 0.16, 8);
  ctx.fill();
  ctx.restore();
}
