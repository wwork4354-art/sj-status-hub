import { applyPalette, GIFEncoder, quantize } from 'gifenc';

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function makeSlug(text: string): string {
  return (text.trim().replace(/[^\w]+/g, '-').toLowerCase() || 'jatt-dp').slice(0, 24);
}

export function exportCanvasPng(canvas: HTMLCanvasElement, nameHint: string) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    triggerDownload(blob, `${makeSlug(nameHint)}-neon-dp.png`);
  }, 'image/png');
}

/**
 * Records a crisp 3-second WebM video directly from the live canvas stream.
 */
export async function exportCanvasWebM(
  canvas: HTMLCanvasElement,
  renderAtTime: (tSec: number) => void,
  nameHint: string,
  onProgress: (pct: number) => void,
): Promise<boolean> {
  if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
    return false;
  }

  const mimeCandidates = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
  if (!mimeType) return false;

  const stream = canvas.captureStream(30);
  const chunks: Blob[] = [];
  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 3_500_000,
  });

  return new Promise((resolve) => {
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const blob = new Blob(chunks, { type: mimeType });
      triggerDownload(blob, `${makeSlug(nameHint)}-animated-dp.webm`);
      onProgress(100);
      resolve(true);
    };

    recorder.onerror = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      resolve(false);
    };

    const durationMs = 3000;
    const startPerf = performance.now();
    recorder.start(100);

    const step = (now: number) => {
      const elapsed = now - startPerf;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      renderAtTime(elapsed / 1000);
      onProgress(pct);
      if (elapsed < durationMs) {
        requestAnimationFrame(step);
      } else {
        recorder.stop();
      }
    };

    requestAnimationFrame(step);
  });
}

/**
 * Encodes a real pure-JS animated GIF (360×360, 24 frames, 3.0s loop) via gifenc.
 * Works across all browsers, WhatsApp, Telegram, and mobile devices with zero API keys.
 */
export async function exportCanvasGif(
  sourceCanvas: HTMLCanvasElement,
  renderAtTime: (tSec: number) => void,
  nameHint: string,
  onProgress: (pct: number) => void,
): Promise<void> {
  const gifSize = 360;
  const totalFrames = 24;
  const durationSec = 3.0;
  const delayMs = Math.round((durationSec / totalFrames) * 1000);

  const off = document.createElement('canvas');
  off.width = gifSize;
  off.height = gifSize;
  const octx = off.getContext('2d', { willReadFrequently: true });
  if (!octx) return;

  const encoder = GIFEncoder();

  for (let i = 0; i < totalFrames; i++) {
    const t = (i / totalFrames) * durationSec;
    renderAtTime(t);

    octx.clearRect(0, 0, gifSize, gifSize);
    // Solid dark base keeps GIF crisp and artifact-free everywhere
    octx.fillStyle = '#07090E';
    octx.fillRect(0, 0, gifSize, gifSize);
    octx.drawImage(sourceCanvas, 0, 0, gifSize, gifSize);

    const { data } = octx.getImageData(0, 0, gifSize, gifSize);
    const palette = quantize(data, 128);
    const index = applyPalette(data, palette);

    encoder.writeFrame(index, gifSize, gifSize, {
      palette,
      delay: delayMs,
      repeat: 0,
    });

    onProgress(Math.round(((i + 1) / totalFrames) * 100));
    // Yield to browser paint loop so UI progress bar updates smoothly
    await new Promise((r) => setTimeout(r, 0));
  }

  encoder.finish();
  const bytes = encoder.bytes();
  const blob = new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], {
    type: 'image/gif',
  });
  triggerDownload(blob, `${makeSlug(nameHint)}-animated-dp.gif`);
}
