import { useEffect, useMemo, useState } from 'react';
import {
  HOMEPAGE_TOP_FOLDER_ORDER,
  PRESET_CERTIFICATE_FOLDERS,
} from '../config/certificateOrganizations';
import { PORTFOLIO_DATA } from '../config/portfolio';
import type { PortfolioCopy } from '../i18n/translations';
import {
  makeFolderTabLabel,
  slugifyFolderName,
  subscribeCertificateFolders,
  subscribeCertificates,
  type CertificateFolderRecord,
  type CertificatePageRef,
  type LegacyCertificateSeed,
  type PortfolioCertificateRecord,
} from '../services/portfolioBackend';

export interface DynamicCertificateItem {
  id: string;
  folderId: string;
  title: string;
  issuer: string;
  recipientName?: string;
  description: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  thumbnailAssetId?: string;
  pages?: CertificatePageRef[];
  pageCount: number;
  originalPdfAssetId?: string;
  originalPdfName?: string;
  originalPdfSize?: number;
  published: boolean;
  featured: boolean;
  order: number;
  createdAt: number;
  isLegacy?: boolean;
}

export interface DynamicCertificateFolder {
  id: string;
  name: string;
  slug: string;
  tabLabel: string;
  subtitle?: string;
  logoAssetId?: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: number;
  publishedCount: number;
  totalCount: number;
  certificates: DynamicCertificateItem[];
  isLegacy?: boolean;
}

export function getLegacyCertificateSeeds(t: PortfolioCopy): LegacyCertificateSeed[] {
  return t.certifications.items
    .filter((item) => !item.isPlaceholder)
    .map((item) => {
      const raw = PORTFOLIO_DATA.certifications.find((c) => c.id === item.id);
      const isApll = /apll/i.test(`${item.id} ${item.title} ${item.issuer}`);
      const isSmartValue = /smart[\s-]*value/i.test(`${item.id} ${item.title} ${item.issuer}`);
      const folderId = isApll
        ? 'apll'
        : isSmartValue
          ? 'smart-value'
          : slugifyFolderName(item.issuer || item.title);
      const folderName = isApll
        ? 'APLL – Computer Education'
        : isSmartValue
          ? 'Smart Value Private Limited'
          : item.issuer || item.title;
      return {
        id: item.id,
        folderId,
        folderName,
        folderTabLabel: makeFolderTabLabel(folderName),
        title: item.title,
        issuer: item.issuer,
        description: item.details || item.summary || '',
        imageUrl: raw?.imageUrl,
      };
    });
}

function resolveFolderIdForCert(
  cert: PortfolioCertificateRecord,
  folderById: Map<string, CertificateFolderRecord>,
  folderBySlug: Map<string, CertificateFolderRecord>
): { folderId: string; folderName: string; tabLabel: string } {
  if (cert.folderId && folderById.has(cert.folderId)) {
    const matched = folderById.get(cert.folderId)!;
    return {
      folderId: matched.id,
      folderName: matched.name,
      tabLabel: matched.tabLabel || makeFolderTabLabel(matched.name),
    };
  }
  const slug = slugifyFolderName(cert.folderId || cert.issuer || cert.title);
  if (folderBySlug.has(slug)) {
    const matched = folderBySlug.get(slug)!;
    return {
      folderId: matched.id,
      folderName: matched.name,
      tabLabel: matched.tabLabel || makeFolderTabLabel(matched.name),
    };
  }
  const rawIssuer = cert.issuer.trim() || cert.title.trim();
  return {
    folderId: slug,
    folderName: rawIssuer,
    tabLabel: makeFolderTabLabel(rawIssuer),
  };
}

export function useCertificateLibrary(
  t: PortfolioCopy,
  options: { includeUnpublished?: boolean } = {}
) {
  const { includeUnpublished = false } = options;
  const [rawFolders, setRawFolders] = useState<CertificateFolderRecord[]>([]);
  const [rawCertificates, setRawCertificates] = useState<PortfolioCertificateRecord[]>([]);
  const [foldersLoaded, setFoldersLoaded] = useState(false);
  const [certsLoaded, setCertsLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubFolders = subscribeCertificateFolders(
      (list) => {
        setRawFolders(list);
        setFoldersLoaded(true);
      },
      (err) => {
        setError(err);
        setFoldersLoaded(true);
      }
    );
    const unsubCerts = subscribeCertificates(
      (list) => {
        setRawCertificates(list);
        setCertsLoaded(true);
      },
      (err) => {
        setError(err);
        setCertsLoaded(true);
      }
    );
    return () => {
      unsubFolders();
      unsubCerts();
    };
  }, []);

  const legacySeeds = useMemo(() => getLegacyCertificateSeeds(t), [t]);

  const pendingLegacySeeds = useMemo(() => {
    const liveCertIds = new Set(rawCertificates.map((c) => c.id));
    return legacySeeds.filter((seed) => !liveCertIds.has(seed.id));
  }, [legacySeeds, rawCertificates]);

  const library = useMemo(() => {
    const folderById = new Map<string, CertificateFolderRecord>();
    const folderBySlug = new Map<string, CertificateFolderRecord>();
    for (const f of rawFolders) {
      folderById.set(f.id, f);
      folderBySlug.set(f.slug.toLowerCase(), f);
    }

    const folderMap = new Map<string, DynamicCertificateFolder>();

    // 1. Seed folders from RTDB
    for (const f of rawFolders) {
      if (!includeUnpublished && f.published === false) continue;
      folderMap.set(f.id, {
        id: f.id,
        name: f.name,
        slug: f.slug,
        tabLabel: f.tabLabel || makeFolderTabLabel(f.name),
        subtitle: f.subtitle,
        logoAssetId: f.logoAssetId,
        featured: f.featured === true,
        published: f.published !== false,
        order: f.order ?? 0,
        createdAt: f.createdAt,
        publishedCount: 0,
        totalCount: 0,
        certificates: [],
      });
    }

    // Track hidden folders so orphan certs inside an unpublished folder stay hidden on public views
    const hiddenFolderIds = new Set(
      rawFolders.filter((f) => f.published === false).map((f) => f.id)
    );

    // 2. Attach live RTDB certificates
    for (const cert of rawCertificates) {
      const isPublished = cert.published !== false;
      if (!includeUnpublished && !isPublished) continue;

      const resolved = resolveFolderIdForCert(cert, folderById, folderBySlug);
      if (!includeUnpublished && hiddenFolderIds.has(resolved.folderId)) continue;

      let folder = folderMap.get(resolved.folderId);
      if (!folder) {
        folder = {
          id: resolved.folderId,
          name: resolved.folderName,
          slug: slugifyFolderName(resolved.folderName),
          tabLabel: resolved.tabLabel,
          subtitle: cert.issuer,
          featured: Boolean(cert.featured),
          published: true,
          order: 100,
          createdAt: cert.createdAt,
          publishedCount: 0,
          totalCount: 0,
          certificates: [],
        };
        folderMap.set(resolved.folderId, folder);
      }

      const item: DynamicCertificateItem = {
        id: cert.id,
        folderId: folder.id,
        title: cert.title,
        issuer: cert.issuer,
        recipientName: cert.recipientName,
        description: cert.description ?? cert.details ?? cert.summary ?? '',
        issueDate: cert.issueDate,
        credentialId: cert.credentialId,
        credentialUrl: cert.credentialUrl,
        imageUrl: cert.imageUrl,
        thumbnailAssetId: cert.thumbnailAssetId,
        pages: cert.pages,
        pageCount: cert.pages?.length ?? cert.pageCount ?? (cert.imageUrl ? 1 : 0),
        originalPdfAssetId: cert.originalPdfAssetId,
        originalPdfName: cert.originalPdfName,
        originalPdfSize: cert.originalPdfSize,
        published: isPublished,
        featured: cert.featured === true,
        order: cert.order ?? 0,
        createdAt: cert.createdAt,
      };

      folder.certificates.push(item);
      folder.totalCount += 1;
      if (isPublished) folder.publishedCount += 1;
    }

    // 3. Preserve legacy static certificates if they haven't been imported into RTDB yet
    if (!includeUnpublished) {
      for (let i = 0; i < pendingLegacySeeds.length; i++) {
        const seed = pendingLegacySeeds[i];
        if (hiddenFolderIds.has(seed.folderId)) continue;

        let folder = folderMap.get(seed.folderId);
        if (!folder) {
          // Avoid creating a duplicate folder if an RTDB folder already shares this name/slug
          const slugMatch = folderBySlug.get(slugifyFolderName(seed.folderName));
          if (slugMatch) {
            if (hiddenFolderIds.has(slugMatch.id)) continue;
            folder = folderMap.get(slugMatch.id);
          }
        }
        if (!folder) {
          folder = {
            id: seed.folderId,
            name: seed.folderName,
            slug: slugifyFolderName(seed.folderName),
            tabLabel: seed.folderTabLabel,
            subtitle: seed.issuer,
            featured: true,
            published: true,
            order: 500 + i,
            createdAt: 0,
            publishedCount: 0,
            totalCount: 0,
            certificates: [],
            isLegacy: true,
          };
          folderMap.set(folder.id, folder);
        }

        folder.certificates.push({
          id: seed.id,
          folderId: folder.id,
          title: seed.title,
          issuer: seed.issuer,
          description: seed.description,
          imageUrl: seed.imageUrl,
          pageCount: seed.imageUrl ? 1 : 0,
          published: true,
          featured: true,
          order: 500 + i,
          createdAt: 0,
          isLegacy: true,
        });
        folder.totalCount += 1;
        folder.publishedCount += 1;
      }
    }

    // 4. Ensure all 23 requested organization folders exist on public views
    //    (skipping any folder that already exists in RTDB, including unpublished ones).
    if (!includeUnpublished) {
      const existingRawSlugs = new Set(rawFolders.map((f) => f.slug.toLowerCase()));
      const existingRawNames = new Set(rawFolders.map((f) => f.name.trim().toLowerCase()));
      const existingRawIds = new Set(rawFolders.map((f) => f.id));

      for (const preset of PRESET_CERTIFICATE_FOLDERS) {
        if (
          existingRawIds.has(preset.id) ||
          existingRawSlugs.has(preset.slug.toLowerCase()) ||
          existingRawNames.has(preset.name.trim().toLowerCase()) ||
          folderMap.has(preset.id)
        ) {
          continue;
        }
        folderMap.set(preset.id, {
          id: preset.id,
          name: preset.name,
          slug: preset.slug,
          tabLabel: preset.tabLabel,
          subtitle: preset.name,
          featured: preset.featured,
          published: preset.published,
          order: preset.order,
          createdAt: 0,
          publishedCount: 0,
          totalCount: 0,
          certificates: [],
        });
      }
    }

    const getTopPriority = (f: DynamicCertificateFolder): number => {
      if (!f.featured || !f.published) return 999;
      if (HOMEPAGE_TOP_FOLDER_ORDER[f.id] !== undefined) {
        return HOMEPAGE_TOP_FOLDER_ORDER[f.id];
      }
      const slugKey = f.slug.toLowerCase();
      if (HOMEPAGE_TOP_FOLDER_ORDER[slugKey] !== undefined) {
        return HOMEPAGE_TOP_FOLDER_ORDER[slugKey];
      }
      return 100;
    };

    const sortedFolders = Array.from(folderMap.values())
      .map((folder) => ({
        ...folder,
        certificates: [...folder.certificates].sort(
          (a, b) => a.order - b.order || b.createdAt - a.createdAt
        ),
      }))
      .sort(
        (a, b) =>
          getTopPriority(a) - getTopPriority(b) ||
          a.order - b.order ||
          Number(b.featured) - Number(a.featured) ||
          a.name.localeCompare(b.name)
      );

    // Homepage featured folders: prefer explicitly featured folders (max 3),
    // ordered with TCS iON (1st), IBM (2nd), Google (3rd).
    const explicitlyFeatured = sortedFolders.filter((f) => f.featured && f.published);
    const featuredFolders = (explicitlyFeatured.length > 0 ? explicitlyFeatured : sortedFolders).slice(
      0,
      3
    );

    return {
      folders: sortedFolders,
      featuredFolders,
    };
  }, [rawFolders, rawCertificates, pendingLegacySeeds, includeUnpublished]);

  return {
    folders: library.folders,
    featuredFolders: library.featuredFolders,
    rawFolders,
    rawCertificates,
    pendingLegacySeeds,
    loading: !(foldersLoaded && certsLoaded),
    error,
  };
}
