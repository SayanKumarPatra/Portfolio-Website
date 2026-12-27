import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Folder as FolderIcon,
  FolderPlus,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PRESET_CERTIFICATE_FOLDERS } from '../config/certificateOrganizations';
import { useCertificateLibrary } from '../hooks/useCertificateLibrary';
import {
  extractCertificateInfoFromImage,
  extractCertificateInfoFromPdfResult,
  extractRawTextFromPdfFile,
  parseCertificateText,
} from '../services/certificateExtractor';
import {
  convertPdfToImages,
  optimizeCertificateImage,
  optimizeOrganizationLogo,
} from '../services/pdfConverter';
import {
  addCertificate,
  BACKEND_LIMITS,
  createOrGetCertificateFolder,
  deleteCertificate,
  deleteCertificateFolder,
  deleteChunkedAsset,
  getFirebaseFriendlyError,
  importLegacyCertificates,
  saveChunkedAsset,
  syncPresetCertificateFolders,
  updateCertificate,
  updateCertificateFolder,
  type CertificateFolderRecord,
  type CertificatePageRef,
  type PortfolioCertificateRecord,
} from '../services/portfolioBackend';
import { LazyAssetImage } from './LazyAssetImage';

interface AdminCertificatesTabProps {
  onFeedback: (feedback: { kind: 'ok' | 'error'; text: string } | null) => void;
}

type QueueStatus = 'queued' | 'converting' | 'uploading' | 'done' | 'error';

interface UploadQueueItem {
  key: string;
  file: File;
  title: string;
  folderId: string;
  newOrgName: string;
  recipientName: string;
  description: string;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  published: boolean;
  status: QueueStatus;
  stageLabel: string;
  percent: number;
  note?: string;
  error?: string;
}

const CREATE_NEW_FOLDER_VALUE = '__create_new__';

function deriveTitleFromFilename(fileName: string): string {
  return fileName
    .replace(/\.[^/.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, BACKEND_LIMITS.titleMax);
}

function isPdfFile(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdminCertificatesTab({ onFeedback }: AdminCertificatesTabProps) {
  const { t } = useLanguage();
  const { rawFolders, rawCertificates, pendingLegacySeeds, loading } = useCertificateLibrary(t, {
    includeUnpublished: true,
  });

  // Folder create state
  const [newFolderName, setNewFolderName] = useState('');
  const [newFolderFeatured, setNewFolderFeatured] = useState(false);
  const [newFolderPublished, setNewFolderPublished] = useState(true);
  const [newFolderLogoFile, setNewFolderLogoFile] = useState<File | null>(null);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const newLogoInputRef = useRef<HTMLInputElement | null>(null);

  // Folder edit state
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editFolderName, setEditFolderName] = useState('');
  const [editFolderLogoFile, setEditFolderLogoFile] = useState<File | null>(null);
  const [editFolderClearLogo, setEditFolderClearLogo] = useState(false);
  const [savingFolderEdit, setSavingFolderEdit] = useState(false);
  const [confirmDeleteFolderId, setConfirmDeleteFolderId] = useState<string | null>(null);

  // Upload certificate form state
  const [selectedFolderValue, setSelectedFolderValue] = useState<string>('');
  const [uploadNewOrgName, setUploadNewOrgName] = useState('');
  const [certTitle, setCertTitle] = useState('');
  const [certRecipientName, setCertRecipientName] = useState('');
  const [certDescription, setCertDescription] = useState('');
  const [certIssueDate, setCertIssueDate] = useState('');
  const [certCredentialId, setCertCredentialId] = useState('');
  const [certCredentialUrl, setCertCredentialUrl] = useState('');
  const [certPublished, setCertPublished] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [extractStatus, setExtractStatus] = useState<{
    busy: boolean;
    text: string;
  } | null>(null);
  const [queue, setQueue] = useState<UploadQueueItem[]>([]);
  const [uploadingBatch, setUploadingBatch] = useState(false);
  const certFileInputRef = useRef<HTMLInputElement | null>(null);
  const extractTokenRef = useRef(0);

  // Certificate list & edit state
  const [filterFolderId, setFilterFolderId] = useState<string>('all');
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [editCertTitle, setEditCertTitle] = useState('');
  const [editCertFolderId, setEditCertFolderId] = useState('');
  const [editCertRecipientName, setEditCertRecipientName] = useState('');
  const [editCertDescription, setEditCertDescription] = useState('');
  const [editCertIssueDate, setEditCertIssueDate] = useState('');
  const [editCertCredentialId, setEditCertCredentialId] = useState('');
  const [editCertCredentialUrl, setEditCertCredentialUrl] = useState('');
  const [editCertPublished, setEditCertPublished] = useState(true);
  const [savingCertEdit, setSavingCertEdit] = useState(false);
  const [confirmDeleteCertId, setConfirmDeleteCertId] = useState<string | null>(null);
  const [importingLegacy, setImportingLegacy] = useState(false);
  const [syncingPresets, setSyncingPresets] = useState(false);

  const folderCounts = useMemo(() => {
    const map = new Map<string, { published: number; total: number }>();
    for (const folder of rawFolders) {
      map.set(folder.id, { published: 0, total: 0 });
    }
    for (const cert of rawCertificates) {
      const fid = cert.folderId || '';
      const entry = map.get(fid) ?? { published: 0, total: 0 };
      entry.total += 1;
      if (cert.published !== false) entry.published += 1;
      map.set(fid, entry);
    }
    return map;
  }, [rawFolders, rawCertificates]);

  const folderNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const f of rawFolders) map.set(f.id, f.name);
    return map;
  }, [rawFolders]);

  const filteredCerts = useMemo(() => {
    if (filterFolderId === 'all') return rawCertificates;
    return rawCertificates.filter((c) => c.folderId === filterFolderId);
  }, [rawCertificates, filterFolderId]);

  const effectiveFolderValue =
    selectedFolderValue !== CREATE_NEW_FOLDER_VALUE &&
    (rawFolders.some((f) => f.id === selectedFolderValue) ||
      PRESET_CERTIFICATE_FOLDERS.some((p) => p.id === selectedFolderValue))
      ? selectedFolderValue
      : rawFolders.length > 0 && selectedFolderValue === ''
        ? rawFolders[0].id
        : PRESET_CERTIFICATE_FOLDERS[0]?.id ?? CREATE_NEW_FOLDER_VALUE;

  const updateQueueItem = (key: string, patch: Partial<UploadQueueItem>) => {
    setQueue((prev) => prev.map((item) => (item.key === key ? { ...item, ...patch } : item)));
  };

  const missingPresetFolders = useMemo(() => {
    return PRESET_CERTIFICATE_FOLDERS.filter(
      (preset) =>
        !rawFolders.some(
          (f) =>
            f.id === preset.id ||
            f.slug.toLowerCase() === preset.slug.toLowerCase() ||
            f.name.trim().toLowerCase() === preset.name.trim().toLowerCase()
        )
    );
  }, [rawFolders]);

  const uploadFolderOptions = useMemo(() => {
    const merged: Array<{ id: string; name: string }> = rawFolders.map((f) => ({
      id: f.id,
      name: f.name,
    }));
    for (const preset of missingPresetFolders) {
      merged.push({ id: preset.id, name: preset.name });
    }
    return merged;
  }, [rawFolders, missingPresetFolders]);

  const handleSyncPresetFolders = async () => {
    setSyncingPresets(true);
    onFeedback(null);
    try {
      const result = await syncPresetCertificateFolders(PRESET_CERTIFICATE_FOLDERS, rawFolders);
      onFeedback({
        kind: 'ok',
        text: `Synced ${result.createdCount} new folder(s) and updated ${result.updatedCount} featured folder(s). Top 3 set to TCS iON, IBM, Google.`,
      });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setSyncingPresets(false);
    }
  };

  /* ---- Legacy Import ---- */
  const handleImportLegacy = async () => {
    if (pendingLegacySeeds.length === 0) return;
    setImportingLegacy(true);
    onFeedback(null);
    try {
      const result = await importLegacyCertificates(pendingLegacySeeds, rawFolders, rawCertificates);
      onFeedback({
        kind: 'ok',
        text: `Imported ${result.importedFolders} folder(s) and ${result.importedCerts} certificate(s) into Realtime Database.`,
      });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setImportingLegacy(false);
    }
  };

  /* ---- Folder CRUD ---- */
  const handleCreateFolder = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = newFolderName.trim();
    if (!cleanName) return;
    setCreatingFolder(true);
    onFeedback(null);
    try {
      let logoAssetId: string | undefined;
      if (newFolderLogoFile) {
        const optimizedLogo = await optimizeOrganizationLogo(newFolderLogoFile);
        const mime = newFolderLogoFile.type === 'image/svg+xml' ? 'image/svg+xml' : 'image/webp';
        logoAssetId = await saveChunkedAsset(optimizedLogo, mime);
      }
      const { folder, created } = await createOrGetCertificateFolder(
        {
          name: cleanName,
          subtitle: cleanName,
          logoAssetId,
          featured: newFolderFeatured,
          published: newFolderPublished,
        },
        rawFolders
      );
      if (!created && logoAssetId) {
        await deleteChunkedAsset(logoAssetId);
      }
      onFeedback({
        kind: 'ok',
        text: created
          ? `Folder "${folder.name}" created.`
          : `Folder "${folder.name}" already exists — duplicate prevented.`,
      });
      setSelectedFolderValue(folder.id);
      setNewFolderName('');
      setNewFolderFeatured(false);
      setNewFolderPublished(true);
      setNewFolderLogoFile(null);
      if (newLogoInputRef.current) newLogoInputRef.current.value = '';
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setCreatingFolder(false);
    }
  };

  const startEditFolder = (folder: CertificateFolderRecord) => {
    setEditingFolderId(folder.id);
    setEditFolderName(folder.name);
    setEditFolderLogoFile(null);
    setEditFolderClearLogo(false);
    setConfirmDeleteFolderId(null);
  };

  const handleSaveFolderEdit = async (folder: CertificateFolderRecord) => {
    setSavingFolderEdit(true);
    onFeedback(null);
    try {
      let nextLogoAssetId: string | undefined;
      if (editFolderLogoFile) {
        const optimizedLogo = await optimizeOrganizationLogo(editFolderLogoFile);
        const mime = editFolderLogoFile.type === 'image/svg+xml' ? 'image/svg+xml' : 'image/webp';
        nextLogoAssetId = await saveChunkedAsset(optimizedLogo, mime);
      }
      await updateCertificateFolder(folder.id, {
        name: editFolderName,
        logoAssetId: nextLogoAssetId,
        clearLogo: !nextLogoAssetId && editFolderClearLogo,
      });
      if ((nextLogoAssetId || editFolderClearLogo) && folder.logoAssetId) {
        try {
          await deleteChunkedAsset(folder.logoAssetId);
        } catch {
          // Ignore old logo cleanup errors
        }
      }
      setEditingFolderId(null);
      setEditFolderLogoFile(null);
      setEditFolderClearLogo(false);
      onFeedback({ kind: 'ok', text: 'Folder updated.' });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setSavingFolderEdit(false);
    }
  };

  const handleToggleFolderFeatured = async (folder: CertificateFolderRecord) => {
    onFeedback(null);
    try {
      const next = !folder.featured;
      await updateCertificateFolder(folder.id, { featured: next });
      const currentFeatured = rawFolders.filter((f) => f.featured).length;
      if (next && currentFeatured >= 3) {
        onFeedback({
          kind: 'ok',
          text: 'Marked as featured. Homepage displays up to 3 featured folders at a time.',
        });
      }
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  const handleToggleFolderPublished = async (folder: CertificateFolderRecord) => {
    onFeedback(null);
    try {
      await updateCertificateFolder(folder.id, { published: folder.published === false });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  const handleDeleteFolder = async (folder: CertificateFolderRecord) => {
    onFeedback(null);
    try {
      const children = rawCertificates.filter((c) => c.folderId === folder.id);
      await deleteCertificateFolder(folder, children);
      setConfirmDeleteFolderId(null);
      if (filterFolderId === folder.id) setFilterFolderId('all');
      if (selectedFolderValue === folder.id) setSelectedFolderValue(CREATE_NEW_FOLDER_VALUE);
      onFeedback({
        kind: 'ok',
        text: `Folder "${folder.name}" deleted (${children.length} certificate(s) removed).`,
      });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  /* ---- Single / Multi Upload Processing ---- */
  const processSingleUpload = async (item: UploadQueueItem): Promise<void> => {
    const { key, file } = item;
    try {
      let targetFolder: CertificateFolderRecord | null = null;
      if (item.folderId && item.folderId !== CREATE_NEW_FOLDER_VALUE) {
        targetFolder = rawFolders.find((f) => f.id === item.folderId) ?? null;
        if (!targetFolder) {
          const preset = PRESET_CERTIFICATE_FOLDERS.find((p) => p.id === item.folderId);
          if (preset) {
            updateQueueItem(key, {
              status: 'converting',
              stageLabel: `Preparing ${preset.name} folder…`,
              percent: 3,
              error: undefined,
            });
            const created = await createOrGetCertificateFolder(
              {
                name: preset.name,
                tabLabel: preset.tabLabel,
                subtitle: preset.name,
                featured: preset.featured,
                published: preset.published,
                order: preset.order,
              },
              rawFolders,
              preset.id
            );
            targetFolder = created.folder;
          }
        }
      }
      if (!targetFolder) {
        const orgName = item.newOrgName.trim();
        if (!orgName) throw new Error('Select an existing folder or enter an organization name.');
        updateQueueItem(key, {
          status: 'converting',
          stageLabel: 'Preparing organization folder…',
          percent: 3,
          error: undefined,
        });
        const created = await createOrGetCertificateFolder(
          { name: orgName, subtitle: orgName, featured: false, published: true },
          rawFolders
        );
        targetFolder = created.folder;
      }

      const uploadedPages: CertificatePageRef[] = [];
      let thumbnailAssetId = '';
      let originalPdfAssetId: string | undefined;
      let originalPdfName: string | undefined;
      let originalPdfSize: number | undefined;
      let note: string | undefined;
      let extractedMeta: {
        title?: string;
        issuer?: string;
        recipientName?: string;
        issueDate?: string;
        credentialId?: string;
        credentialUrl?: string;
        description?: string;
      } = {};

      if (isPdfFile(file)) {
        updateQueueItem(key, {
          status: 'converting',
          stageLabel: 'Reading PDF…',
          percent: 5,
          error: undefined,
        });

        const converted = await convertPdfToImages(file, (prog) => {
          const label =
            prog.stage === 'reading'
              ? 'Reading PDF…'
              : prog.stage === 'rendering'
                ? `Converting page ${prog.currentPage} of ${prog.totalPages}…`
                : prog.stage === 'thumbnail'
                  ? 'Generating thumbnail…'
                  : 'Conversion complete';
          updateQueueItem(key, {
            status: 'converting',
            stageLabel: label,
            percent: Math.round(prog.percent * 0.45),
          });
        });

        note = converted.originalPdfSkippedReason;
        if (!converted.recoveredAsImage) {
          originalPdfName = converted.originalPdfName;
          originalPdfSize = converted.originalPdfSize;
        }

        // Upload thumbnail + pages + optional original PDF
        const totalUploads =
          1 + converted.pages.length + (converted.originalPdfDataUrl ? 1 : 0);
        let doneUploads = 0;

        const bumpUpload = (label: string, unitPercent: number) => {
          const overall = 45 + Math.round(((doneUploads + unitPercent / 100) / totalUploads) * 52);
          updateQueueItem(key, {
            status: 'uploading',
            stageLabel: label,
            percent: Math.min(97, overall),
          });
        };

        bumpUpload('Uploading thumbnail…', 0);
        thumbnailAssetId = await saveChunkedAsset(
          converted.thumbnail.dataUrl,
          converted.thumbnail.mimeType,
          (p) => bumpUpload('Uploading thumbnail…', p)
        );
        doneUploads += 1;

        for (const page of converted.pages) {
          bumpUpload(`Uploading page ${page.pageNumber} of ${converted.pages.length}…`, 0);
          const assetId = await saveChunkedAsset(page.dataUrl, page.mimeType, (p) =>
            bumpUpload(`Uploading page ${page.pageNumber} of ${converted.pages.length}…`, p)
          );
          uploadedPages.push({
            pageNumber: page.pageNumber,
            assetId,
            width: page.width,
            height: page.height,
            mimeType: page.mimeType,
          });
          doneUploads += 1;
        }

        if (converted.originalPdfDataUrl) {
          bumpUpload('Saving original PDF…', 0);
          originalPdfAssetId = await saveChunkedAsset(
            converted.originalPdfDataUrl,
            'application/pdf',
            (p) => bumpUpload('Saving original PDF…', p)
          );
          doneUploads += 1;
        }

        // Automatically extract certificate details from PDF text layer (or OCR if scanned)
        updateQueueItem(key, {
          status: 'converting',
          stageLabel: 'Extracting certificate details…',
          percent: 95,
        });
        extractedMeta = await extractCertificateInfoFromPdfResult(
          converted.extractedText,
          converted.pages[0]?.dataUrl,
          (prog) => {
            updateQueueItem(key, {
              status: 'converting',
              stageLabel: prog.label,
              percent: Math.min(97, 90 + Math.round(prog.percent * 0.07)),
            });
          }
        );
      } else {
        updateQueueItem(key, {
          status: 'converting',
          stageLabel: 'Optimizing image…',
          percent: 16,
          error: undefined,
        });
        const optimized = await optimizeCertificateImage(file);

        // Automatically run OCR on uploaded certificate image if manual metadata is incomplete
        const needsOcr =
          !item.recipientName ||
          !item.issueDate ||
          !item.credentialId ||
          !item.description ||
          !item.credentialUrl;
        if (needsOcr) {
          updateQueueItem(key, {
            status: 'converting',
            stageLabel: 'Reading text (OCR)…',
            percent: 25,
          });
          extractedMeta = await extractCertificateInfoFromImage(optimized.full.dataUrl, (prog) => {
            updateQueueItem(key, {
              status: 'converting',
              stageLabel: prog.label,
              percent: 25 + Math.round(prog.percent * 0.18),
            });
          });
        }

        updateQueueItem(key, {
          status: 'uploading',
          stageLabel: 'Uploading thumbnail…',
          percent: 45,
        });
        thumbnailAssetId = await saveChunkedAsset(
          optimized.thumbnail.dataUrl,
          optimized.thumbnail.mimeType,
          (p) =>
            updateQueueItem(key, {
              status: 'uploading',
              stageLabel: 'Uploading thumbnail…',
              percent: 45 + Math.round(p * 0.15),
            })
        );

        const pageAssetId = await saveChunkedAsset(
          optimized.full.dataUrl,
          optimized.full.mimeType,
          (p) =>
            updateQueueItem(key, {
              status: 'uploading',
              stageLabel: 'Uploading image…',
              percent: 60 + Math.round(p * 0.35),
            })
        );
        uploadedPages.push({
          pageNumber: 1,
          assetId: pageAssetId,
          width: optimized.full.width,
          height: optimized.full.height,
          mimeType: optimized.full.mimeType,
        });
      }

      updateQueueItem(key, {
        status: 'uploading',
        stageLabel: 'Saving certificate metadata…',
        percent: 98,
      });

      const finalTitle =
        item.title.trim() || extractedMeta.title || deriveTitleFromFilename(file.name);
      const finalDescription = item.description.trim() || extractedMeta.description || '';
      const finalRecipient = item.recipientName.trim() || extractedMeta.recipientName || '';
      const finalIssueDate = item.issueDate.trim() || extractedMeta.issueDate || '';
      const finalCredentialId = item.credentialId.trim() || extractedMeta.credentialId || '';
      const finalCredentialUrl = item.credentialUrl.trim() || extractedMeta.credentialUrl || '';

      await addCertificate({
        folderId: targetFolder.id,
        title: finalTitle,
        issuer: targetFolder.name,
        recipientName: finalRecipient || undefined,
        description: finalDescription,
        summary: finalDescription.slice(0, BACKEND_LIMITS.summaryMax),
        details: finalDescription,
        issueDate: finalIssueDate || undefined,
        credentialId: finalCredentialId || undefined,
        credentialUrl: finalCredentialUrl || undefined,
        thumbnailAssetId,
        pages: uploadedPages,
        pageCount: uploadedPages.length,
        originalPdfAssetId,
        originalPdfName,
        originalPdfSize,
        published: item.published,
        featured: targetFolder.featured,
      });

      updateQueueItem(key, {
        status: 'done',
        stageLabel: `Saved (${uploadedPages.length} ${uploadedPages.length === 1 ? 'page' : 'pages'})`,
        percent: 100,
        note,
      });
    } catch (err) {
      updateQueueItem(key, {
        status: 'error',
        stageLabel: 'Failed',
        error: getFirebaseFriendlyError(err),
      });
    }
  };

  const handleUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      onFeedback({ kind: 'error', text: 'Select at least one PDF or image file to upload.' });
      return;
    }
    const isNewOrg = effectiveFolderValue === CREATE_NEW_FOLDER_VALUE;
    if (isNewOrg && !uploadNewOrgName.trim()) {
      onFeedback({ kind: 'error', text: 'Please select a folder or enter an organization name.' });
      return;
    }

    onFeedback(null);
    const batchItems: UploadQueueItem[] = selectedFiles.map((file, idx) => ({
      key: `${Date.now()}-${idx}-${file.name}`,
      file,
      title: selectedFiles.length === 1 ? certTitle.trim() : '',
      folderId: isNewOrg ? CREATE_NEW_FOLDER_VALUE : effectiveFolderValue,
      newOrgName: isNewOrg ? uploadNewOrgName.trim() : '',
      recipientName: selectedFiles.length === 1 ? certRecipientName.trim() : '',
      description: certDescription.trim(),
      issueDate: selectedFiles.length === 1 ? certIssueDate.trim() : '',
      credentialId: selectedFiles.length === 1 ? certCredentialId.trim() : '',
      credentialUrl: selectedFiles.length === 1 ? certCredentialUrl.trim() : '',
      published: certPublished,
      status: 'queued',
      stageLabel: 'Queued',
      percent: 0,
    }));

    setQueue((prev) => [...batchItems, ...prev]);
    setSelectedFiles([]);
    setExtractStatus(null);
    setCertTitle('');
    setCertRecipientName('');
    setCertDescription('');
    setCertIssueDate('');
    setCertCredentialId('');
    setCertCredentialUrl('');
    if (certFileInputRef.current) certFileInputRef.current.value = '';

    setUploadingBatch(true);
    try {
      for (const item of batchItems) {
        await processSingleUpload(item);
      }
      onFeedback({
        kind: 'ok',
        text: `Processed ${batchItems.length} file(s). Check the upload queue below for details.`,
      });
    } finally {
      setUploadingBatch(false);
    }
  };

  const handleRetryQueueItem = async (item: UploadQueueItem) => {
    setUploadingBatch(true);
    try {
      await processSingleUpload(item);
    } finally {
      setUploadingBatch(false);
    }
  };

  const handleSelectCertificateFiles = async (files: File[]) => {
    setSelectedFiles(files);
    const token = ++extractTokenRef.current;

    if (files.length !== 1) {
      setExtractStatus(
        files.length > 1
          ? {
              busy: false,
              text: 'Details will be auto-extracted from each file during upload.',
            }
          : null
      );
      return;
    }

    const file = files[0];
    setExtractStatus({ busy: true, text: 'Auto-reading certificate details…' });
    try {
      let info = { source: 'none' as 'pdf-text' | 'ocr' | 'none' } as Awaited<
        ReturnType<typeof extractCertificateInfoFromImage>
      >;
      if (isPdfFile(file)) {
        const rawText = await extractRawTextFromPdfFile(file);
        if (rawText.length >= 25) {
          info = parseCertificateText(rawText, 'pdf-text');
        } else {
          setExtractStatus({
            busy: false,
            text: 'Scanned PDF detected — OCR will auto-extract details during upload.',
          });
          return;
        }
      } else {
        info = await extractCertificateInfoFromImage(file, (prog) => {
          if (extractTokenRef.current === token) {
            setExtractStatus({ busy: true, text: prog.label });
          }
        });
      }

      if (extractTokenRef.current !== token) return;

      let filled = 0;
      if (info.title) {
        setCertTitle((prev) => (prev.trim() ? prev : (filled++, info.title!)));
      }
      if (info.recipientName) {
        setCertRecipientName((prev) => (prev.trim() ? prev : (filled++, info.recipientName!)));
      }
      if (info.issueDate) {
        setCertIssueDate((prev) => (prev.trim() ? prev : (filled++, info.issueDate!)));
      }
      if (info.credentialId) {
        setCertCredentialId((prev) => (prev.trim() ? prev : (filled++, info.credentialId!)));
      }
      if (info.credentialUrl) {
        setCertCredentialUrl((prev) => (prev.trim() ? prev : (filled++, info.credentialUrl!)));
      }
      if (info.description) {
        setCertDescription((prev) => (prev.trim() ? prev : (filled++, info.description!)));
      }
      if (info.issuer && effectiveFolderValue === CREATE_NEW_FOLDER_VALUE) {
        setUploadNewOrgName((prev) => (prev.trim() ? prev : info.issuer!));
      }

      setExtractStatus({
        busy: false,
        text:
          filled > 0
            ? `Auto-extracted ${filled} field(s) — review or edit if needed.`
            : 'No structured text matched automatically. You can enter details below.',
      });
    } catch {
      if (extractTokenRef.current === token) {
        setExtractStatus({
          busy: false,
          text: 'Could not preview text automatically; extraction will retry on upload.',
        });
      }
    }
  };

  /* ---- Edit / Delete Saved Certificates ---- */
  const startEditCert = (cert: PortfolioCertificateRecord) => {
    setEditingCertId(cert.id);
    setEditCertTitle(cert.title);
    setEditCertFolderId(cert.folderId || '');
    setEditCertRecipientName(cert.recipientName ?? '');
    setEditCertDescription(cert.description ?? cert.details ?? cert.summary ?? '');
    setEditCertIssueDate(cert.issueDate ?? '');
    setEditCertCredentialId(cert.credentialId ?? '');
    setEditCertCredentialUrl(cert.credentialUrl ?? '');
    setEditCertPublished(cert.published !== false);
    setConfirmDeleteCertId(null);
  };

  const handleSaveCertEdit = async (cert: PortfolioCertificateRecord) => {
    setSavingCertEdit(true);
    onFeedback(null);
    try {
      const targetFolder = rawFolders.find((f) => f.id === editCertFolderId);
      await updateCertificate(cert.id, {
        title: editCertTitle,
        folderId: targetFolder ? targetFolder.id : cert.folderId,
        issuer: targetFolder ? targetFolder.name : cert.issuer,
        recipientName: editCertRecipientName,
        description: editCertDescription,
        issueDate: editCertIssueDate,
        credentialId: editCertCredentialId,
        credentialUrl: editCertCredentialUrl,
        published: editCertPublished,
      });
      setEditingCertId(null);
      onFeedback({ kind: 'ok', text: 'Certificate updated.' });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    } finally {
      setSavingCertEdit(false);
    }
  };

  const handleToggleCertPublished = async (cert: PortfolioCertificateRecord) => {
    onFeedback(null);
    try {
      await updateCertificate(cert.id, { published: cert.published === false });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  const handleDeleteCert = async (cert: PortfolioCertificateRecord) => {
    onFeedback(null);
    try {
      await deleteCertificate(cert);
      setConfirmDeleteCertId(null);
      onFeedback({ kind: 'ok', text: 'Certificate and its stored files were deleted.' });
    } catch (err) {
      onFeedback({ kind: 'error', text: getFirebaseFriendlyError(err) });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* One-click Preset Organization Folder Sync Banner */}
      {!loading && missingPresetFolders.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-3 rounded-lg bg-amber-500/10 border border-amber-400/30">
          <div className="text-xs text-amber-100 leading-relaxed">
            <strong>{missingPresetFolders.length}</strong> of your 23 organization folders are not
            saved in Realtime Database yet (top 3 featured: TCS iON, IBM, Google). You can still
            upload directly to any of them, or save all folders now to manage logos & visibility.
          </div>
          <button
            type="button"
            disabled={syncingPresets}
            onClick={handleSyncPresetFolders}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-xs font-semibold text-black cursor-pointer shrink-0"
          >
            {syncingPresets ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{syncingPresets ? 'Saving…' : `Save ${missingPresetFolders.length} folders`}</span>
          </button>
        </div>
      )}

      {/* Optional Legacy Import Banner */}
      {!loading && pendingLegacySeeds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-3 rounded-lg bg-[#A855F7]/10 border border-[#A855F7]/30">
          <div className="text-xs text-[#E9D5FF] leading-relaxed">
            <strong>{pendingLegacySeeds.length}</strong> existing portfolio certificate(s) (APLL /
            Smart Value) are not yet saved in Realtime Database. Import them to edit, upload files,
            or manage visibility here.
          </div>
          <button
            type="button"
            disabled={importingLegacy}
            onClick={handleImportLegacy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] disabled:opacity-60 text-xs font-semibold text-white cursor-pointer shrink-0"
          >
            {importingLegacy ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{importingLegacy ? 'Importing…' : 'Import existing certificates'}</span>
          </button>
        </div>
      )}

      {/* 1. Organization / Folder Manager */}
      <section className="flex flex-col gap-3 pb-5 border-b border-white/12">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-sm text-white flex items-center gap-2">
            <FolderIcon className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Organization Folders ({rawFolders.length})</span>
          </h2>
          <span className="text-[11px] text-[var(--text-muted)]">
            Homepage shows up to 3 featured folders
          </span>
        </div>

        <form onSubmit={handleCreateFolder} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <label className="flex flex-col gap-1 sm:col-span-5">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Organization / Folder Name *</span>
            <input
              type="text"
              required
              maxLength={BACKEND_LIMITS.folderNameMax}
              placeholder="e.g. Google Career Certificates"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <label className="flex flex-col gap-1 sm:col-span-4">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Logo (optional, PNG/WebP/SVG)</span>
            <input
              ref={newLogoInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={(e) => setNewFolderLogoFile(e.target.files?.[0] ?? null)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-2.5 py-1.5 text-xs text-[#C2C0DC] file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:bg-[#A855F7]/25 file:text-[#E9D5FF] file:text-[11px] file:cursor-pointer"
            />
          </label>

          <div className="flex items-center justify-between sm:justify-end gap-2 sm:col-span-3">
            <label className="inline-flex items-center gap-1.5 text-[11px] text-[#C2C0DC] cursor-pointer">
              <input
                type="checkbox"
                checked={newFolderFeatured}
                onChange={(e) => setNewFolderFeatured(e.target.checked)}
                className="accent-[#A855F7]"
              />
              <span>Featured</span>
            </label>
            <button
              type="submit"
              disabled={creatingFolder}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] disabled:opacity-60 text-xs font-semibold text-white cursor-pointer shrink-0"
            >
              {creatingFolder ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Create</span>
            </button>
          </div>
        </form>

        {rawFolders.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">
            No custom folders created yet. Create one above or upload a certificate directly.
          </p>
        ) : (
          <ul className="flex flex-col border-t border-white/10">
            {rawFolders.map((folder) => {
              const counts = folderCounts.get(folder.id) ?? { published: 0, total: 0 };
              const isEditing = editingFolderId === folder.id;
              const isConfirmDelete = confirmDeleteFolderId === folder.id;

              return (
                <li key={folder.id} className="py-2.5 border-b border-white/10 flex flex-col gap-2">
                  {isEditing ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={editFolderName}
                        maxLength={BACKEND_LIMITS.folderNameMax}
                        onChange={(e) => setEditFolderName(e.target.value)}
                        className="flex-1 min-w-[160px] rounded-lg bg-white/[0.04] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                      />
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={(e) => {
                          setEditFolderLogoFile(e.target.files?.[0] ?? null);
                          setEditFolderClearLogo(false);
                        }}
                        className="max-w-[200px] text-[11px] text-[#C2C0DC]"
                      />
                      {folder.logoAssetId && !editFolderLogoFile && (
                        <label className="inline-flex items-center gap-1 text-[11px] text-rose-300 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editFolderClearLogo}
                            onChange={(e) => setEditFolderClearLogo(e.target.checked)}
                            className="accent-rose-400"
                          />
                          <span>Remove logo</span>
                        </label>
                      )}
                      <button
                        type="button"
                        disabled={savingFolderEdit}
                        onClick={() => handleSaveFolderEdit(folder)}
                        className="px-2.5 py-1 rounded bg-[#A855F7] text-xs font-semibold text-white cursor-pointer"
                      >
                        {savingFolderEdit ? 'Saving…' : 'Save'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingFolderId(null)}
                        className="p-1 text-[#C2C0DC] hover:text-white cursor-pointer"
                        aria-label="Cancel edit"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-md bg-white/[0.05] border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                          {folder.logoAssetId ? (
                            <LazyAssetImage
                              assetId={folder.logoAssetId}
                              alt={folder.name}
                              className="w-full h-full object-contain p-0.5"
                              emptyFallback={<FolderIcon className="w-4 h-4 text-amber-400" aria-hidden="true" />}
                            />
                          ) : (
                            <FolderIcon className="w-4 h-4 text-amber-400" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-white truncate">
                            {folder.name}
                          </p>
                          <p className="text-[11px] text-[var(--text-muted)] truncate">
                            {counts.published} published / {counts.total} total
                            {folder.published === false ? ' · Hidden' : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleFolderFeatured(folder)}
                          title={folder.featured ? 'Remove from Homepage Featured' : 'Feature on Homepage'}
                          aria-label="Toggle featured"
                          className={`p-1.5 rounded hover:bg-white/[0.06] cursor-pointer ${
                            folder.featured ? 'text-amber-400' : 'text-white/35 hover:text-white/75'
                          }`}
                        >
                          <Star
                            className="w-4 h-4"
                            fill={folder.featured ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleFolderPublished(folder)}
                          title={folder.published === false ? 'Publish folder' : 'Unpublish folder'}
                          aria-label="Toggle folder visibility"
                          className={`p-1.5 rounded hover:bg-white/[0.06] cursor-pointer ${
                            folder.published === false
                              ? 'text-white/35 hover:text-white/75'
                              : 'text-emerald-400'
                          }`}
                        >
                          {folder.published === false ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditFolder(folder)}
                          aria-label="Edit folder"
                          className="p-1.5 rounded text-[#C2C0DC] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        {isConfirmDelete ? (
                          <div className="flex items-center gap-1 pl-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteFolder(folder)}
                              className="px-2 py-0.5 rounded bg-rose-500/80 hover:bg-rose-500 text-[11px] font-semibold text-white cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteFolderId(null)}
                              className="text-[11px] text-[#C2C0DC] hover:text-white cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteFolderId(folder.id)}
                            aria-label="Delete folder"
                            className="p-1.5 rounded text-rose-300 hover:text-rose-200 hover:bg-white/[0.06] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 2. Upload Certificates (Single or Multiple, Auto PDF → WebP) */}
      <section className="flex flex-col gap-3 pb-5 border-b border-white/12">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-sm text-white flex items-center gap-2">
            <Upload className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
            <span>Upload Certificates (PDF / Image)</span>
          </h2>
          <span className="text-[11px] text-[var(--text-muted)]">
            PDFs auto-convert every page to WebP
          </span>
        </div>

        <form onSubmit={handleUploadSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Organization Folder *</span>
            <select
              value={effectiveFolderValue}
              onChange={(e) => setSelectedFolderValue(e.target.value)}
              className="rounded-lg bg-[#140d26] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#A855F7]"
            >
              {uploadFolderOptions.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
              <option value={CREATE_NEW_FOLDER_VALUE}>+ Create new organization…</option>
            </select>
          </label>

          {effectiveFolderValue === CREATE_NEW_FOLDER_VALUE ? (
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-[#C2C0DC]">New Organization Name *</span>
              <input
                type="text"
                required
                maxLength={BACKEND_LIMITS.folderNameMax}
                placeholder="e.g. Coursera"
                value={uploadNewOrgName}
                onChange={(e) => setUploadNewOrgName(e.target.value)}
                className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#A855F7]"
              />
            </label>
          ) : (
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-medium text-[#C2C0DC]">
                Certificate Title {selectedFiles.length > 1 ? '(auto from filenames)' : '(optional)'}
              </span>
              <input
                type="text"
                disabled={selectedFiles.length > 1}
                maxLength={BACKEND_LIMITS.titleMax}
                placeholder={selectedFiles.length > 1 ? 'Derived per file' : 'Auto from filename if blank'}
                value={certTitle}
                onChange={(e) => setCertTitle(e.target.value)}
                className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white disabled:opacity-50 focus:outline-none focus:border-[#A855F7]"
              />
            </label>
          )}

          {effectiveFolderValue === CREATE_NEW_FOLDER_VALUE && (
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className="text-[11px] font-medium text-[#C2C0DC]">
                Certificate Title {selectedFiles.length > 1 ? '(auto from filenames)' : '(optional)'}
              </span>
              <input
                type="text"
                disabled={selectedFiles.length > 1}
                maxLength={BACKEND_LIMITS.titleMax}
                placeholder={selectedFiles.length > 1 ? 'Derived per file' : 'Auto from filename if blank'}
                value={certTitle}
                onChange={(e) => setCertTitle(e.target.value)}
                className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white disabled:opacity-50 focus:outline-none focus:border-[#A855F7]"
              />
            </label>
          )}

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[11px] font-medium text-[#C2C0DC]">
              Certificate Files * (auto-extracts text via PDF / OCR)
            </span>
            <input
              ref={certFileInputRef}
              type="file"
              multiple
              accept=".pdf,application/pdf,image/png,image/jpeg,image/webp"
              onChange={(e) => void handleSelectCertificateFiles(Array.from(e.target.files ?? []))}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs text-[#C2C0DC] file:mr-3 file:py-1 file:px-2.5 file:rounded file:border-0 file:bg-[#A855F7]/25 file:text-[#E9D5FF] file:text-xs file:font-medium file:cursor-pointer"
            />
            {selectedFiles.length > 0 && (
              <span className="text-[11px] text-[#C084FC]">
                {selectedFiles.length} file(s):{' '}
                {selectedFiles.map((f) => `${f.name} (${formatBytes(f.size)})`).join(', ')}
              </span>
            )}
            {extractStatus && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300/90">
                {extractStatus.busy && (
                  <Loader2 className="w-3 h-3 animate-spin shrink-0" aria-hidden="true" />
                )}
                <span>{extractStatus.text}</span>
              </span>
            )}
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[11px] font-medium text-[#C2C0DC]">
              Recipient Name (auto-extracted if found)
            </span>
            <input
              type="text"
              disabled={selectedFiles.length > 1}
              maxLength={BACKEND_LIMITS.recipientMax}
              value={certRecipientName}
              onChange={(e) => setCertRecipientName(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white disabled:opacity-50 focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Issue Date (optional)</span>
            <input
              type="text"
              disabled={selectedFiles.length > 1}
              maxLength={BACKEND_LIMITS.dateMax}
              value={certIssueDate}
              onChange={(e) => setCertIssueDate(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white disabled:opacity-50 focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Credential ID (optional)</span>
            <input
              type="text"
              disabled={selectedFiles.length > 1}
              maxLength={BACKEND_LIMITS.credentialIdMax}
              value={certCredentialId}
              onChange={(e) => setCertCredentialId(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white disabled:opacity-50 focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Verification Link (optional)</span>
            <input
              type="url"
              placeholder="https://..."
              maxLength={BACKEND_LIMITS.urlMax}
              value={certCredentialUrl}
              onChange={(e) => setCertCredentialUrl(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[11px] font-medium text-[#C2C0DC]">Description (optional)</span>
            <textarea
              rows={2}
              maxLength={BACKEND_LIMITS.detailsMax}
              value={certDescription}
              onChange={(e) => setCertDescription(e.target.value)}
              className="rounded-lg bg-white/[0.04] border border-white/15 px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#A855F7]"
            />
          </label>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-[#C2C0DC] cursor-pointer">
              <input
                type="checkbox"
                checked={certPublished}
                onChange={(e) => setCertPublished(e.target.checked)}
                className="accent-[#A855F7]"
              />
              <span>Publish immediately on website</span>
            </label>

            <button
              type="submit"
              disabled={uploadingBatch || selectedFiles.length === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A855F7] hover:bg-[#9333EA] disabled:opacity-50 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              {uploadingBatch ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {uploadingBatch
                  ? 'Processing…'
                  : selectedFiles.length > 1
                    ? `Convert & Upload ${selectedFiles.length} Files`
                    : 'Convert & Upload Certificate'}
              </span>
            </button>
          </div>
        </form>

        {/* Live Conversion & Upload Queue */}
        {queue.length > 0 && (
          <div className="flex flex-col gap-2 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Upload Progress
              </span>
              {!uploadingBatch && (
                <button
                  type="button"
                  onClick={() => setQueue([])}
                  className="text-[11px] text-[#C2C0DC] hover:text-white cursor-pointer"
                >
                  Clear queue
                </button>
              )}
            </div>
            <ul className="flex flex-col gap-2">
              {queue.map((item) => (
                <li
                  key={item.key}
                  className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {item.status === 'done' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      ) : item.status === 'error' ? (
                        <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <Loader2
                          className="w-4 h-4 text-[#C084FC] animate-spin shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-xs font-semibold text-white truncate">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                        {item.stageLabel} {item.status !== 'error' ? `· ${item.percent}%` : ''}
                      </span>
                      {item.status === 'error' && (
                        <button
                          type="button"
                          disabled={uploadingBatch}
                          onClick={() => handleRetryQueueItem(item)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#A855F7]/25 hover:bg-[#A855F7]/40 text-[11px] font-semibold text-[#E9D5FF] cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" aria-hidden="true" />
                          <span>Retry</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-200 ${
                        item.status === 'done'
                          ? 'bg-emerald-400'
                          : item.status === 'error'
                            ? 'bg-rose-400'
                            : 'bg-[#A855F7]'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  {item.note && (
                    <p className="text-[11px] text-amber-200/90 leading-snug">{item.note}</p>
                  )}
                  {item.error && (
                    <p className="text-[11px] text-rose-300 leading-snug">{item.error}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. Saved Certificates List */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-semibold text-sm text-white">
            Saved Certificates ({filteredCerts.length})
          </h2>
          {rawFolders.length > 0 && (
            <select
              value={filterFolderId}
              onChange={(e) => setFilterFolderId(e.target.value)}
              aria-label="Filter saved certificates by folder"
              className="rounded-lg bg-[#140d26] border border-white/15 px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#A855F7]"
            >
              <option value="all">All Folders ({rawCertificates.length})</option>
              {rawFolders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({folderCounts.get(f.id)?.total ?? 0})
                </option>
              ))}
            </select>
          )}
        </div>

        {loading ? (
          <p className="text-xs text-[var(--text-muted)]">Loading certificates…</p>
        ) : filteredCerts.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">
            No certificates in Realtime Database for this filter yet.
          </p>
        ) : (
          <ul className="flex flex-col border-t border-white/10">
            {filteredCerts.map((cert) => {
              const isEditing = editingCertId === cert.id;
              const isConfirmDelete = confirmDeleteCertId === cert.id;
              const folderLabel =
                (cert.folderId && folderNameById.get(cert.folderId)) || cert.issuer;
              const pageCount = cert.pages?.length ?? cert.pageCount ?? (cert.imageUrl ? 1 : 0);

              return (
                <li key={cert.id} className="py-2.5 border-b border-white/10 flex flex-col gap-2">
                  {isEditing ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                      <label className="flex flex-col gap-1">
                        <span className="text-[11px] text-[#C2C0DC]">Title</span>
                        <input
                          type="text"
                          maxLength={BACKEND_LIMITS.titleMax}
                          value={editCertTitle}
                          onChange={(e) => setEditCertTitle(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-[11px] text-[#C2C0DC]">Folder</span>
                        <select
                          value={editCertFolderId}
                          onChange={(e) => setEditCertFolderId(e.target.value)}
                          className="rounded bg-[#140d26] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        >
                          {rawFolders.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="flex flex-col gap-1 sm:col-span-2">
                        <span className="text-[11px] text-[#C2C0DC]">Recipient Name</span>
                        <input
                          type="text"
                          maxLength={BACKEND_LIMITS.recipientMax}
                          value={editCertRecipientName}
                          onChange={(e) => setEditCertRecipientName(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-[11px] text-[#C2C0DC]">Issue Date</span>
                        <input
                          type="text"
                          maxLength={BACKEND_LIMITS.dateMax}
                          value={editCertIssueDate}
                          onChange={(e) => setEditCertIssueDate(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-[11px] text-[#C2C0DC]">Credential ID</span>
                        <input
                          type="text"
                          maxLength={BACKEND_LIMITS.credentialIdMax}
                          value={editCertCredentialId}
                          onChange={(e) => setEditCertCredentialId(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <label className="flex flex-col gap-1 sm:col-span-2">
                        <span className="text-[11px] text-[#C2C0DC]">Verification Link</span>
                        <input
                          type="url"
                          maxLength={BACKEND_LIMITS.urlMax}
                          value={editCertCredentialUrl}
                          onChange={(e) => setEditCertCredentialUrl(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <label className="flex flex-col gap-1 sm:col-span-2">
                        <span className="text-[11px] text-[#C2C0DC]">Description</span>
                        <textarea
                          rows={2}
                          maxLength={BACKEND_LIMITS.detailsMax}
                          value={editCertDescription}
                          onChange={(e) => setEditCertDescription(e.target.value)}
                          className="rounded bg-white/[0.05] border border-white/15 px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#A855F7]"
                        />
                      </label>
                      <div className="sm:col-span-2 flex items-center justify-between gap-2 pt-1">
                        <label className="inline-flex items-center gap-1.5 text-xs text-[#C2C0DC] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editCertPublished}
                            onChange={(e) => setEditCertPublished(e.target.checked)}
                            className="accent-[#A855F7]"
                          />
                          <span>Published</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingCertId(null)}
                            className="px-2.5 py-1 rounded text-xs text-[#C2C0DC] hover:text-white cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={savingCertEdit}
                            onClick={() => handleSaveCertEdit(cert)}
                            className="px-3 py-1 rounded bg-[#A855F7] hover:bg-[#9333EA] text-xs font-semibold text-white cursor-pointer"
                          >
                            {savingCertEdit ? 'Saving…' : 'Save'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-11 h-9 rounded bg-white/[0.04] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                          {cert.thumbnailAssetId || cert.imageUrl ? (
                            <LazyAssetImage
                              assetId={cert.thumbnailAssetId}
                              fallbackUrl={cert.imageUrl}
                              alt={cert.title}
                              className="w-full h-full object-cover"
                              emptyFallback={
                                <ImageIcon className="w-4 h-4 text-white/30" aria-hidden="true" />
                              }
                            />
                          ) : (
                            <FileText className="w-4 h-4 text-amber-300/70" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-white truncate">
                            {cert.title}
                          </p>
                          <p className="text-[11px] text-[var(--text-muted)] truncate">
                            {folderLabel}
                            {cert.recipientName ? ` · ${cert.recipientName}` : ''}
                            {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                            {pageCount > 0 ? ` · ${pageCount}p` : ''}
                            {cert.originalPdfAssetId ? ' · PDF' : ''}
                            {cert.published === false ? ' · Hidden' : ''}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleCertPublished(cert)}
                          title={cert.published === false ? 'Publish' : 'Unpublish'}
                          aria-label="Toggle published"
                          className={`p-1.5 rounded hover:bg-white/[0.06] cursor-pointer ${
                            cert.published === false
                              ? 'text-white/35 hover:text-white/75'
                              : 'text-emerald-400'
                          }`}
                        >
                          {cert.published === false ? (
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Eye className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditCert(cert)}
                          aria-label="Edit certificate"
                          className="p-1.5 rounded text-[#C2C0DC] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                        {isConfirmDelete ? (
                          <div className="flex items-center gap-1 pl-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteCert(cert)}
                              className="px-2 py-0.5 rounded bg-rose-500/80 hover:bg-rose-500 text-[11px] font-semibold text-white cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteCertId(null)}
                              className="text-[11px] text-[#C2C0DC] hover:text-white cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCertId(cert.id)}
                            aria-label="Delete certificate"
                            className="p-1.5 rounded text-rose-300 hover:text-rose-200 hover:bg-white/[0.06] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
