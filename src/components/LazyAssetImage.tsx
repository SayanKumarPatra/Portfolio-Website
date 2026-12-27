import { useEffect, useState, type ReactNode } from 'react';
import { loadChunkedAsset } from '../services/portfolioBackend';

interface LazyAssetImageProps {
  assetId?: string;
  fallbackUrl?: string;
  alt: string;
  className?: string;
  loadingFallback?: ReactNode;
  emptyFallback?: ReactNode;
  onLoaded?: (resolvedSrc: string) => void;
}

export function LazyAssetImage({
  assetId,
  fallbackUrl,
  alt,
  className = '',
  loadingFallback = null,
  emptyFallback = null,
  onLoaded,
}: LazyAssetImageProps) {
  const [src, setSrc] = useState<string | null>(fallbackUrl ?? null);
  const [loading, setLoading] = useState<boolean>(Boolean(assetId));
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    if (!assetId) {
      setSrc(fallbackUrl ?? null);
      setLoading(false);
      setFailed(false);
      return;
    }

    setLoading(true);
    setFailed(false);

    void loadChunkedAsset(assetId).then((dataUrl) => {
      if (!active) return;
      if (dataUrl) {
        setSrc(dataUrl);
        setLoading(false);
        onLoaded?.(dataUrl);
      } else if (fallbackUrl) {
        setSrc(fallbackUrl);
        setLoading(false);
      } else {
        setSrc(null);
        setFailed(true);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [assetId, fallbackUrl, onLoaded]);

  if (loading) {
    return <>{loadingFallback}</>;
  }

  if (!src || failed) {
    return <>{emptyFallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (assetId && fallbackUrl && src !== fallbackUrl) {
          setSrc(fallbackUrl);
          return;
        }
        setFailed(true);
      }}
    />
  );
}
