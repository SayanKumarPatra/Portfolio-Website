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
  summaryMax: 240,
  detailsMax: 1500,
  urlMax: 2048,
  dateMax: 40,
  categoryMax: 60,
} as const;

export interface PortfolioCertificateRecord {
  id: string;
  title: string;
  issuer: string;
  summary: string;
  details: string;
  issueDate?: string;
  credentialUrl?: string;
  imageUrl?: string;
  order?: number;
  createdAt: number;
  updatedAt?: number;
}

export interface PortfolioCertificateInput {
  title: string;
  issuer: string;
  summary: string;
  details: string;
  issueDate?: string;
  credentialUrl?: string;
  imageUrl?: string;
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

function normalizeCertificates(raw: unknown): PortfolioCertificateRecord[] {
  if (!raw || typeof raw !== 'object') return [];
  const result: PortfolioCertificateRecord[] = [];
  for (const [id, item] of Object.entries(raw as Record<string, Partial<PortfolioCertificateRecord>>)) {
    if (!item || typeof item !== 'object' || !item.title || !item.issuer) continue;
    const issueDate = clampText(item.issueDate ? String(item.issueDate) : '', BACKEND_LIMITS.dateMax);
    const credentialUrl = sanitizeExternalUrl(item.credentialUrl);
    const imageUrl = sanitizeExternalUrl(item.imageUrl);
    const record: PortfolioCertificateRecord = {
      id,
      title: clampText(String(item.title), BACKEND_LIMITS.titleMax),
      issuer: clampText(String(item.issuer), BACKEND_LIMITS.issuerMax),
      summary: clampText(String(item.summary ?? ''), BACKEND_LIMITS.summaryMax),
      details: clampText(String(item.details ?? item.summary ?? ''), BACKEND_LIMITS.detailsMax),
      order: typeof item.order === 'number' && Number.isFinite(item.order) ? item.order : 0,
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : 0,
    };
    if (issueDate) record.issueDate = issueDate;
    if (credentialUrl) record.credentialUrl = credentialUrl;
    if (imageUrl) record.imageUrl = imageUrl;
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
    throw new Error('Title and issuer are required.');
  }
  const summary = clampText(input.summary, BACKEND_LIMITS.summaryMax);
  const details = clampText(input.details || summary, BACKEND_LIMITS.detailsMax);
  const now = Date.now();
  const listRef = ref(rtdb, PORTFOLIO_DB_PATHS.certificates);
  const newRef = push(listRef);
  const payload: Record<string, string | number> = {
    title,
    issuer,
    summary,
    details,
    order: typeof input.order === 'number' && Number.isFinite(input.order) ? input.order : 0,
    createdAt: now,
    updatedAt: now,
  };
  const issueDate = clampText(input.issueDate, BACKEND_LIMITS.dateMax);
  if (issueDate) payload.issueDate = issueDate;
  const credentialUrl = sanitizeExternalUrl(input.credentialUrl);
  if (credentialUrl) payload.credentialUrl = credentialUrl;
  const imageUrl = sanitizeExternalUrl(input.imageUrl);
  if (imageUrl) payload.imageUrl = imageUrl;
  await set(newRef, payload);
  return newRef.key ?? '';
}

export async function updateCertificate(
  id: string,
  patch: Partial<PortfolioCertificateInput>
): Promise<void> {
  if (!id) throw new Error('Certificate ID is required.');
  const updates: Record<string, string | number | null> = {
    updatedAt: Date.now(),
  };
  if (patch.title !== undefined) {
    updates.title = clampText(patch.title, BACKEND_LIMITS.titleMax);
  }
  if (patch.issuer !== undefined) {
    updates.issuer = clampText(patch.issuer, BACKEND_LIMITS.issuerMax);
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
  if (patch.credentialUrl !== undefined) {
    updates.credentialUrl = sanitizeExternalUrl(patch.credentialUrl) || null;
  }
  if (patch.imageUrl !== undefined) {
    updates.imageUrl = sanitizeExternalUrl(patch.imageUrl) || null;
  }
  await update(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificates}/${id}`), updates);
}

export async function deleteCertificate(id: string): Promise<void> {
  if (!id) return;
  await remove(ref(rtdb, `${PORTFOLIO_DB_PATHS.certificates}/${id}`));
}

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
    return 'Firebase permission denied. Make sure database.rules.json is published in Realtime Database → Rules and you are signed in with the owner email.';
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
