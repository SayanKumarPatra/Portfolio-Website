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

export function readFileAsDataUrl(file: File): Promise<string> {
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

export async function convertPdfToImages(
  file: File,
  onProgress?: (progress: ConversionProgress) => void
): Promise<ConvertedPdfResult> {
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Selected file is not a valid PDF.');
  }
  if (file.size > FILE_LIMITS.maxPdfBytes) {
    throw new Error('PDF file exceeds the 15 MB processing limit.');
  }

  onProgress?.({ stage: 'reading', currentPage: 0, totalPages: 1, percent: 5 });

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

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

  await loadingTask.destroy();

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
}

export async function optimizeCertificateImage(file: File): Promise<OptimizedImageResult> {
  if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
    throw new Error('Only PNG, JPG, WEBP, or GIF images are supported.');
  }
  if (file.size > FILE_LIMITS.maxImageBytes) {
    throw new Error('Image file must be 12 MB or smaller.');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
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
