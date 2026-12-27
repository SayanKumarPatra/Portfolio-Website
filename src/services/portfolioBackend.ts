import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { get, onValue, push, ref, remove, set, update } from 'firebase/database';
import { auth, OWNER_EMAIL, PORTFOLIO_DB_PATHS, rtdb } from '../lib/firebase';

export const BACKEND_LIMITS = {
  titleMax: 140,
  issuerMax: 120,
  recipientMax: 120,
  folderNameMax: 120,
  summaryMax: 240,
  detailsMax: 2000,
  urlMax: 2048,
  dateMax: 40,
  credentialIdMax: 100,
  categoryMax: 60,
  assetChunkChars: 180_000,
} as const;

export interface CertificatePageRef {
  pageNumber: number;
  assetId: string;
  width: number;
  height: number;
  mimeType: string;
}

export interface CertificateFolderRecord {
  id: string;
  name: string;
  slug: string;
  tabLabel?: string;
  subtitle?: string;
  logoAssetId?: string;
  featured?: boolean;
  published?: boolean;
  order?: number;
  createdAt: number;
  updatedAt?: number;
}

export interface CertificateFolderInput {
  name: string;
  tabLabel?: string;
  subtitle?: string;
  logoAssetId?: string;
  featured?: boolean;
  published?: boolean;
  order?: number;
}

export interface PortfolioCertificateRecord {
  id: string;
  folderId?: string;
  title: string;
  issuer: string;
  recipientName?: string;
  summary: string;
  details: string;
  description?: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  thumbnailAssetId?: string;
  pages?: CertificatePageRef[];
  pageCount?: number;
  originalPdfAssetId?: string;
  originalPdfName?: string;
  originalPdfSize?: number;
  published?: boolean;
  featured?: boolean;
  order?: number;
  createdAt: number;
  updatedAt?: number;
}

export interface PortfolioCertificateInput {
  id?: string;
  folderId?: string;
  title: string;
  issuer: string;
  recipientName?: string;
  summary?: string;
  details?: string;
  description?: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  thumbnailAssetId?: string;
  pages?: CertificatePageRef[];
  pageCount?: number;
  originalPdfAssetId?: string;
  originalPdfName?: string;
  originalPdfSize?: number;
  published?: boolean;
  featured?: boolean;
  order?: number;
}

export interface PortfolioItemRecord {
  id: string;
  title: string;
  category?: string;
  summary?: string;
  details?: string;
  imageUrl?: string;
  linkUrl?: string;
  createdAt: number;
  updatedAt?: number;
}

export type PortfolioCollectionKey = 'artworks' | 'competitions' | 'updates';

const assetDataCache = new Map<string, string>();
const inFlightAssetLoads = new Map<string, Promise<string | null>>();

export function sanitizeExternalUrl(raw?: string): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith('/')) return value.slice(0, BACKEND_LIMITS.urlMax);
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().slice(0, BACKEND_LIMITS.urlMax);
    }
  } catch {
    return '';
  }
  return '';
}

function clampText(raw: string | undefined, maxLen: number): string {
  return (raw ?? '').trim().slice(0, maxLen);
}

export function slugifyFolderName(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, BACKEND_LIMITS.folderNameMax);
  return cleaned || 'organization';
}

export function makeFolderTabLabel(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return 'Folder';
  if (/^apll\b/i.test(trimmed)) return 'APLL';
  if (/^smart\s*value\b/i.test(trimmed)) return 'Smart Value';
  return trimmed.length > 14 ? `${trimmed.slice(0, 12).trimEnd()}…` : trimmed;
}

export function isOwnerUser(user: User | null): boolean {
  return Boolean(user?.email && user.email.toLowerCase() === OWNER_EMAIL.toLowerCase());
}

export function subscribeOwnerAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInOwnerWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutOwner(): Promise<void> {
  await signOut(auth);
}

/* -------------------------------------------------------------------------- */
/* Chunked Free-Tier Asset Storage (Realtime Database `portfolio_assets`)     */
/* -------------------------------------------------------------------------- */

export async function saveChunkedAsset(
  dataUrl: string,
  mimeType: string,
  onProgress?: (percent: number) => void
): Promise<string> {
  if (!dataUrl || typeof dataUrl !== 'string') {
    throw new Error('Empty asset payload.');
  }
  const chunkSize = BACKEND_LIMITS.assetChunkChars;
  const totalLength = dataUrl.length;
  const totalChunks = Math.max(1, Math.ceil(totalLength / chunkSize));

  const newRef = push(ref(rtdb, PORTFOLIO_DB_PATHS.assets));
  const assetId = newRef.key;
  if (!assetId) {
    throw new Error('Could not allocate an asset ID.');
  }

  onProgress?.(0);

  await set(ref(rtdb, `${PORTFOLIO_DB_PATHS.assets}/${assetId}`), {
    mimeType: clampText(mimeType, 80) || 'application/octet-stream',
    totalChunks,
    totalLength,
    createdAt: Date.now(),
  });

  try {
    for (let i = 0; i < totalChunks; i++) {
      const start = i * chunkSize;
      const piece = dataUrl.slice(start, start + chunkSize);
      await set(ref(rtdb, `${PORTFOLIO_DB_PATHS.assets}/${assetId}/chunks/${i}`), piece);
      onProgress?.(Math.round(((i + 1) / totalChunks) * 100));
    }
  } catch (err) {
    // Roll back partial asset on upload failure
    try {
      await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS.assets}/${assetId}`));
    } catch {
      // Ignore cleanup error
    }
    throw err;
  }

  assetDataCache.set(assetId, dataUrl);
  return assetId;
}

export async function loadChunkedAsset(assetId?: string): Promise<string | null> {
  if (!assetId) return null;
  const cached = assetDataCache.get(assetId);
  if (cached) return cached;

  const existingPromise = inFlightAssetLoads.get(assetId);
  if (existingPromise) return existingPromise;

  const task = (async () => {
    try {
      const snapshot = await get(ref(rtdb, `${PORTFOLIO_DB_PATHS.assets}/${assetId}`));
      if (!snapshot.exists()) return null;
      const val = snapshot.val() as {
        totalChunks?: number;
        chunks?: Record<string, string> | string[];
      };
      if (!val || !val.chunks) return null;

      const totalChunks =
        typeof val.totalChunks === 'number' && val.totalChunks > 0
          ? val.totalChunks
          : Array.isArray(val.chunks)
            ? val.chunks.length
            : Object.keys(val.chunks).length;

      const parts: string[] = [];
      for (let i = 0; i < totalChunks; i++) {
        const piece = Array.isArray(val.chunks)
          ? val.chunks[i]
          : val.chunks[String(i)];
        if (typeof piece !== 'string') return null;
        parts.push(piece);
      }

      const combined = parts.join('');
      if (!combined) return null;
      assetDataCache.set(assetId, combined);
      return combined;
    } catch {
      return null;
    } finally {
      inFlightAssetLoads.delete(assetId);
    }
  })();

  inFlightAssetLoads.set(assetId, task);
  return task;
}

export function evictCachedAsset(assetId?: string): void {
  if (assetId) {
    assetDataCache.delete(assetId);
  }
}

export async function deleteChunkedAsset(assetId?: string): Promise<void> {
  if (!assetId) return;
  assetDataCache.delete(assetId);
  await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS.assets}/${assetId}`));
}

/* -------------------------------------------------------------------------- */
/* Certificate Folders CRUD                                                   */
/* -------------------------------------------------------------------------- */

function normalizeFolders(raw: unknown): CertificateFolderRecord[] {
  if (!raw || typeof raw !== 'object') return [];
  const result: CertificateFolderRecord[] = [];
  for (const [id, item] of Object.entries(raw as Record<string, Partial<CertificateFolderRecord>>)) {
    if (!item || typeof item !== 'object' || !item.name) continue;
    const name = clampText(String(item.name), BACKEND_LIMITS.folderNameMax);
    const slug = clampText(item.slug ? String(item.slug) : slugifyFolderName(name), BACKEND_LIMITS.folderNameMax);
    const record: CertificateFolderRecord = {
      id,
      name,
      slug,
      tabLabel: clampText(item.tabLabel ? String(item.tabLabel) : makeFolderTabLabel(name), 40),
      subtitle: clampText(item.subtitle ? String(item.subtitle) : '', BACKEND_LIMITS.summaryMax),
      featured: item.featured === true,
      published: item.published !== false,
      order: typeof item.order === 'number' && Number.isFinite(item.order) ? item.order : 0,
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : 0,
    };
    if (item.logoAssetId && typeof item.logoAssetId === 'string') {
      record.logoAssetId = item.logoAssetId;
    }
    if (typeof item.updatedAt === 'number') record.updatedAt = item.updatedAt;
    result.push(record);
  }
  return result.sort(
    (a, b) =>
      (a.order ?? 0) - (b.order ?? 0) ||
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      a.createdAt - b.createdAt
  );
}

export function subscribeCertificateFolders(
  onData: (folders: CertificateFolderRecord[]) => void,
  onError?: (err: Error) => void
): () => void {
  const folderRef = ref(rtdb, PORTFOLIO_DB_PATHS.certificateFolders);
  return onValue(
    folderRef,
    (snapshot) => {
      onData(snapshot.exists() ? normalizeFolders(snapshot.val()) : []);
    },
    (error) => {
      onError?.(error);
    }
  );
}

export async function fetchCertificateFolders(): Promise<CertificateFolderRecord[]> {
  const snapshot = await get(ref(rtdb, PORTFOLIO_DB_PATHS.certificateFolders));
  return snapshot.exists() ? normalizeFolders(snapshot.val()) : [];
}

export async function createOrGetCertificateFolder(
  input: CertificateFolderInput,
  knownFolders?: CertificateFolderRecord[],
  explicitId?: string
): Promise<{ folder: CertificateFolderRecord; created: boolean }> {
  const name = clampText(input.name, BACKEND_LIMITS.folderNameMax);
  if (!name) {
    throw new Error('Organization name is required.');
  }
  const slug = slugifyFolderName(name);
  const existingList = knownFolders ?? (await fetchCertificateFolders());
  const lowerName = name.toLowerCase();

  const match = existingList.find(
    (f) => f.slug.toLowerCase() === slug || f.name.trim().toLowerCase() === lowerName
  );
  if (match) {
    return { folder: match, created: false };
  }

  const now = Date.now();
  const folderId = explicitId ? slugifyFolderName(explicitId) : slug;
  const folderRef = ref(rtdb, `${PORTFOLIO_DB_PATHS.certificateFolders}/${folderId}`);

  // Guard against direct key collision if explicitId differs
  const snap = await get(folderRef);
  if (snap.exists()) {
    const existing = normalizeFolders({ [folderId]: snap.val() })[0];
    if (existing) {
      return { folder: existing, created: false };
    }
  }

  const tabLabel = clampText(input.tabLabel || makeFolderTabLabel(name), 40);
  const subtitle = clampText(input.subtitle, BACKEND_LIMITS.summaryMax);
  const payload: Record<string, string | number | boolean> = {
    name,
    slug,
    tabLabel,
    featured: Boolean(input.featured),
    published: input.published !== false,
    order: typeof input.order === 'number' && Number.isFinite(input.order) ? input.order : 0,
    createdAt: now,
    updatedAt: now,
  };
  if (subtitle) payload.subtitle = subtitle;
  if (input.logoAssetId) payload.logoAssetId = input.logoAssetId;

  await set(folderRef, payload);

  return {
    folder: {
      id: folderId,
      name,
      slug,
      tabLabel,
      subtitle,
      logoAssetId: input.logoAssetId,
      featured: Boolean(input.featured),
      published: input.published !== false,
      order: typeof input.order === 'number' ? input.order : 0,
      createdAt: now,
      updatedAt: now,
    },
    created: true,
  };
}

export async function updateCertificateFolder(
  id: string,
  patch: Partial<CertificateFolderInput> & { clearLogo?: boolean }
): Promise<void> {
  if (!id) throw new Error('Folder ID is required.');
  const updates: Record<string, string | number | boolean | null> = {
    updatedAt: Date.now(),
  };
  if (patch.name !== undefined) {
    const cleanName = clampText(patch.name, BACKEND_LIMITS.folderNameMax);
    if (!cleanName) throw new Error('Organization name cannot be empty.');
    updates.name = cleanName;
    updates.slug = slugifyFolderName(cleanName);
    if (patch.tabLabel === undefined) {
      updates.tabLabel = makeFolderTabLabel(cleanName);
    }
  }
  if (patch.tabLabel !== undefined) {
    updates.tabLabel = clampText(patch.tabLabel, 40) || null;
  }
  if (patch.subtitle !== undefined) {
    updates.subtitle = clampText(patch.subtitle, BACKEND_LIMITS.summaryMax) || null;
  }
  if (patch.clearLogo) {
    updates.logoAssetId = null;
  } else if (patch.logoAssetId !== undefined) {
    updates.logoAssetId = patch.logoAssetId || null;
  }
  if (patch.featured !== undefined) {
    updates.featured = Boolean(patch.featured);
  }
  if (patch.published !== undefined) {
    updates.published = Boolean(patch.published);
  }
  if (patch.order !== undefined && Number.isFinite(patch.order)) {
    updates.order = patch.order;
  }
  await update(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificateFolders}/${id}`), updates);
}

export async function deleteCertificateFolder(
  folder: CertificateFolderRecord,
  childCertificates: PortfolioCertificateRecord[] = []
): Promise<void> {
  if (!folder.id) return;
  for (const cert of childCertificates) {
    await deleteCertificate(cert);
  }
  if (folder.logoAssetId) {
    try {
      await deleteChunkedAsset(folder.logoAssetId);
    } catch {
      // Continue deleting folder record even if asset cleanup failed
    }
  }
  await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificateFolders}/${folder.id}`));
}

/* -------------------------------------------------------------------------- */
/* Certificates CRUD                                                          */
/* -------------------------------------------------------------------------- */

function normalizePages(raw: unknown): CertificatePageRef[] {
  if (!raw) return [];
  const entries = Array.isArray(raw) ? raw : Object.values(raw as Record<string, unknown>);
  const pages: CertificatePageRef[] = [];
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object') continue;
    const item = entry as Partial<CertificatePageRef>;
    if (!item.assetId || typeof item.assetId !== 'string') continue;
    pages.push({
      pageNumber:
        typeof item.pageNumber === 'number' && Number.isFinite(item.pageNumber)
          ? item.pageNumber
          : pages.length + 1,
      assetId: item.assetId,
      width: typeof item.width === 'number' && item.width > 0 ? item.width : 1200,
      height: typeof item.height === 'number' && item.height > 0 ? item.height : 850,
      mimeType: typeof item.mimeType === 'string' ? item.mimeType : 'image/webp',
    });
  }
  return pages.sort((a, b) => a.pageNumber - b.pageNumber);
}

function normalizeCertificates(raw: unknown): PortfolioCertificateRecord[] {
  if (!raw || typeof raw !== 'object') return [];
  const result: PortfolioCertificateRecord[] = [];
  for (const [id, item] of Object.entries(raw as Record<string, Partial<PortfolioCertificateRecord>>)) {
    if (!item || typeof item !== 'object' || !item.title || !item.issuer) continue;
    const issueDate = clampText(item.issueDate ? String(item.issueDate) : '', BACKEND_LIMITS.dateMax);
    const credentialId = clampText(
      item.credentialId ? String(item.credentialId) : '',
      BACKEND_LIMITS.credentialIdMax
    );
    const credentialUrl = sanitizeExternalUrl(item.credentialUrl);
    const imageUrl = sanitizeExternalUrl(item.imageUrl);
    const description = clampText(
      String(item.description ?? item.details ?? item.summary ?? ''),
      BACKEND_LIMITS.detailsMax
    );
    const pages = normalizePages(item.pages);

    const record: PortfolioCertificateRecord = {
      id,
      title: clampText(String(item.title), BACKEND_LIMITS.titleMax),
      issuer: clampText(String(item.issuer), BACKEND_LIMITS.issuerMax),
      summary: clampText(String(item.summary ?? description), BACKEND_LIMITS.summaryMax),
      details: clampText(String(item.details ?? description), BACKEND_LIMITS.detailsMax),
      description,
      published: item.published !== false,
      featured: item.featured === true,
      order: typeof item.order === 'number' && Number.isFinite(item.order) ? item.order : 0,
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : 0,
    };

    if (item.folderId && typeof item.folderId === 'string') record.folderId = item.folderId;
    const recipientName = clampText(
      item.recipientName ? String(item.recipientName) : '',
      BACKEND_LIMITS.recipientMax
    );
    if (recipientName) record.recipientName = recipientName;
    if (issueDate) record.issueDate = issueDate;
    if (credentialId) record.credentialId = credentialId;
    if (credentialUrl) record.credentialUrl = credentialUrl;
    if (imageUrl) record.imageUrl = imageUrl;
    if (item.thumbnailAssetId && typeof item.thumbnailAssetId === 'string') {
      record.thumbnailAssetId = item.thumbnailAssetId;
    }
    if (pages.length > 0) {
      record.pages = pages;
      record.pageCount = pages.length;
    } else if (typeof item.pageCount === 'number' && item.pageCount > 0) {
      record.pageCount = item.pageCount;
    }
    if (item.originalPdfAssetId && typeof item.originalPdfAssetId === 'string') {
      record.originalPdfAssetId = item.originalPdfAssetId;
    }
    if (item.originalPdfName && typeof item.originalPdfName === 'string') {
      record.originalPdfName = clampText(item.originalPdfName, 180);
    }
    if (typeof item.originalPdfSize === 'number' && Number.isFinite(item.originalPdfSize)) {
      record.originalPdfSize = item.originalPdfSize;
    }
    if (typeof item.updatedAt === 'number') record.updatedAt = item.updatedAt;
    result.push(record);
  }
  return result.sort((a, b) => (a.order ?? 0) - (b.order ?? 0) || b.createdAt - a.createdAt);
}

export function subscribeCertificates(
  onData: (certs: PortfolioCertificateRecord[]) => void,
  onError?: (err: Error) => void
): () => void {
  const certsRef = ref(rtdb, PORTFOLIO_DB_PATHS.certificates);
  return onValue(
    certsRef,
    (snapshot) => {
      onData(snapshot.exists() ? normalizeCertificates(snapshot.val()) : []);
    },
    (error) => {
      onError?.(error);
    }
  );
}

export async function fetchCertificates(): Promise<PortfolioCertificateRecord[]> {
  const snapshot = await get(ref(rtdb, PORTFOLIO_DB_PATHS.certificates));
  return snapshot.exists() ? normalizeCertificates(snapshot.val()) : [];
}

export async function addCertificate(input: PortfolioCertificateInput): Promise<string> {
  const title = clampText(input.title, BACKEND_LIMITS.titleMax);
  const issuer = clampText(input.issuer, BACKEND_LIMITS.issuerMax);
  if (!title || !issuer) {
    throw new Error('Title and organization are required.');
  }
  const description = clampText(
    input.description ?? input.details ?? input.summary ?? '',
    BACKEND_LIMITS.detailsMax
  );
  const summary = clampText(input.summary ?? description, BACKEND_LIMITS.summaryMax);
  const details = clampText(input.details ?? description, BACKEND_LIMITS.detailsMax);
  const now = Date.now();

  const targetRef = input.id
    ? ref(rtdb, `${PORTFOLIO_DB_PATHS.certificates}/${slugifyFolderName(input.id)}`)
    : push(ref(rtdb, PORTFOLIO_DB_PATHS.certificates));
  const certId = targetRef.key ?? '';

  const payload: Record<string, unknown> = {
    title,
    issuer,
    summary,
    details,
    description,
    published: input.published !== false,
    featured: Boolean(input.featured),
    order: typeof input.order === 'number' && Number.isFinite(input.order) ? input.order : 0,
    createdAt: now,
    updatedAt: now,
  };

  if (input.folderId) payload.folderId = clampText(input.folderId, BACKEND_LIMITS.folderNameMax);
  const recipientName = clampText(input.recipientName, BACKEND_LIMITS.recipientMax);
  if (recipientName) payload.recipientName = recipientName;
  const issueDate = clampText(input.issueDate, BACKEND_LIMITS.dateMax);
  if (issueDate) payload.issueDate = issueDate;
  const credentialId = clampText(input.credentialId, BACKEND_LIMITS.credentialIdMax);
  if (credentialId) payload.credentialId = credentialId;
  const credentialUrl = sanitizeExternalUrl(input.credentialUrl);
  if (credentialUrl) payload.credentialUrl = credentialUrl;
  const imageUrl = sanitizeExternalUrl(input.imageUrl);
  if (imageUrl) payload.imageUrl = imageUrl;
  if (input.thumbnailAssetId) payload.thumbnailAssetId = input.thumbnailAssetId;
  if (input.pages && input.pages.length > 0) {
    payload.pages = input.pages;
    payload.pageCount = input.pages.length;
  } else if (typeof input.pageCount === 'number' && input.pageCount > 0) {
    payload.pageCount = input.pageCount;
  }
  if (input.originalPdfAssetId) payload.originalPdfAssetId = input.originalPdfAssetId;
  if (input.originalPdfName) payload.originalPdfName = clampText(input.originalPdfName, 180);
  if (typeof input.originalPdfSize === 'number' && input.originalPdfSize > 0) {
    payload.originalPdfSize = input.originalPdfSize;
  }

  await set(targetRef, payload);
  return certId;
}

export async function updateCertificate(
  id: string,
  patch: Partial<PortfolioCertificateInput>
): Promise<void> {
  if (!id) throw new Error('Certificate ID is required.');
  const updates: Record<string, unknown> = {
    updatedAt: Date.now(),
  };
  if (patch.folderId !== undefined) {
    updates.folderId = clampText(patch.folderId, BACKEND_LIMITS.folderNameMax) || null;
  }
  if (patch.title !== undefined) {
    updates.title = clampText(patch.title, BACKEND_LIMITS.titleMax);
  }
  if (patch.issuer !== undefined) {
    updates.issuer = clampText(patch.issuer, BACKEND_LIMITS.issuerMax);
  }
  if (patch.recipientName !== undefined) {
    updates.recipientName = clampText(patch.recipientName, BACKEND_LIMITS.recipientMax) || null;
  }
  if (patch.description !== undefined) {
    const cleanDesc = clampText(patch.description, BACKEND_LIMITS.detailsMax);
    updates.description = cleanDesc;
    updates.details = cleanDesc;
    updates.summary = clampText(cleanDesc, BACKEND_LIMITS.summaryMax);
  }
  if (patch.summary !== undefined) {
    updates.summary = clampText(patch.summary, BACKEND_LIMITS.summaryMax);
  }
  if (patch.details !== undefined) {
    updates.details = clampText(patch.details, BACKEND_LIMITS.detailsMax);
  }
  if (patch.issueDate !== undefined) {
    updates.issueDate = clampText(patch.issueDate, BACKEND_LIMITS.dateMax) || null;
  }
  if (patch.credentialId !== undefined) {
    updates.credentialId = clampText(patch.credentialId, BACKEND_LIMITS.credentialIdMax) || null;
  }
  if (patch.credentialUrl !== undefined) {
    updates.credentialUrl = sanitizeExternalUrl(patch.credentialUrl) || null;
  }
  if (patch.imageUrl !== undefined) {
    updates.imageUrl = sanitizeExternalUrl(patch.imageUrl) || null;
  }
  if (patch.published !== undefined) {
    updates.published = Boolean(patch.published);
  }
  if (patch.featured !== undefined) {
    updates.featured = Boolean(patch.featured);
  }
  if (patch.order !== undefined && Number.isFinite(patch.order)) {
    updates.order = patch.order;
  }
  await update(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificates}/${id}`), updates);
}

export async function deleteCertificate(
  certOrId: PortfolioCertificateRecord | string
): Promise<void> {
  const cert = typeof certOrId === 'string' ? null : certOrId;
  const id = typeof certOrId === 'string' ? certOrId : certOrId.id;
  if (!id) return;

  if (cert) {
    const assetIds = new Set<string>();
    if (cert.thumbnailAssetId) assetIds.add(cert.thumbnailAssetId);
    if (cert.originalPdfAssetId) assetIds.add(cert.originalPdfAssetId);
    if (cert.pages) {
      for (const page of cert.pages) {
        if (page.assetId) assetIds.add(page.assetId);
      }
    }
    for (const assetId of assetIds) {
      try {
        await deleteChunkedAsset(assetId);
      } catch {
        // Proceed with removing metadata record
      }
    }
  }

  await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificates}/${id}`));
}

export interface LegacyCertificateSeed {
  id: string;
  folderId: string;
  folderName: string;
  folderTabLabel: string;
  title: string;
  issuer: string;
  description: string;
  imageUrl?: string;
}

export async function importLegacyCertificates(
  items: LegacyCertificateSeed[],
  existingFolders: CertificateFolderRecord[],
  existingCerts: PortfolioCertificateRecord[]
): Promise<{ importedFolders: number; importedCerts: number }> {
  let importedFolders = 0;
  let importedCerts = 0;
  const folderCache = [...existingFolders];
  const certIdSet = new Set(existingCerts.map((c) => c.id));

  for (let i = 0; i < items.length; i++) {
    const seed = items[i];
    const { folder, created } = await createOrGetCertificateFolder(
      {
        name: seed.folderName,
        tabLabel: seed.folderTabLabel,
        subtitle: seed.issuer,
        featured: true,
        published: true,
        order: i,
      },
      folderCache,
      seed.folderId
    );
    if (created) {
      importedFolders++;
      folderCache.push(folder);
    }

    if (!certIdSet.has(seed.id)) {
      await addCertificate({
        id: seed.id,
        folderId: folder.id,
        title: seed.title,
        issuer: seed.issuer,
        description: seed.description,
        summary: seed.description.slice(0, BACKEND_LIMITS.summaryMax),
        details: seed.description,
        imageUrl: seed.imageUrl,
        published: true,
        featured: true,
        order: i,
      });
      importedCerts++;
      certIdSet.add(seed.id);
    }
  }

  return { importedFolders, importedCerts };
}

export async function syncPresetCertificateFolders(
  presets: readonly {
    id: string;
    name: string;
    slug: string;
    tabLabel: string;
    featured: boolean;
    published: boolean;
    order: number;
  }[],
  existingFolders: CertificateFolderRecord[]
): Promise<{ createdCount: number; updatedCount: number }> {
  let createdCount = 0;
  let updatedCount = 0;
  const folderCache = [...existingFolders];

  for (const preset of presets) {
    const existing = folderCache.find(
      (f) =>
        f.id === preset.id ||
        f.slug.toLowerCase() === preset.slug.toLowerCase() ||
        f.name.trim().toLowerCase() === preset.name.trim().toLowerCase()
    );
    if (!existing) {
      const { folder, created } = await createOrGetCertificateFolder(
        {
          name: preset.name,
          tabLabel: preset.tabLabel,
          subtitle: preset.name,
          featured: preset.featured,
          published: preset.published,
          order: preset.order,
        },
        folderCache,
        preset.id
      );
      if (created) {
        createdCount += 1;
        folderCache.push(folder);
      }
      continue;
    }

    if (
      preset.featured &&
      (existing.featured !== true || existing.order !== preset.order || existing.published === false)
    ) {
      await updateCertificateFolder(existing.id, {
        featured: true,
        published: true,
        order: preset.order,
      });
      updatedCount += 1;
    }
  }

  return { createdCount, updatedCount };
}

/* -------------------------------------------------------------------------- */
/* Other Portfolio Collections (Artworks, Competitions, Updates)              */
/* -------------------------------------------------------------------------- */

function normalizeItems(raw: unknown): PortfolioItemRecord[] {
  if (!raw || typeof raw !== 'object') return [];
  const result: PortfolioItemRecord[] = [];
  for (const [id, item] of Object.entries(raw as Record<string, Partial<PortfolioItemRecord>>)) {
    if (!item || typeof item !== 'object' || !item.title) continue;
    const category = clampText(item.category ? String(item.category) : '', BACKEND_LIMITS.categoryMax);
    const summary = clampText(item.summary ? String(item.summary) : '', BACKEND_LIMITS.summaryMax);
    const details = clampText(item.details ? String(item.details) : '', BACKEND_LIMITS.detailsMax);
    const imageUrl = sanitizeExternalUrl(item.imageUrl);
    const linkUrl = sanitizeExternalUrl(item.linkUrl);
    const record: PortfolioItemRecord = {
      id,
      title: clampText(String(item.title), BACKEND_LIMITS.titleMax),
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : 0,
    };
    if (category) record.category = category;
    if (summary) record.summary = summary;
    if (details) record.details = details;
    if (imageUrl) record.imageUrl = imageUrl;
    if (linkUrl) record.linkUrl = linkUrl;
    if (typeof item.updatedAt === 'number') record.updatedAt = item.updatedAt;
    result.push(record);
  }
  return result.sort((a, b) => b.createdAt - a.createdAt);
}

export function subscribePortfolioCollection(
  collection: PortfolioCollectionKey,
  onData: (items: PortfolioItemRecord[]) => void,
  onError?: (err: Error) => void
): () => void {
  const nodeRef = ref(rtdb, PORTFOLIO_DB_PATHS[collection]);
  return onValue(
    nodeRef,
    (snapshot) => {
      onData(snapshot.exists() ? normalizeItems(snapshot.val()) : []);
    },
    (error) => {
      onError?.(error);
    }
  );
}

export async function addPortfolioItem(
  collection: PortfolioCollectionKey,
  input: Omit<PortfolioItemRecord, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const title = clampText(input.title, BACKEND_LIMITS.titleMax);
  if (!title) throw new Error('Title is required.');
  const now = Date.now();
  const newRef = push(ref(rtdb, PORTFOLIO_DB_PATHS[collection]));
  const payload: Record<string, string | number> = {
    title,
    createdAt: now,
    updatedAt: now,
  };
  const category = clampText(input.category, BACKEND_LIMITS.categoryMax);
  if (category) payload.category = category;
  const summary = clampText(input.summary, BACKEND_LIMITS.summaryMax);
  if (summary) payload.summary = summary;
  const details = clampText(input.details, BACKEND_LIMITS.detailsMax);
  if (details) payload.details = details;
  const imageUrl = sanitizeExternalUrl(input.imageUrl);
  if (imageUrl) payload.imageUrl = imageUrl;
  const linkUrl = sanitizeExternalUrl(input.linkUrl);
  if (linkUrl) payload.linkUrl = linkUrl;
  await set(newRef, payload);
  return newRef.key ?? '';
}

export async function deletePortfolioItem(
  collection: PortfolioCollectionKey,
  id: string
): Promise<void> {
  if (!id) return;
  await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS[collection]}/${id}`));
}

export function getFirebaseFriendlyError(err: unknown): string {
  const code = typeof err === 'object' && err && 'code' in err ? String((err as { code: unknown }).code) : '';
  if (code.includes('permission-denied') || code.includes('PERMISSION_DENIED')) {
    return 'Firebase permission denied. Make sure the updated database.rules.json is published in Realtime Database → Rules and you are signed in with the owner email.';
  }
  if (code.includes('auth/unauthorized-domain')) {
    return 'This domain is not yet authorized in Firebase Authentication → Settings → Authorized domains.';
  }
  if (code.includes('auth/operation-not-allowed')) {
    return 'Enable Google Sign-In in Firebase Console → Authentication → Sign-in method.';
  }
  if (code.includes('auth/popup-closed-by-user')) {
    return 'Sign-in popup was closed before completing.';
  }
  if (err instanceof Error) return err.message;
  return 'Something went wrong while contacting Firebase.';
}
