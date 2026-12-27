import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  Award,
  ExternalLink,
  Image as ImageIcon,
  LogOut,
  Plus,
  Trash2,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { OWNER_EMAIL } from '../lib/firebase';
import {
  addCertificate,
  addPortfolioItem,
  BACKEND_LIMITS,
  deleteCertificate,
  deletePortfolioItem,
  getFirebaseFriendlyError,
  isOwnerUser,
  signInOwnerWithGoogle,
  signOutOwner,
  subscribeCertificates,
  subscribeOwnerAuth,
  subscribePortfolioCollection,
  type PortfolioCertificateRecord,
  type PortfolioCollectionKey,
  type PortfolioItemRecord,
} from '../services/portfolioBackend';

interface AdminPortalProps {
  onBack: () => void;
}

type AdminTab = 'certificates' | PortfolioCollectionKey;

const TABS: { key: AdminTab; label: string }[] = [
  { key: 'certificates', label: 'Certificates' },
  { key: 'artworks', label: 'Artworks' },
  { key: 'competitions', label: 'Competitions' },
  { key: 'updates', label: 'Updates' },
];

export function AdminPortal({ onBack }: AdminPortalProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('certificates');

  const [certs, setCerts] = useState<PortfolioCertificateRecord[]>([]);
  const [items, setItems] = useState<PortfolioItemRecord[]>([]);

  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [category, setCategory] = useState('');
  const [summary, setSummary] = useState('');
  const [details, setDetails] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'ok'; text: string } | null>(null);

  useEffect(() => {
    const unsub = subscribeOwnerAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (activeTab === 'certificates') {
      return subscribeCertificates(
        (list) => setCerts(list),
        (err) => setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) })
      );
    }
    return subscribePortfolioCollection(
      activeTab,
      (list) => setItems(list),
      (err) => setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) })
    );
  }, [activeTab]);

  const owner = isOwnerUser(user);

  const resetForm = () => {
    setTitle('');
    setIssuer('');
    setIssueDate('');
    setCategory('');
    setSummary('');
    setDetails('');
    setLinkUrl('');
    setImageUrl('');
  };

  const handleSignIn = async () => {
    setFeedback(null);
    setBusy(true);
    try {
      await signInOwnerWithGoogle();
    } catch (err) {
      setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setFeedback(null);
    await signOutOwner();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!owner) return;
    setFeedback(null);
    setBusy(true);
    try {
      if (activeTab === 'certificates') {
        await addCertificate({
          title,
          issuer,
          issueDate,
          summary,
          details: details || summary,
          credentialUrl: linkUrl,
          imageUrl,
        });
        setFeedback({ kind: 'ok', text: 'Certificate saved to Realtime Database.' });
      } else {
        await addPortfolioItem(activeTab, {
          title,
          category,
          summary,
          details: details || summary,
          imageUrl,
          linkUrl,
        });
        setFeedback({ kind: 'ok', text: 'Item saved to Realtime Database.' });
      }
      resetForm();
    } catch (err) {
      setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCert = async (cert: PortfolioCertificateRecord) => {
    if (!owner) return;
    setFeedback(null);
    try {
      await deleteCertificate(cert.id);
      setFeedback({ kind: 'ok', text: 'Certificate removed.' });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  const handleDeleteItem = async (item: PortfolioItemRecord) => {
    if (!owner || activeTab === 'certificates') return;
    setFeedback(null);
    try {
      await deletePortfolioItem(activeTab, item.id);
      setFeedback({ kind: 'ok', text: 'Item removed.' });
    } catch (err) {
      setFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  return (
    <div className="portfolio-canvas min-h-screen px-4 sm:px-6 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/12">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#C2C0DC] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Portfolio</span>
            </button>
            <span className="w-px h-4 bg-white/20 shrink-0" aria-hidden="true" />
            <h1 className="font-display font-bold text-base sm:text-lg text-white truncate">
              Portfolio Manager
            </h1>
          </div>

          {owner && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2C0DC] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          )}
        </div>

        {feedback && (
          <p
            role="status"
            className={`text-xs sm:text-[13px] px-3 py-2 rounded-lg border ${
              feedback.kind === 'error'
                ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {!authReady ? (
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">Checking session…</p>
        ) : !owner ? (
          <div className="py-6 border-b border-white/12 flex flex-col items-start gap-3">
            <p className="text-sm text-[var(--text-main)]">
              Sign in with <strong className="font-semibold">{OWNER_EMAIL}</strong> to add or
              manage certificates and future portfolio content.
            </p>
            {user && !owner && (
              <p className="text-xs text-rose-300">
                Signed in as {user.email}, which is not authorized for write access.
              </p>
            )}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={handleSignIn}
                className="px-4 py-2 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] disabled:opacity-60 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                {busy ? 'Signing in…' : 'Sign in with Google'}
              </button>
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-xs text-[#C2C0DC] hover:text-white cursor-pointer"
                >
                  Switch account
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 border-b border-white/12 pb-3">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    setFeedback(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === tab.key
                      ? 'bg-[#A855F7] text-white'
                      : 'text-[#C2C0DC] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-5 border-b border-white/12"
            >
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[#C2C0DC]">Title *</span>
                <input
                  type="text"
                  required
                  maxLength={BACKEND_LIMITS.titleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                />
              </label>

              {activeTab === 'certificates' ? (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#C2C0DC]">Issuer *</span>
                  <input
                    type="text"
                    required
                    maxLength={BACKEND_LIMITS.issuerMax}
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                  />
                </label>
              ) : (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#C2C0DC]">Category</span>
                  <input
                    type="text"
                    maxLength={BACKEND_LIMITS.categoryMax}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                  />
                </label>
              )}

              {activeTab === 'certificates' && (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#C2C0DC]">Issue Date</span>
                  <input
                    type="text"
                    placeholder="e.g. Jan 2025"
                    maxLength={BACKEND_LIMITS.dateMax}
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                  />
                </label>
              )}

              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[#C2C0DC]">
                  {activeTab === 'certificates' ? 'Credential Link (optional)' : 'Link (optional)'}
                </span>
                <input
                  type="url"
                  maxLength={BACKEND_LIMITS.urlMax}
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-[#C2C0DC]">Short Summary</span>
                <input
                  type="text"
                  maxLength={BACKEND_LIMITS.summaryMax}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-[#C2C0DC]">Details</span>
                <textarea
                  rows={2}
                  maxLength={BACKEND_LIMITS.detailsMax}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                />
              </label>

              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-[#C2C0DC]">
                  Image URL (optional — e.g. ImgBB, Cloudinary, GitHub or direct Drive image link)
                </span>
                <input
                  type="url"
                  maxLength={BACKEND_LIMITS.urlMax}
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#A855F7]"
                />
              </label>

              <div className="sm:col-span-2 flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] disabled:opacity-60 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{busy ? 'Saving…' : `Add to ${activeTab}`}</span>
                </button>
              </div>
            </form>

            <div className="flex flex-col gap-2">
              <h2 className="font-display font-semibold text-sm text-white">
                Saved {activeTab} ({activeTab === 'certificates' ? certs.length : items.length})
              </h2>

              {activeTab === 'certificates' ? (
                certs.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)]">
                    No certificates stored in Realtime Database yet.
                  </p>
                ) : (
                  <ul className="flex flex-col border-t border-white/10">
                    {certs.map((cert) => (
                      <li
                        key={cert.id}
                        className="py-2.5 border-b border-white/10 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Award className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white truncate">{cert.title}</p>
                            <p className="text-xs text-[#C084FC] truncate">
                              {cert.issuer}
                              {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {cert.imageUrl && (
                            <a
                              href={cert.imageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Open image"
                              className="p-1.5 text-[#C2C0DC] hover:text-white"
                            >
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteCert(cert)}
                            aria-label="Delete certificate"
                            className="p-1.5 text-rose-300 hover:text-rose-200 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : items.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  No {activeTab} stored in Realtime Database yet.
                </p>
              ) : (
                <ul className="flex flex-col border-t border-white/10">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="py-2.5 border-b border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ImageIcon className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{item.title}</p>
                          {item.category && (
                            <p className="text-xs text-[var(--text-muted)] truncate">
                              {item.category}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.imageUrl && (
                          <a
                            href={item.imageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open image"
                            className="p-1.5 text-[#C2C0DC] hover:text-white"
                          >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item)}
                          aria-label="Delete item"
                          className="p-1.5 text-rose-300 hover:text-rose-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
