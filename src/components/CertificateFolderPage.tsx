import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  Info,
  Loader2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  useCertificateLibrary,
  type DynamicCertificateItem,
} from '../hooks/useCertificateLibrary';
import { loadChunkedAsset } from '../services/portfolioBackend';
import { Folder, type FolderItem } from './Folder';
import { LazyAssetImage } from './LazyAssetImage';

interface CertificateFolderPageProps {
  folderId: string;
  initialCertId?: string;
  onSelectCert: (certId: string) => void;
  onBackToFolder: () => void;
  onBack: () => void;
}

const COPY = {
  en: {
    back: 'Back',
    close: 'Close',
    backToFolder: 'Back to Folder',
    notFound: 'Certificate folder not found.',
    emptyFolder: 'No published certificates in this folder yet.',
    tapFolderHint: 'Tap a certificate to open full-screen preview.',
    detailsTitle: 'Certificate Details',
    certNameLabel: 'Certificate Name',
    issuerLabel: 'Issuing Organization',
    recipientLabel: 'Recipient Name',
    issueDateLabel: 'Issue Date',
    credentialIdLabel: 'Credential ID',
    descriptionLabel: 'Certificate Description',
    verificationLabel: 'Verification Link',
    openVerification: 'Verify Credential',
    downloadPdf: 'Download PDF',
    downloading: 'Preparing…',
    pageOf: (p: number, total: number) => `Page ${p} / ${total}`,
    pagesLabel: (total: number) => `${total} pages`,
    certSingular: 'Certificate',
    certPlural: 'Certificates',
    openPreview: 'View Full Screen',
  },
  bn: {
    back: 'ফিরে যান',
    close: 'বন্ধ করুন',
    backToFolder: 'ফোল্ডারে ফিরুন',
    notFound: 'সার্টিফিকেট ফোল্ডার পাওয়া যায়নি।',
    emptyFolder: 'এই ফোল্ডারে এখনো কোনো প্রকাশিত সার্টিফিকেট নেই।',
    tapFolderHint: 'বড় আকারে দেখতে যেকোনো সার্টিফিকেটে ট্যাপ করুন।',
    detailsTitle: 'সার্টিফিকেটের তথ্য',
    certNameLabel: 'সার্টিফিকেটের নাম',
    issuerLabel: 'প্রদানকারী প্রতিষ্ঠান',
    recipientLabel: 'প্রাপকের নাম',
    issueDateLabel: 'প্রদানের তারিখ',
    credentialIdLabel: 'ক্রেডেনশিয়াল আইডি',
    descriptionLabel: 'বিবরণ',
    verificationLabel: 'ভেরিফিকেশন লিংক',
    openVerification: 'ভেরিফাই করুন',
    downloadPdf: 'মূল PDF ডাউনলোড',
    downloading: 'প্রস্তুত হচ্ছে…',
    pageOf: (p: number, total: number) => `পৃষ্ঠা ${p} / ${total}`,
    pagesLabel: (total: number) => `${total} পৃষ্ঠা`,
    certSingular: 'টি সার্টিফিকেট',
    certPlural: 'টি সার্টিফিকেট',
    openPreview: 'ফুল স্ক্রিনে দেখুন',
  },
  hi: {
    back: 'वापस जाएं',
    close: 'बंद करें',
    backToFolder: 'फ़ोल्डर पर वापस जाएं',
    notFound: 'प्रमाणपत्र फ़ोल्डर नहीं मिला।',
    emptyFolder: 'इस फ़ोल्डर में अभी कोई प्रकाशित प्रमाणपत्र नहीं है।',
    tapFolderHint: 'पूर्ण स्क्रीन में देखने के लिए किसी प्रमाणपत्र पर टैप करें।',
    detailsTitle: 'प्रमाणपत्र विवरण',
    certNameLabel: 'प्रमाणपत्र का नाम',
    issuerLabel: 'जारी करने वाला संस्थान',
    recipientLabel: 'प्राप्तकर्ता का नाम',
    issueDateLabel: 'जारी तिथि',
    credentialIdLabel: 'क्रेडेंशियल आईडी',
    descriptionLabel: 'विवरण',
    verificationLabel: 'सत्यापन लिंक',
    openVerification: 'क्रेडेंशियल सत्यापित करें',
    downloadPdf: 'मूल PDF डाउनलोड करें',
    downloading: 'तैयार हो रहा है…',
    pageOf: (p: number, total: number) => `पृष्ठ ${p} / ${total}`,
    pagesLabel: (total: number) => `${total} पृष्ठ`,
    certSingular: 'प्रमाणपत्र',
    certPlural: 'प्रमाणपत्र',
    openPreview: 'पूर्ण स्क्रीन में देखें',
  },
} as const;

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getTouchDistance(a: { clientX: number; clientY: number }, b: { clientX: number; clientY: number }): number {
  return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
}

/* ---- Compact Certificate Details Block (hides empty fields strictly) ---- */
function CertificateDetailsBlock({
  cert,
  language,
  compact = false,
}: {
  cert: DynamicCertificateItem;
  language: 'en' | 'bn' | 'hi';
  compact?: boolean;
}) {
  const copy = COPY[language];

  const rows: Array<{
    key: string;
    label: string;
    value?: string;
    href?: string;
  }> = [
    { key: 'title', label: copy.certNameLabel, value: cert.title?.trim() },
    { key: 'issuer', label: copy.issuerLabel, value: cert.issuer?.trim() },
    { key: 'recipient', label: copy.recipientLabel, value: cert.recipientName?.trim() },
    { key: 'issueDate', label: copy.issueDateLabel, value: cert.issueDate?.trim() },
    { key: 'credentialId', label: copy.credentialIdLabel, value: cert.credentialId?.trim() },
    { key: 'description', label: copy.descriptionLabel, value: cert.description?.trim() },
    {
      key: 'credentialUrl',
      label: copy.verificationLabel,
      value: cert.credentialUrl?.trim(),
      href: cert.credentialUrl?.trim(),
    },
  ].filter((row) => Boolean(row.value));

  if (rows.length === 0) return null;

  return (
    <dl
      className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 ${
        compact ? 'text-xs' : 'text-xs sm:text-[13px]'
      }`}
    >
      {rows.map((row) => (
        <div
          key={row.key}
          className={`flex flex-col gap-0.5 min-w-0 ${
            row.key === 'description' || row.key === 'credentialUrl' ? 'sm:col-span-2' : ''
          }`}
        >
          <dt className="text-[11px] font-medium text-[var(--text-muted)]">{row.label}</dt>
          <dd className="text-white/95 leading-snug break-words">
            {row.href ? (
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#C084FC] hover:text-white transition-colors"
              >
                <span>{copy.openVerification}</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ---- Full-Screen Zoom / Pinch-to-Zoom / Pan Image Viewer ---- */
interface CertificateFullScreenViewerProps {
  cert: DynamicCertificateItem;
  folderTabLabel: string;
  language: 'en' | 'bn' | 'hi';
  onClose: () => void;
}

function CertificateFullScreenViewer({
  cert,
  folderTabLabel,
  language,
  onClose,
}: CertificateFullScreenViewerProps) {
  const copy = COPY[language];
  const pages = useMemo(() => cert.pages ?? [], [cert.pages]);
  const hasMultiAssetPages = pages.length > 0;
  const hasAnyImage = hasMultiAssetPages || Boolean(cert.imageUrl);
  const totalPages = hasMultiAssetPages ? pages.length : hasAnyImage ? 1 : 0;

  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [pageSrc, setPageSrc] = useState<string | null>(null);
  const [loadingPage, setLoadingPage] = useState<boolean>(hasAnyImage);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, pointerId: -1, startX: 0, startY: 0, originX: 0, originY: 0 });

  const pinchRef = useRef<{
    active: boolean;
    startDistance: number;
    startZoom: number;
  }>({ active: false, startDistance: 0, startZoom: 1 });

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const clampPan = useCallback((nextX: number, nextY: number, currentZoom: number) => {
    if (currentZoom <= 1) return { x: 0, y: 0 };
    const rect = stageRef.current?.getBoundingClientRect();
    const maxX = rect ? (rect.width * (currentZoom - 1)) / 2 : 300;
    const maxY = rect ? (rect.height * (currentZoom - 1)) / 2 : 300;
    return {
      x: clamp(nextX, -maxX, maxX),
      y: clamp(nextY, -maxY, maxY),
    };
  }, []);

  useEffect(() => {
    setPageIndex(0);
    resetView();
    setDownloadError(null);
  }, [cert.id, resetView]);

  // Prevent background page scroll while viewer is open
  useEffect(() => {
    if (!hasAnyImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [hasAnyImage]);

  useEffect(() => {
    let active = true;
    if (!hasAnyImage) {
      setPageSrc(null);
      setLoadingPage(false);
      return;
    }

    if (hasMultiAssetPages) {
      const target = pages[pageIndex];
      if (!target) {
        setPageSrc(null);
        setLoadingPage(false);
        return;
      }
      setLoadingPage(true);
      void loadChunkedAsset(target.assetId).then((resolved) => {
        if (!active) return;
        setPageSrc(resolved);
        setLoadingPage(false);
      });
    } else if (cert.imageUrl) {
      setPageSrc(cert.imageUrl);
      setLoadingPage(false);
    }

    return () => {
      active = false;
    };
  }, [hasAnyImage, hasMultiAssetPages, pages, pageIndex, cert.imageUrl]);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => clamp(Number((prev + ZOOM_STEP).toFixed(2)), MIN_ZOOM, MAX_ZOOM));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => {
      const next = clamp(Number((prev - ZOOM_STEP).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      if (next <= 1) setPan({ x: 0, y: 0 });
      else setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  }, [clampPan]);

  const handlePrevPage = useCallback(() => {
    setPageIndex((i) => Math.max(0, i - 1));
    resetView();
  }, [resetView]);

  const handleNextPage = useCallback(() => {
    setPageIndex((i) => Math.min(Math.max(0, totalPages - 1), i + 1));
    resetView();
  }, [totalPages, resetView]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && totalPages > 1) {
        handlePrevPage();
      } else if (e.key === 'ArrowRight' && totalPages > 1) {
        handleNextPage();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === '0') {
        resetView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, totalPages, handlePrevPage, handleNextPage, handleZoomIn, handleZoomOut, resetView]);

  // Pointer drag pan (desktop mouse & single pointer when zoomed)
  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPan(clampPan(dragRef.current.originX + dx, dragRef.current.originY + dy, zoom));
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId === e.pointerId) {
      dragRef.current.active = false;
      dragRef.current.pointerId = -1;
      setIsDragging(false);
    }
  };

  // Touch pinch-to-zoom + 1-finger pan
  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      pinchRef.current = {
        active: true,
        startDistance: Math.max(10, dist),
        startZoom: zoom,
      };
      dragRef.current.active = false;
      setIsDragging(true);
      return;
    }
    if (e.touches.length === 1 && zoom > 1) {
      dragRef.current = {
        active: true,
        pointerId: 99,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        originX: pan.x,
        originY: pan.y,
      };
      setIsDragging(true);
    }
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchRef.current.active) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      const ratio = dist / pinchRef.current.startDistance;
      const nextZoom = clamp(Number((pinchRef.current.startZoom * ratio).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      setZoom(nextZoom);
      if (nextZoom <= 1) setPan({ x: 0, y: 0 });
      else setPan((p) => clampPan(p.x, p.y, nextZoom));
      return;
    }
    if (e.touches.length === 1 && dragRef.current.active && zoom > 1) {
      const dx = e.touches[0].clientX - dragRef.current.startX;
      const dy = e.touches[0].clientY - dragRef.current.startY;
      setPan(clampPan(dragRef.current.originX + dx, dragRef.current.originY + dy, zoom));
    }
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) pinchRef.current.active = false;
    if (e.touches.length === 0) {
      dragRef.current.active = false;
      setIsDragging(false);
    }
  };

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
    if (e.deltaY < 0) {
      setZoom((prev) => clamp(Number((prev + 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM));
    } else {
      setZoom((prev) => {
        const next = clamp(Number((prev - 0.25).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
        if (next <= 1) setPan({ x: 0, y: 0 });
        else setPan((p) => clampPan(p.x, p.y, next));
        return next;
      });
    }
  };

  const handleDownloadOriginalPdf = async () => {
    if (!cert.originalPdfAssetId || downloadingPdf) return;
    setDownloadingPdf(true);
    setDownloadError(null);
    try {
      const dataUrl = await loadChunkedAsset(cert.originalPdfAssetId);
      if (!dataUrl) {
        setDownloadError('Could not load original PDF file.');
        return;
      }
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = cert.originalPdfName || `${cert.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setDownloadError('Download failed. Please try again.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  // Text-only certificate fallback (clean details view, NO placeholder slot)
  if (!hasAnyImage) {
    return (
      <div className="portfolio-canvas min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-[var(--surface-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-13 sm:h-14 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#C084FC] transition-colors cursor-pointer py-1.5 px-2 -ml-2 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.backToFolder}</span>
            </button>
            <span className="text-xs text-[var(--text-muted)] truncate max-w-[45%]">
              {folderTabLabel}
            </span>
          </div>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-5 flex flex-col gap-3">
          <h1 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
            {copy.detailsTitle}
          </h1>
          <div className="border-t border-white/10 pt-3">
            <CertificateDetailsBlock cert={cert} language={language} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#06040f] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      {/* Top Toolbar */}
      <header className="shrink-0 bg-[#0c071b]/95 backdrop-blur-md border-b border-white/10 px-3 sm:px-5 h-13 sm:h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h1 className="text-xs sm:text-sm font-semibold text-white truncate">{cert.title}</h1>
          {totalPages > 1 && (
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums shrink-0">
              ({copy.pageOf(pageIndex + 1, totalPages)})
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={resetView}
            title="Reset zoom"
            className="px-1.5 py-1 rounded text-[11px] font-medium text-white/85 hover:bg-white/10 tabular-nums cursor-pointer min-w-[40px]"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-30 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset zoom"
              className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 cursor-pointer hidden sm:inline-flex"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          {cert.originalPdfAssetId && (
            <button
              type="button"
              disabled={downloadingPdf}
              onClick={handleDownloadOriginalPdf}
              aria-label={copy.downloadPdf}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#A855F7]/20 hover:bg-[#A855F7]/35 border border-[#A855F7]/35 text-[11px] sm:text-xs font-semibold text-[#E9D5FF] disabled:opacity-50 cursor-pointer"
            >
              {downloadingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {downloadingPdf ? copy.downloading : copy.downloadPdf}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowInfo((v) => !v)}
            aria-label={copy.detailsTitle}
            title={copy.detailsTitle}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              showInfo
                ? 'bg-[#A855F7]/30 text-white'
                : 'text-white/75 hover:text-white hover:bg-white/10'
            }`}
          >
            <Info className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            title={copy.close}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer ml-0.5"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Interactive Zoom / Pinch / Pan Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheelZoom}
        className={`relative flex-1 overflow-hidden flex items-center justify-center p-2 sm:p-4 touch-none select-none ${
          zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
        }`}
      >
        {loadingPage ? (
          <Loader2 className="w-7 h-7 text-[#C084FC] animate-spin" aria-hidden="true" />
        ) : pageSrc ? (
          <img
            src={pageSrc}
            alt={`${cert.title}${totalPages > 1 ? ` - Page ${pageIndex + 1}` : ''}`}
            draggable={false}
            referrerPolicy="no-referrer"
            onDoubleClick={() => {
              if (zoom > 1) resetView();
              else setZoom(2);
            }}
            className={`max-w-full max-h-full w-auto h-auto object-contain rounded-sm shadow-2xl origin-center ${
              isDragging ? '' : 'transition-transform duration-150 ease-out'
            }`}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
          />
        ) : (
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Unable to load certificate image.
          </p>
        )}

        {/* Multi-page Prev / Next Controls */}
        {totalPages > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevPage}
              disabled={pageIndex <= 0}
              aria-label="Previous page"
              className="fixed left-2.5 sm:left-5 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white disabled:opacity-25 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextPage}
              disabled={pageIndex >= totalPages - 1}
              aria-label="Next page"
              className="fixed right-2.5 sm:right-5 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white disabled:opacity-25 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Collapsible Certificate Details Strip */}
      {(showInfo || downloadError) && (
        <div className="shrink-0 max-h-[38vh] overflow-y-auto bg-[#0c071b]/95 border-t border-white/10 px-4 sm:px-6 py-3">
          <div className="max-w-4xl mx-auto flex flex-col gap-2">
            {downloadError && <p className="text-xs text-rose-300">{downloadError}</p>}
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C084FC]">
              {copy.detailsTitle}
            </p>
            <CertificateDetailsBlock cert={cert} language={language} compact />
          </div>
        </div>
      )}
    </div>
  );
}

/* ---- Folder View Page ---- */
export function CertificateFolderPage({
  folderId,
  initialCertId,
  onSelectCert,
  onBackToFolder,
  onBack,
}: CertificateFolderPageProps) {
  const { language, t } = useLanguage();
  const copy = COPY[language];
  const { folders, loading } = useCertificateLibrary(t);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : true
  );
  const [thumbMap, setThumbMap] = useState<Record<string, string>>({});
  const [selectedCertId, setSelectedCertId] = useState<string | null>(initialCertId ?? null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [folderId]);

  useEffect(() => {
    if (initialCertId) {
      setSelectedCertId(initialCertId);
    }
  }, [initialCertId]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const folder = useMemo(
    () => folders.find((f) => f.id === folderId) ?? null,
    [folders, folderId]
  );

  // Lazy-load thumbnails for the interactive React Bits Folder
  useEffect(() => {
    if (!folder) return;
    let active = true;
    for (const cert of folder.certificates) {
      if (!cert.thumbnailAssetId || thumbMap[cert.id]) continue;
      void loadChunkedAsset(cert.thumbnailAssetId).then((src) => {
        if (!active || !src) return;
        setThumbMap((prev) => (prev[cert.id] ? prev : { ...prev, [cert.id]: src }));
      });
    }
    return () => {
      active = false;
    };
  }, [folder, thumbMap]);

  const viewerCert: DynamicCertificateItem | null = useMemo(() => {
    if (!folder || !initialCertId) return null;
    return folder.certificates.find((c) => c.id === initialCertId) ?? null;
  }, [folder, initialCertId]);

  const activeDetailsCert: DynamicCertificateItem | null = useMemo(() => {
    if (!folder || folder.certificates.length === 0) return null;
    if (selectedCertId) {
      const matched = folder.certificates.find((c) => c.id === selectedCertId);
      if (matched) return matched;
    }
    return folder.certificates[0];
  }, [folder, selectedCertId]);

  const folderItems: FolderItem[] = useMemo(() => {
    if (!folder) return [];
    return folder.certificates.map((cert) => {
      const resolvedSrc = thumbMap[cert.id] || cert.imageUrl;
      if (resolvedSrc) {
        return { image: resolvedSrc, title: cert.title, alt: cert.title };
      }
      return {
        title: cert.title,
        description: cert.issueDate || cert.issuer,
      };
    });
  }, [folder, thumbMap]);

  if (!folder) {
    return (
      <div className="portfolio-canvas min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 bg-[var(--surface-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-13 sm:h-14 flex items-center">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#C084FC] transition-colors cursor-pointer py-1.5 px-2 -ml-2 rounded-lg"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.back}</span>
            </button>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-[var(--text-muted)]">
            {loading ? 'Loading…' : copy.notFound}
          </p>
        </main>
      </div>
    );
  }

  const certCountLabel = folder.publishedCount === 1 ? copy.certSingular : copy.certPlural;

  return (
    <div className="portfolio-canvas min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-[var(--surface-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-13 sm:h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#C084FC] transition-colors cursor-pointer py-1.5 px-2 -ml-2 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.back}</span>
          </button>

          <span className="text-xs sm:text-[13px] font-medium text-[var(--text-muted)] tabular-nums">
            {folder.publishedCount} {certCountLabel}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col gap-3.5 overflow-x-clip">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
            {folder.logoAssetId ? (
              <LazyAssetImage
                assetId={folder.logoAssetId}
                alt={folder.name}
                className="w-full h-full object-contain p-1"
                loadingFallback={<FolderOpen className="w-5 h-5 text-amber-400" />}
                emptyFallback={<FolderOpen className="w-5 h-5 text-amber-400" />}
              />
            ) : (
              <FolderOpen className="w-5 h-5 text-amber-400" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-lg sm:text-2xl text-white leading-tight truncate">
              {folder.name}
            </h1>
            <p className="text-xs sm:text-[13px] text-[var(--text-muted)]">
              {folder.publishedCount} {certCountLabel}
            </p>
          </div>
        </div>

        {folder.certificates.length === 0 ? (
          <p className="text-xs sm:text-sm text-[var(--text-muted)] border-t border-white/10 pt-3">
            {copy.emptyFolder}
          </p>
        ) : (
          <>
            {/* Interactive React Bits Glass Folder */}
            <div className="w-full py-5 sm:py-8 flex flex-col items-center justify-center gap-2.5 overflow-visible">
              <Folder
                mode="book"
                variant="glass"
                layout="row"
                color="#7c3aed"
                tabPosition="left"
                size={isMobile ? 0.78 : 1.05}
                frost={0.45}
                tilt={0.75}
                speed={1.45}
                bounce={0.65}
                theme="dark"
                label={folder.tabLabel}
                items={folderItems}
                draggable={false}
                zoomOnClick={false}
                onItemClick={(_, index) => {
                  const target = folder.certificates[index];
                  if (target) {
                    setSelectedCertId(target.id);
                    onSelectCert(target.id);
                  }
                }}
              />
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] text-center">
                {copy.tapFolderHint}
              </p>
            </div>

            {/* Certificate Details Section */}
            <section className="flex flex-col gap-2">
              <h2 className="font-display font-semibold text-xs sm:text-[13px] text-[var(--text-muted)] uppercase tracking-wider">
                {copy.detailsTitle}
              </h2>

              <ul className="flex flex-col border-t border-white/10">
                {folder.certificates.map((cert) => {
                  const isSelected = activeDetailsCert?.id === cert.id;
                  const hasThumb = Boolean(cert.thumbnailAssetId || cert.imageUrl);
                  return (
                    <li key={cert.id} className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCertId(cert.id);
                          onSelectCert(cert.id);
                        }}
                        className={`group w-full text-left py-2.5 flex items-center justify-between gap-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#A855F7]/70 ${
                          isSelected ? 'bg-white/[0.025]' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {hasThumb ? (
                            <div className="w-11 h-8 rounded bg-white/[0.04] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                              <LazyAssetImage
                                assetId={cert.thumbnailAssetId}
                                fallbackUrl={cert.imageUrl}
                                alt={cert.title}
                                className="w-full h-full object-cover"
                                loadingFallback={<FileText className="w-3.5 h-3.5 text-amber-400/70" />}
                                emptyFallback={<FileText className="w-3.5 h-3.5 text-amber-400/70" />}
                              />
                            </div>
                          ) : (
                            <span className="shrink-0 text-amber-400" aria-hidden="true">
                              <Award className="w-4 h-4" />
                            </span>
                          )}
                          <div className="min-w-0 flex flex-col">
                            <span className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug truncate">
                              {cert.title}
                            </span>
                            <span className="text-[11px] sm:text-[12px] text-[var(--text-muted)] leading-snug truncate">
                              {cert.issueDate || cert.issuer}
                              {cert.pageCount > 1 ? ` · ${copy.pagesLabel(cert.pageCount)}` : ''}
                              {cert.originalPdfAssetId ? ' · PDF' : ''}
                            </span>
                          </div>
                        </div>
                        <ChevronRight
                          className="w-4 h-4 text-white/40 group-hover:text-[#C084FC] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </button>

                      {/* Automatic Details under the selected certificate */}
                      {isSelected && (
                        <div className="pb-3 pt-1 pl-0.5 sm:pl-1">
                          <CertificateDetailsBlock cert={cert} language={language} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        )}
      </main>

      {/* Full-Screen Certificate Viewer Overlay */}
      {viewerCert && (
        <CertificateFullScreenViewer
          cert={viewerCert}
          folderTabLabel={folder.tabLabel}
          language={language}
          onClose={onBackToFolder}
        />
      )}
    </div>
  );
}
