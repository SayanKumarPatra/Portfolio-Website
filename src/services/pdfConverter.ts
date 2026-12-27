import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

export const FILE_LIMITS = {
  maxPdfBytes: 15 * 1024 * 1024,
  maxStoredOriginalPdfBytes: 4 * 1024 * 1024,
  maxImageBytes: 12 * 1024 * 1024,
  maxPdfPages: 12,
  fullImageMaxWidth: 1400,
  thumbnailMaxWidth: 420,
  logoMaxSize: 256,
} as const;

export interface ConvertedPage {
  pageNumber: number;
  dataUrl: string;
  mimeType: string;
  width: number;
  height: number;
}

export interface ConvertedPdfResult {
  pages: ConvertedPage[];
  thumbnail: ConvertedPage;
  originalPdfDataUrl?: string;
  originalPdfName: string;
  originalPdfSize: number;
  originalPdfSkippedReason?: string;
  extractedText?: string;
  recoveredAsImage?: boolean;
}

export interface OptimizedImageResult {
  full: ConvertedPage;
  thumbnail: ConvertedPage;
}

export interface ConversionProgress {
  stage: 'reading' | 'rendering' | 'thumbnail' | 'done';
  currentPage: number;
  totalPages: number;
  percent: number;
}

export type DetectedFileKind =
  | { kind: 'pdf'; offset: number }
  | { kind: 'image'; mimeType: string }
  | { kind: 'html' }
  | { kind: 'zip' }
  | { kind: 'empty' }
  | { kind: 'unknown' };

let webpSupportedCache: boolean | null = null;

function supportsWebpExport(): boolean {
  if (webpSupportedCache !== null) return webpSupportedCache;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 4;
    webpSupportedCache = canvas.toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    webpSupportedCache = false;
  }
  return webpSupportedCache;
}

function encodeCanvas(
  canvas: HTMLCanvasElement,
  quality: number
): { dataUrl: string; mimeType: string } {
  if (supportsWebpExport()) {
    const dataUrl = canvas.toDataURL('image/webp', quality);
    if (dataUrl.startsWith('data:image/webp')) {
      return { dataUrl, mimeType: 'image/webp' };
    }
  }
  return {
    dataUrl: canvas.toDataURL('image/png'),
    mimeType: 'image/png',
  };
}

export function detectFileKindFromBytes(bytes: Uint8Array): DetectedFileKind {
  if (bytes.length === 0) return { kind: 'empty' };

  // PNG: 89 50 4E 47
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return { kind: 'image', mimeType: 'image/png' };
  }

  // JPEG: FF D8 FF
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { kind: 'image', mimeType: 'image/jpeg' };
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { kind: 'image', mimeType: 'image/webp' };
  }

  // GIF: GIF8
  if (
    bytes.length >= 6 &&
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return { kind: 'image', mimeType: 'image/gif' };
  }

  // ZIP / DOCX / ODT: PK\x03\x04
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    bytes[2] === 0x03 &&
    bytes[3] === 0x04
  ) {
    return { kind: 'zip' };
  }

  // Search for %PDF- header within first 2048 bytes (handles leading BOM/whitespace/junk)
  const searchLimit = Math.min(bytes.length - 5, 2048);
  for (let i = 0; i <= searchLimit; i++) {
    if (
      bytes[i] === 0x25 && // %
      bytes[i + 1] === 0x50 && // P
      bytes[i + 2] === 0x44 && // D
      bytes[i + 3] === 0x46 && // F
      bytes[i + 4] === 0x2d // -
    ) {
      return { kind: 'pdf', offset: i };
    }
  }

  // HTML error page saved with .pdf extension
  const headText = new TextDecoder('latin1')
    .decode(bytes.subarray(0, Math.min(bytes.length, 256)))
    .trimStart()
    .toLowerCase();
  if (headText.startsWith('<!doctype html') || headText.startsWith('<html') || headText.startsWith('<head')) {
    return { kind: 'html' };
  }

  return { kind: 'unknown' };
}

export function readFileAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file data.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode the selected image file.'));
    img.src = src;
  });
}

function createScaledCanvasFromCanvas(
  source: HTMLCanvasElement,
  maxWidth: number
): HTMLCanvasElement {
  if (source.width <= maxWidth) return source;
  const ratio = maxWidth / source.width;
  const target = document.createElement('canvas');
  target.width = Math.max(1, Math.round(source.width * ratio));
  target.height = Math.max(1, Math.round(source.height * ratio));
  const ctx = target.getContext('2d');
  if (!ctx) return source;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, target.width, target.height);
  ctx.drawImage(source, 0, 0, target.width, target.height);
  return target;
}

function formatFriendlyPdfError(err: unknown, detected: DetectedFileKind): string {
  if (detected.kind === 'empty') {
    return 'This file is empty (0 bytes). Please choose a valid certificate PDF or image.';
  }
  if (detected.kind === 'html') {
    return 'This file is actually a webpage (HTML) saved as .pdf, not a real PDF. Please re-download the PDF or upload a PNG/JPG screenshot.';
  }
  if (detected.kind === 'zip') {
    return 'This file looks like a ZIP/DOCX document renamed as .pdf. Please export it as a PDF or upload a PNG/JPG image.';
  }
  const msg = err instanceof Error ? err.message : String(err ?? '');
  if (/password/i.test(msg)) {
    return 'This PDF is password-protected. Remove the password or upload a PNG/JPG screenshot instead.';
  }
  if (/invalid pdf|format|xref|missing pdf/i.test(msg) || detected.kind === 'unknown') {
    return 'This PDF file has an invalid or damaged structure. Open it in a PDF viewer and save via Print → Save as PDF, or upload a PNG/JPG image instead.';
  }
  return msg || 'Could not process this PDF file.';
}

async function optimizeImageBlob(blob: Blob): Promise<OptimizedImageResult> {
  const rawDataUrl = await readFileAsDataUrl(blob);
  const img = await loadImageElement(rawDataUrl);

  const fullScale = Math.min(1, FILE_LIMITS.fullImageMaxWidth / Math.max(1, img.naturalWidth));
  const fullCanvas = document.createElement('canvas');
  fullCanvas.width = Math.max(1, Math.round(img.naturalWidth * fullScale));
  fullCanvas.height = Math.max(1, Math.round(img.naturalHeight * fullScale));
  const fullCtx = fullCanvas.getContext('2d');
  if (!fullCtx) throw new Error('Canvas rendering context unavailable.');
  fullCtx.drawImage(img, 0, 0, fullCanvas.width, fullCanvas.height);

  const fullEncoded = encodeCanvas(fullCanvas, 0.84);

  const thumbCanvas = createScaledCanvasFromCanvas(fullCanvas, FILE_LIMITS.thumbnailMaxWidth);
  const thumbEncoded = encodeCanvas(thumbCanvas, 0.72);

  const result: OptimizedImageResult = {
    full: {
      pageNumber: 1,
      dataUrl: fullEncoded.dataUrl,
      mimeType: fullEncoded.mimeType,
      width: fullCanvas.width,
      height: fullCanvas.height,
    },
    thumbnail: {
      pageNumber: 1,
      dataUrl: thumbEncoded.dataUrl,
      mimeType: thumbEncoded.mimeType,
      width: thumbCanvas.width,
      height: thumbCanvas.height,
    },
  };

  fullCanvas.width = 0;
  fullCanvas.height = 0;
  if (thumbCanvas !== fullCanvas) {
    thumbCanvas.width = 0;
    thumbCanvas.height = 0;
  }

  return result;
}

export async function convertPdfToImages(
  file: File,
  onProgress?: (progress: ConversionProgress) => void
): Promise<ConvertedPdfResult> {
  if (file.size > FILE_LIMITS.maxPdfBytes) {
    throw new Error('PDF file exceeds the 15 MB processing limit.');
  }

  onProgress?.({ stage: 'reading', currentPage: 0, totalPages: 1, percent: 5 });

  const arrayBuffer = await file.arrayBuffer();
  const rawBytes = new Uint8Array(arrayBuffer);
  const detected = detectFileKindFromBytes(rawBytes);

  if (detected.kind === 'empty' || detected.kind === 'html' || detected.kind === 'zip') {
    throw new Error(formatFriendlyPdfError(null, detected));
  }

  // Real image file renamed with .pdf extension — process seamlessly as an image
  if (detected.kind === 'image') {
    const imageBlob = new Blob([rawBytes], { type: detected.mimeType });
    const optimized = await optimizeImageBlob(imageBlob);
    onProgress?.({ stage: 'done', currentPage: 1, totalPages: 1, percent: 100 });
    return {
      pages: [optimized.full],
      thumbnail: optimized.thumbnail,
      originalPdfName: file.name,
      originalPdfSize: file.size,
      originalPdfSkippedReason:
        'This file was actually an image saved with a .pdf extension, so it was converted cleanly as a high-quality certificate image.',
      recoveredAsImage: true,
    };
  }

  if (detected.kind === 'unknown') {
    throw new Error(formatFriendlyPdfError(null, detected));
  }

  // Slice off any leading BOM / junk bytes before %PDF-
  const pdfBytes = detected.offset > 0 ? rawBytes.slice(detected.offset) : rawBytes;

  let loadingTask = pdfjsLib.getDocument({
    data: pdfBytes.slice(),
    stopAtErrors: false,
    useSystemFonts: true,
  });
  let pdf: Awaited<typeof loadingTask.promise>;

  try {
    pdf = await loadingTask.promise;
  } catch (err) {
    try {
      await loadingTask.destroy();
    } catch {
      // ignore cleanup error
    }
    throw new Error(formatFriendlyPdfError(err, detected));
  }

  try {
    const totalPages = Math.min(pdf.numPages, FILE_LIMITS.maxPdfPages);
    if (totalPages < 1) {
      throw new Error('PDF appears to have no pages.');
    }

    const pages: ConvertedPage[] = [];
    const extractedTextChunks: string[] = [];
    let firstPageCanvas: HTMLCanvasElement | null = null;

    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber++) {
      onProgress?.({
        stage: 'rendering',
        currentPage: pageNumber,
        totalPages,
        percent: Math.round(10 + ((pageNumber - 1) / totalPages) * 72),
      });

      const page = await pdf.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      const targetScale = Math.min(
        2.4,
        Math.max(1, FILE_LIMITS.fullImageMaxWidth / Math.max(1, baseViewport.width))
      );
      const viewport = page.getViewport({ scale: targetScale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas rendering context unavailable in this browser.');
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({
        canvasContext: ctx,
        viewport,
        canvas,
      }).promise;

      const encoded = encodeCanvas(canvas, 0.82);
      pages.push({
        pageNumber,
        dataUrl: encoded.dataUrl,
        mimeType: encoded.mimeType,
        width: canvas.width,
        height: canvas.height,
      });

      if (pageNumber <= 2) {
        try {
          const textContent = await page.getTextContent();
          const lineText = textContent.items
            .map((item) => ('str' in item && typeof item.str === 'string' ? item.str : ''))
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
          if (lineText) extractedTextChunks.push(lineText);
        } catch {
          // Text layer extraction is best-effort; OCR fallback handles scanned PDFs.
        }
      }

      if (pageNumber === 1) {
        firstPageCanvas = canvas;
      } else {
        canvas.width = 0;
        canvas.height = 0;
      }
      page.cleanup();
    }

    onProgress?.({ stage: 'thumbnail', currentPage: totalPages, totalPages, percent: 88 });

    const thumbCanvas = createScaledCanvasFromCanvas(
      firstPageCanvas ?? document.createElement('canvas'),
      FILE_LIMITS.thumbnailMaxWidth
    );
    const thumbEncoded = encodeCanvas(thumbCanvas, 0.72);
    const thumbnail: ConvertedPage = {
      pageNumber: 1,
      dataUrl: thumbEncoded.dataUrl,
      mimeType: thumbEncoded.mimeType,
      width: thumbCanvas.width,
      height: thumbCanvas.height,
    };

    if (firstPageCanvas && thumbCanvas !== firstPageCanvas) {
      thumbCanvas.width = 0;
      thumbCanvas.height = 0;
    }
    if (firstPageCanvas) {
      firstPageCanvas.width = 0;
      firstPageCanvas.height = 0;
    }

    let originalPdfDataUrl: string | undefined;
    let originalPdfSkippedReason: string | undefined;

    if (file.size <= FILE_LIMITS.maxStoredOriginalPdfBytes) {
      originalPdfDataUrl = await readFileAsDataUrl(file);
    } else {
      originalPdfSkippedReason =
        'Original PDF is over 4 MB, so converted high-quality page images were saved without storing the raw PDF copy.';
    }

    onProgress?.({ stage: 'done', currentPage: totalPages, totalPages, percent: 100 });

    return {
      pages,
      thumbnail,
      originalPdfDataUrl,
      originalPdfName: file.name,
      originalPdfSize: file.size,
      originalPdfSkippedReason,
      extractedText: extractedTextChunks.join('\n').trim() || undefined,
    };
  } finally {
    try {
      await loadingTask.destroy();
    } catch {
      // ignore cleanup error
    }
  }
}

export async function optimizeCertificateImage(file: File): Promise<OptimizedImageResult> {
  if (file.size > FILE_LIMITS.maxImageBytes) {
    throw new Error('Image file must be 12 MB or smaller.');
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const detected = detectFileKindFromBytes(bytes);

  if (detected.kind === 'image') {
    return optimizeImageBlob(new Blob([bytes], { type: detected.mimeType }));
  }

  if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
    throw new Error('Only PNG, JPG, WEBP, or GIF images are supported.');
  }

  return optimizeImageBlob(file);
}

export async function optimizeOrganizationLogo(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|jpg|webp|svg\+xml)$/i.test(file.type)) {
    throw new Error('Logo must be PNG, JPG, WEBP, or SVG.');
  }
  if (file.size > 4 * 1024 * 1024) {
    throw new Error('Logo image must be 4 MB or smaller.');
  }
  const rawDataUrl = await readFileAsDataUrl(file);
  if (file.type === 'image/svg+xml') {
    return rawDataUrl;
  }
  const img = await loadImageElement(rawDataUrl);
  const ratio = Math.min(
    1,
    FILE_LIMITS.logoMaxSize / Math.max(img.naturalWidth, img.naturalHeight, 1)
  );
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(img.naturalWidth * ratio));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * ratio));
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawDataUrl;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const encoded = encodeCanvas(canvas, 0.86);
  canvas.width = 0;
  canvas.height = 0;
  return encoded.dataUrl;
}
