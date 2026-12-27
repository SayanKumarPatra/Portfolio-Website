import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderOpen,
  Loader2,
  X,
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
  onSelectCert?: (certId: string) => void;
  onBackToFolder: () => void;
  onBack: () => void;
}

const COPY = {
  en: {
    back: 'Back',
    close: 'Close',
    notFound: 'Certificate folder not found.',
    emptyFolder: 'No published certificates in this folder yet.',
    tapFolderHint: 'Tap a certificate image to view full screen.',
    detailsTitle: 'Certificate Details',
    certNameLabel: 'Certificate Name',
    issuerLabel: 'Issuing Organization',
    recipientLabel: 'Recipient Name',
    issueDateLabel: 'Issue Date',
    credentialIdLabel: 'Credential ID',
    descriptionLabel: 'Certificate Description',
    verificationLabel: 'Verification Link',
    openVerification: 'Verify Credential',
    pagesLabel: (total: number) => `${total} pages`,
    certSingular: 'Certificate',
    certPlural: 'Certificates',
  },
  bn: {
    back: 'ফিরে যান',
    close: 'বন্ধ করুন',
    notFound: 'সার্টিফিকেট ফোল্ডার পাওয়া যায়নি।',
    emptyFolder: 'এই ফোল্ডারে এখনো কোনো প্রকাশিত সার্টিফিকেট নেই।',
    tapFolderHint: 'বড় করে দেখতে সার্টিফিকেটের ছবিতে ট্যাপ করুন।',
    detailsTitle: 'সার্টিফিকেটের তথ্য',
    certNameLabel: 'সার্টিফিকেটের নাম',
    issuerLabel: 'প্রদানকারী প্রতিষ্ঠান',
    recipientLabel: 'প্রাপকের নাম',
    issueDateLabel: 'প্রদানের তারিখ',
    credentialIdLabel: 'ক্রেডেনশিয়াল আইডি',
    descriptionLabel: 'বিবরণ',
    verificationLabel: 'ভেরিফিকেশন লিংক',
    openVerification: 'ভেরিফাই করুন',
    pagesLabel: (total: number) => `${total} পৃষ্ঠা`,
    certSingular: 'টি সার্টিফিকেট',
    certPlural: 'টি সার্টিফিকেট',
  },
  hi: {
    back: 'वापस जाएं',
    close: 'बंद करें',
    notFound: 'प्रमाणपत्र फ़ोल्डर नहीं मिला।',
    emptyFolder: 'इस फ़ोल्डर में अभी कोई प्रकाशित प्रमाणपत्र नहीं है।',
    tapFolderHint: 'बड़ा देखने के लिए प्रमाणपत्र की छवि पर टैप करें।',
    detailsTitle: 'प्रमाणपत्र विवरण',
    certNameLabel: 'प्रमाणपत्र का नाम',
    issuerLabel: 'जारी करने वाला संस्थान',
    recipientLabel: 'प्राप्तकर्ता का नाम',
    issueDateLabel: 'जारी तिथि',
    credentialIdLabel: 'क्रेडेंशियल आईडी',
    descriptionLabel: 'विवरण',
    verificationLabel: 'सत्यापन लिंक',
    openVerification: 'क्रेडेंशियल सत्यापित करें',
    pagesLabel: (total: number) => `${total} पृष्ठ`,
    certSingular: 'प्रमाणपत्र',
    certPlural: 'प्रमाणपत्र',
  },
} as const;

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getTouchDistance(
  a: { clientX: number; clientY: number },
  b: { clientX: number; clientY: number }
): number {
  return Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
}

/* ---- Compact Certificate Details Block (stays on the Folder Page) ---- */
function CertificateDetailsBlock({
  cert,
  language,
}: {
  cert: DynamicCertificateItem;
  language: 'en' | 'bn' | 'hi';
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
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px]">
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

/* ---- Pure Image-Only Full-Screen Lightbox Viewer ---- */
interface CertificateLightboxProps {
  cert: DynamicCertificateItem;
  closeLabel: string;
  onClose: () => void;
}

function CertificateLightbox({ cert, closeLabel, onClose }: CertificateLightboxProps) {
  const pages = useMemo(() => cert.pages ?? [], [cert.pages]);
  const hasMultiAssetPages = pages.length > 0;
  const totalPages = hasMultiAssetPages ? pages.length : cert.imageUrl ? 1 : 0;

  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [pageSrc, setPageSrc] = useState<string | null>(null);
  const [loadingPage, setLoadingPage] = useState<boolean>(totalPages > 0);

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
  }, [cert.id, resetView]);

  // Lock background scroll while lightbox is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (totalPages === 0) {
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
  }, [totalPages, hasMultiAssetPages, pages, pageIndex, cert.imageUrl]);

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
        setZoom((prev) => clamp(Number((prev + 0.5).toFixed(2)), MIN_ZOOM, MAX_ZOOM));
      } else if (e.key === '-') {
        setZoom((prev) => {
          const next = clamp(Number((prev - 0.5).toFixed(2)), MIN_ZOOM, MAX_ZOOM);
          if (next <= 1) setPan({ x: 0, y: 0 });
          else setPan((p) => clampPan(p.x, p.y, next));
          return next;
        });
      } else if (e.key === '0') {
        resetView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, totalPages, handlePrevPage, handleNextPage, clampPan, resetView]);

  // Desktop mouse drag pan when zoomed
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

  // Touch pinch-to-zoom + single-finger pan when zoomed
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
      const nextZoom = clamp(
        Number((pinchRef.current.startZoom * ratio).toFixed(2)),
        MIN_ZOOM,
        MAX_ZOOM
      );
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

  // Mouse wheel zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 4) return;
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      {/* Single small Close (×) icon */}
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="fixed top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Pure image stage (backdrop tap closes when not zoomed) */}
      <div
        ref={stageRef}
        onClick={(e) => {
          if (e.target === e.currentTarget && zoom <= 1) onClose();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className={`w-full h-full flex items-center justify-center p-2 sm:p-4 overflow-hidden touch-none select-none ${
          zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        {loadingPage ? (
          <Loader2 className="w-6 h-6 text-white/70 animate-spin" aria-hidden="true" />
        ) : pageSrc ? (
          <img
            src={pageSrc}
            alt={cert.title}
            draggable={false}
            referrerPolicy="no-referrer"
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (zoom > 1) resetView();
              else setZoom(2);
            }}
            onClick={(e) => e.stopPropagation()}
            className={`max-w-full max-h-full w-auto h-auto object-contain ${
              isDragging ? '' : 'transition-transform duration-150 ease-out'
            }`}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
          />
        ) : null}
      </div>

      {/* Minimal page switch arrows only for multi-page PDF certificates */}
      {totalPages > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrevPage}
            disabled={pageIndex <= 0}
            aria-label="Previous page"
            className="fixed left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center disabled:opacity-25 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNextPage}
            disabled={pageIndex >= totalPages - 1}
            aria-label="Next page"
            className="fixed right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center disabled:opacity-25 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

/* ---- Folder View Page (Certificate Details remain right here) ---- */
export function CertificateFolderPage({
  folderId,
  initialCertId,
  onBackToFolder,
  onBack,
}: CertificateFolderPageProps) {
  const { language, t } = useLanguage();
  const copy = COPY[language];
  const { folders, loading } = useCertificateLibrary(t);
  const [containerWidth, setContainerWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.max(280, window.innerWidth - 32) : 640
  );
  const folderStageRef = useRef<HTMLDivElement | null>(null);
  const [thumbMap, setThumbMap] = useState<Record<string, string>>({});
  const [ratioMap, setRatioMap] = useState<Record<string, number>>({});
  const [selectedCertId, setSelectedCertId] = useState<string | null>(initialCertId ?? null);
  const [lightboxCertId, setLightboxCertId] = useState<string | null>(initialCertId ?? null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [folderId]);

  useEffect(() => {
    if (initialCertId) {
      setSelectedCertId(initialCertId);
      setLightboxCertId(initialCertId);
    }
  }, [initialCertId]);

  const folder = useMemo(
    () => folders.find((f) => f.id === folderId) ?? null,
    [folders, folderId]
  );
  const hasCertificates = Boolean(folder && folder.certificates.length > 0);

  useEffect(() => {
    const node = folderStageRef.current;
    const updateWidth = () => {
      const measured = node?.getBoundingClientRect().width;
      const fallback = Math.max(280, window.innerWidth - 32);
      setContainerWidth(measured && measured > 0 ? measured : fallback);
    };
    updateWidth();
    if (typeof ResizeObserver !== 'undefined' && node) {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(node);
      window.addEventListener('resize', updateWidth);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', updateWidth);
      };
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [folderId, hasCertificates]);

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

  const lightboxCert: DynamicCertificateItem | null = useMemo(() => {
    if (!folder || !lightboxCertId) return null;
    const match = folder.certificates.find((c) => c.id === lightboxCertId) ?? null;
    if (!match) return null;
    const hasImage = Boolean((match.pages && match.pages.length > 0) || match.imageUrl);
    return hasImage ? match : null;
  }, [folder, lightboxCertId]);

  const activeDetailsCert: DynamicCertificateItem | null = useMemo(() => {
    if (!folder || folder.certificates.length === 0) return null;
    if (selectedCertId) {
      const matched = folder.certificates.find((c) => c.id === selectedCertId);
      if (matched) return matched;
    }
    return folder.certificates[0];
  }, [folder, selectedCertId]);

  // Probe natural aspect ratios for certificates without stored page dimensions
  useEffect(() => {
    if (!folder) return;
    let active = true;
    for (const cert of folder.certificates) {
      const firstPage = cert.pages?.[0];
      if (firstPage && firstPage.width > 0 && firstPage.height > 0) continue;
      if (ratioMap[cert.id]) continue;
      const src = thumbMap[cert.id] || cert.imageUrl;
      if (!src) continue;
      const img = new Image();
      img.onload = () => {
        if (!active || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;
        const r = img.naturalWidth / img.naturalHeight;
        setRatioMap((prev) => (prev[cert.id] ? prev : { ...prev, [cert.id]: r }));
      };
      img.src = src;
    }
    return () => {
      active = false;
    };
  }, [folder, thumbMap, ratioMap]);

  const certRatios = useMemo(() => {
    const map: Record<string, number> = {};
    if (!folder) return map;
    for (const cert of folder.certificates) {
      const firstPage = cert.pages?.[0];
      if (firstPage && firstPage.width > 0 && firstPage.height > 0) {
        map[cert.id] = firstPage.width / firstPage.height;
      } else if (ratioMap[cert.id]) {
        map[cert.id] = ratioMap[cert.id];
      }
    }
    return map;
  }, [folder, ratioMap]);

  const folderOrientation: 'landscape' | 'portrait' = useMemo(() => {
    if (!folder) return 'portrait';
    let landscapeCount = 0;
    let portraitCount = 0;
    for (const cert of folder.certificates) {
      const r = certRatios[cert.id];
      if (!r) continue;
      if (r > 1.05) landscapeCount += 1;
      else if (r < 0.95) portraitCount += 1;
    }
    if (landscapeCount !== portraitCount) {
      return landscapeCount > portraitCount ? 'landscape' : 'portrait';
    }
    const firstRatio = folder.certificates[0] ? certRatios[folder.certificates[0].id] : undefined;
    return firstRatio && firstRatio > 1.05 ? 'landscape' : 'portrait';
  }, [folder, certRatios]);

  const responsiveFolderSize = useMemo(() => {
    const baseOpenWidth = folderOrientation === 'landscape' ? 248 * 2 : 186 * 2;
    const maxAllowed = containerWidth / (baseOpenWidth + 16);
    const desktopCap = folderOrientation === 'landscape' ? 1.15 : 1.08;
    return clamp(Number(Math.min(desktopCap, maxAllowed).toFixed(3)), 0.56, desktopCap);
  }, [folderOrientation, containerWidth]);

  const folderItems: FolderItem[] = useMemo(() => {
    if (!folder) return [];
    return folder.certificates.map((cert) => {
      const resolvedSrc = thumbMap[cert.id] || cert.imageUrl;
      const aspectRatio = certRatios[cert.id];
      if (resolvedSrc) {
        return { image: resolvedSrc, title: cert.title, alt: cert.title, aspectRatio };
      }
      return {
        title: cert.title,
        description: cert.issueDate || cert.issuer,
        aspectRatio,
      };
    });
  }, [folder, thumbMap, certRatios]);

  const handleOpenImageLightbox = useCallback((cert: DynamicCertificateItem) => {
    setSelectedCertId(cert.id);
    const hasImage = Boolean((cert.pages && cert.pages.length > 0) || cert.imageUrl);
    if (hasImage) {
      setLightboxCertId(cert.id);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxCertId(null);
    if (initialCertId) {
      onBackToFolder();
    }
  }, [initialCertId, onBackToFolder]);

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
            {/* Interactive React Bits Glass Folder — tapping an image opens Lightbox in-place */}
            <div
              ref={folderStageRef}
              className="w-full py-4 sm:py-7 flex flex-col items-center justify-center gap-2.5 overflow-visible"
            >
              <Folder
                mode="book"
                variant="glass"
                layout="row"
                orientation={folderOrientation}
                color="#7c3aed"
                tabPosition="left"
                size={responsiveFolderSize}
                frost={0.18}
                tilt={0.16}
                speed={1.35}
                bounce={0.42}
                theme="dark"
                label={folder.tabLabel}
                items={folderItems}
                draggable={false}
                zoomOnClick={false}
                onItemClick={(_, index) => {
                  const target = folder.certificates[index];
                  if (target) handleOpenImageLightbox(target);
                }}
              />
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] text-center">
                {copy.tapFolderHint}
              </p>
            </div>

            {/* Certificate Details Section (stays right on the Folder Page) */}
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
                      <div
                        className={`py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                          isSelected ? 'bg-white/[0.025]' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          {hasThumb ? (
                            <button
                              type="button"
                              onClick={() => handleOpenImageLightbox(cert)}
                              aria-label={cert.title}
                              className="w-12 h-9 rounded bg-white/[0.04] border border-white/10 overflow-hidden flex items-center justify-center shrink-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A855F7]"
                            >
                              <LazyAssetImage
                                assetId={cert.thumbnailAssetId}
                                fallbackUrl={cert.imageUrl}
                                alt={cert.title}
                                className="w-full h-full object-contain"
                                loadingFallback={
                                  <FileText className="w-3.5 h-3.5 text-amber-400/70" />
                                }
                                emptyFallback={
                                  <FileText className="w-3.5 h-3.5 text-amber-400/70" />
                                }
                              />
                            </button>
                          ) : (
                            <span className="shrink-0 text-amber-400" aria-hidden="true">
                              <Award className="w-4 h-4" />
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedCertId(cert.id)}
                            className="min-w-0 flex-1 text-left flex flex-col cursor-pointer focus-visible:outline-none"
                          >
                            <span className="font-display font-bold text-[13.5px] sm:text-[15px] text-white leading-snug truncate">
                              {cert.title}
                            </span>
                            <span className="text-[11px] sm:text-[12px] text-[var(--text-muted)] leading-snug truncate">
                              {cert.issueDate || cert.issuer}
                              {cert.pageCount > 1 ? ` · ${copy.pagesLabel(cert.pageCount)}` : ''}
                              {cert.originalPdfAssetId ? ' · PDF' : ''}
                            </span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedCertId(cert.id)}
                          aria-label={copy.detailsTitle}
                          className="p-1 text-white/40 hover:text-[#C084FC] transition-colors shrink-0 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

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

      {/* Pure Image-Only Full-Screen Lightbox (no redirect, no extra text/toolbar) */}
      {lightboxCert && (
        <CertificateLightbox
          cert={lightboxCert}
          closeLabel={copy.close}
          onClose={handleCloseLightbox}
        />
      )}
    </div>
  );
}
