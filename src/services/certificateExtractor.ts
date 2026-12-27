import * as pdfjsLib from 'pdfjs-dist';
import { createWorker } from 'tesseract.js';
import { BACKEND_LIMITS, sanitizeExternalUrl } from './portfolioBackend';

export interface ExtractedCertificateInfo {
  title?: string;
  issuer?: string;
  recipientName?: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  source: 'pdf-text' | 'ocr' | 'none';
}

export interface ExtractionProgress {
  stage: 'pdf-text' | 'ocr' | 'parsing' | 'done';
  percent: number;
  label: string;
}

const MONTH_PATTERN =
  '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';

function cleanLine(raw: string): string {
  return raw
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[|•·]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isPlausibleHumanName(raw: string): boolean {
  const cleaned = raw.trim();
  if (cleaned.length < 4 || cleaned.length > 60) return false;
  if (/\d/.test(cleaned)) return false;
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 5) return false;
  // Reject common non-name certificate phrases
  if (
    /\b(certificate|completion|course|program|diploma|successfully|completed|issued|awarded|presented|online|training|institute|academy|university|college|education|private|limited|hereby|certifies)\b/i.test(
      cleaned
    )
  ) {
    return false;
  }
  return words.every((w) => /^[A-Za-z.'-]{1,24}$/.test(w));
}

function extractRecipientName(normalized: string, lines: string[]): string | undefined {
  const patterns = [
    /(?:this is to certify that|certifies that|certify that|proudly presented to|presented to|awarded to|conferred upon|granted to|issued to|earned by)\s+[:\-]?\s*(?:mr\.?|ms\.?|mrs\.?|miss|dr\.?|shri|smt\.?)?\s*([A-Za-z][A-Za-z.'\- ]{3,55}?)(?=\s+(?:has|have|for|on|in|from|successfully|completed|participated|attended|achieved|earned|is|was|son|daughter|bearing|id|roll|reg)\b|[,\n\r.;]|$)/i,
    /(?:recipient|name|student name|awardee)\s*[:\-]\s*(?:mr\.?|ms\.?|mrs\.?)?\s*([A-Za-z][A-Za-z.'\- ]{3,55}?)(?=[,\n\r.;]|$)/i,
  ];

  for (const regex of patterns) {
    const match = normalized.match(regex);
    if (match?.[1]) {
      const candidate = cleanLine(match[1]).replace(/[,:.;\-]+$/, '');
      if (isPlausibleHumanName(candidate)) {
        return candidate.slice(0, BACKEND_LIMITS.recipientMax);
      }
    }
  }

  // Fallback: check line immediately following a standalone "awarded to" / "presented to" / "certify that"
  for (let i = 0; i < lines.length - 1; i++) {
    if (
      /^(?:this is to certify that|certifies that|presented to|awarded to|proudly presented to|conferred upon|granted to)[:\s]*$/i.test(
        lines[i]
      )
    ) {
      const next = cleanLine(lines[i + 1]).replace(/^(?:mr\.?|ms\.?|mrs\.?|miss|dr\.?)\s+/i, '');
      if (isPlausibleHumanName(next)) {
        return next.slice(0, BACKEND_LIMITS.recipientMax);
      }
    }
  }

  return undefined;
}

function extractIssueDate(normalized: string): string | undefined {
  const labeledPatterns = [
    new RegExp(
      `(?:date of issue|issue date|issued on|dated|date|completed on|awarded on)\\s*[:\\-]?\\s*(\\d{1,2}[\\s\\-/]${MONTH_PATTERN}[\\s\\-/,]*\\d{4})`,
      'i'
    ),
    new RegExp(
      `(?:date of issue|issue date|issued on|dated|date|completed on|awarded on)\\s*[:\\-]?\\s*(${MONTH_PATTERN}\\s+\\d{1,2},?\\s+\\d{4})`,
      'i'
    ),
    /(?:date of issue|issue date|issued on|dated|date|completed on|awarded on)\s*[:\-]?\s*(\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}|\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i,
  ];

  for (const regex of labeledPatterns) {
    const m = normalized.match(regex);
    if (m?.[1]) {
      return cleanLine(m[1]).slice(0, BACKEND_LIMITS.dateMax);
    }
  }

  const standalonePatterns = [
    new RegExp(`\\b(${MONTH_PATTERN}\\s+\\d{1,2},?\\s+20\\d{2})\\b`, 'i'),
    new RegExp(`\\b(\\d{1,2}\\s+${MONTH_PATTERN}\\s+20\\d{2})\\b`, 'i'),
    new RegExp(`\\b(${MONTH_PATTERN}\\s+20\\d{2})\\b`, 'i'),
    /\b(20\d{2}[\/\-](?:0?[1-9]|1[0-2])[\/\-](?:0?[1-9]|[12]\d|3[01]))\b/,
    /\b((?:0?[1-9]|[12]\d|3[01])[\/\-](?:0?[1-9]|1[0-2])[\/\-]20\d{2})\b/,
  ];

  for (const regex of standalonePatterns) {
    const m = normalized.match(regex);
    if (m?.[1]) {
      return cleanLine(m[1]).slice(0, BACKEND_LIMITS.dateMax);
    }
  }

  return undefined;
}

function extractCredentialId(normalized: string): string | undefined {
  const patterns = [
    /(?:credential\s*(?:id|no\.?|number)|certificate\s*(?:id|no\.?|number)|cert\.?\s*(?:id|no\.?)|verification\s*(?:id|code)|license\s*(?:no\.?|number)|serial\s*(?:no\.?|number)|registration\s*(?:no\.?|number)|reg\.?\s*no\.?|roll\s*(?:no\.?|number)|id\s*(?:no\.?|number))\s*[:#\-]?\s*([A-Z0-9][A-Z0-9\-/_]{3,38})/i,
  ];

  for (const regex of patterns) {
    const match = normalized.match(regex);
    if (match?.[1]) {
      const id = match[1].replace(/[.,;:]+$/, '').trim();
      if (id.length >= 4 && !/^(is|are|the|for|date|from|with)$/i.test(id)) {
        return id.slice(0, BACKEND_LIMITS.credentialIdMax);
      }
    }
  }
  return undefined;
}

function extractVerificationUrl(normalized: string): string | undefined {
  const match = normalized.match(/https?:\/\/[^\s"'<>)\]]{6,200}/i);
  if (!match?.[0]) return undefined;
  const cleaned = match[0].replace(/[.,;:]+$/, '');
  const sanitized = sanitizeExternalUrl(cleaned);
  return sanitized || undefined;
}

function extractTitle(lines: string[]): string | undefined {
  const strongMatch = lines.find((line) =>
    /^(?:certificate\s+of\s+.+|diploma\s+in\s+.+|certified\s+.+|professional\s+certificate\s+in\s+.+|advance[d]?\s+diploma\s+in\s+.+|award\s+of\s+.+)$/i.test(
      line
    )
  );
  if (strongMatch && strongMatch.length >= 6 && strongMatch.length <= 120) {
    return strongMatch.slice(0, BACKEND_LIMITS.titleMax);
  }

  // Check phrase like "successfully completed the course <Title>"
  const joined = lines.join(' ');
  const courseMatch = joined.match(
    /(?:successfully\s+completed(?:\s+the)?(?:\s+course(?:\s+in|\s+on)?|\s+program(?:\s+in|\s+on)?|\s+training(?:\s+in|\s+on)?))\s+["“']?([A-Za-z0-9][A-Za-z0-9\s&()+\-/:,.]{3,90}?)["”']?(?=\s+(?:from|at|with|on|conducted|offered|organized|issued|during)\b|[.\n]|$)/i
  );
  if (courseMatch?.[1]) {
    const candidate = cleanLine(courseMatch[1]).replace(/[,;:\-]+$/, '');
    if (candidate.length >= 4 && candidate.length <= 110) {
      return candidate.slice(0, BACKEND_LIMITS.titleMax);
    }
  }

  return undefined;
}

function extractIssuer(lines: string[], normalized: string): string | undefined {
  const explicit = normalized.match(
    /(?:issued\s+by|offered\s+by|authorized\s+by|certified\s+by|conducted\s+by)\s*[:\-]?\s*([A-Za-z0-9][A-Za-z0-9&.,'’\- ]{2,80}?)(?=[,\n\r.;]|$)/i
  );
  if (explicit?.[1]) {
    const candidate = cleanLine(explicit[1]);
    if (candidate.length >= 3 && candidate.length <= 100) {
      return candidate.slice(0, BACKEND_LIMITS.issuerMax);
    }
  }

  const orgLine = lines.find(
    (line) =>
      line.length >= 4 &&
      line.length <= 90 &&
      /\b(institute|university|academy|college|foundation|private limited|pvt\.?\s*ltd\.?|corporation|technologies|education|school|council|board)\b/i.test(
        line
      ) &&
      !/\b(certificate|completed|successfully|awarded|presented|certifies)\b/i.test(line)
  );
  if (orgLine) {
    return orgLine.slice(0, BACKEND_LIMITS.issuerMax);
  }

  return undefined;
}

function extractDescription(normalized: string): string | undefined {
  const match = normalized.match(
    /((?:for\s+successfully\s+completing|has\s+successfully\s+completed|in\s+recognition\s+of)\s+[^.\n\r]{12,240}\.?)/i
  );
  if (!match?.[1]) return undefined;
  const cleaned = cleanLine(match[1]);
  if (cleaned.length < 18 || cleaned.length > 260) return undefined;
  return cleaned;
}

export function parseCertificateText(
  rawText: string,
  source: 'pdf-text' | 'ocr'
): ExtractedCertificateInfo {
  const trimmed = rawText.trim();
  if (trimmed.length < 12) {
    return { source: 'none' };
  }

  const lines = trimmed
    .split(/\r?\n+/)
    .map(cleanLine)
    .filter((line) => line.length >= 2);
  const normalized = lines.join('\n');

  const result: ExtractedCertificateInfo = { source };
  const title = extractTitle(lines);
  const issuer = extractIssuer(lines, normalized);
  const recipientName = extractRecipientName(normalized, lines);
  const issueDate = extractIssueDate(normalized);
  const credentialId = extractCredentialId(normalized);
  const credentialUrl = extractVerificationUrl(normalized);
  const description = extractDescription(normalized);

  if (title) result.title = title;
  if (issuer) result.issuer = issuer;
  if (recipientName) result.recipientName = recipientName;
  if (issueDate) result.issueDate = issueDate;
  if (credentialId) result.credentialId = credentialId;
  if (credentialUrl) result.credentialUrl = credentialUrl;
  if (description) result.description = description;

  return result;
}

export async function extractRawTextFromPdfFile(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const rawBytes = new Uint8Array(arrayBuffer);
    // Find %PDF- header within first 2048 bytes
    let offset = -1;
    const limit = Math.min(rawBytes.length - 5, 2048);
    for (let i = 0; i <= limit; i++) {
      if (
        rawBytes[i] === 0x25 &&
        rawBytes[i + 1] === 0x50 &&
        rawBytes[i + 2] === 0x44 &&
        rawBytes[i + 3] === 0x46 &&
        rawBytes[i + 4] === 0x2d
      ) {
        offset = i;
        break;
      }
    }
    if (offset < 0) return '';

    const pdfBytes = offset > 0 ? rawBytes.slice(offset) : rawBytes.slice();
    const loadingTask = pdfjsLib.getDocument({ data: pdfBytes, stopAtErrors: false });
    try {
      const pdf = await loadingTask.promise;
      const maxPages = Math.min(pdf.numPages, 2);
      const chunks: string[] = [];
      for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const text = content.items
          .map((item) => ('str' in item && typeof item.str === 'string' ? item.str : ''))
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (text) chunks.push(text);
        page.cleanup();
      }
      return chunks.join('\n').trim();
    } finally {
      await loadingTask.destroy();
    }
  } catch {
    return '';
  }
}

export async function runOcrOnImage(
  imageSource: string | File,
  onProgress?: (progress: ExtractionProgress) => void
): Promise<string> {
  onProgress?.({ stage: 'ocr', percent: 10, label: 'Starting OCR…' });
  const worker = await createWorker('eng', 1, {
    logger: (msg) => {
      if (msg.status === 'recognizing text' && typeof msg.progress === 'number') {
        const pct = Math.min(95, Math.max(15, Math.round(msg.progress * 100)));
        onProgress?.({ stage: 'ocr', percent: pct, label: `Reading text (OCR ${pct}%)…` });
      }
    },
  });
  try {
    const result = await worker.recognize(imageSource);
    return result.data?.text?.trim() ?? '';
  } finally {
    await worker.terminate();
  }
}

export async function extractCertificateInfoFromPdfResult(
  extractedPdfText: string | undefined,
  page1ImageDataUrl: string | undefined,
  onProgress?: (progress: ExtractionProgress) => void
): Promise<ExtractedCertificateInfo> {
  const textLayer = (extractedPdfText ?? '').trim();
  if (textLayer.length >= 25) {
    onProgress?.({ stage: 'parsing', percent: 90, label: 'Parsing certificate details…' });
    const parsed = parseCertificateText(textLayer, 'pdf-text');
    onProgress?.({ stage: 'done', percent: 100, label: 'Details extracted' });
    return parsed;
  }

  if (page1ImageDataUrl) {
    try {
      const ocrText = await runOcrOnImage(page1ImageDataUrl, onProgress);
      onProgress?.({ stage: 'parsing', percent: 96, label: 'Parsing extracted text…' });
      const parsed = parseCertificateText(ocrText, 'ocr');
      onProgress?.({ stage: 'done', percent: 100, label: 'OCR complete' });
      return parsed;
    } catch {
      return { source: 'none' };
    }
  }

  return { source: 'none' };
}

export async function extractCertificateInfoFromImage(
  imageSource: string | File,
  onProgress?: (progress: ExtractionProgress) => void
): Promise<ExtractedCertificateInfo> {
  try {
    const ocrText = await runOcrOnImage(imageSource, onProgress);
    onProgress?.({ stage: 'parsing', percent: 96, label: 'Parsing extracted text…' });
    const parsed = parseCertificateText(ocrText, 'ocr');
    onProgress?.({ stage: 'done', percent: 100, label: 'OCR complete' });
    return parsed;
  } catch {
    return { source: 'none' };
  }
}
