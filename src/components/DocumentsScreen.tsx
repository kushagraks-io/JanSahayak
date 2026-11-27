import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileImage,
  FileText,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { DocumentId, Language, UploadedDocument } from '../types/app';
import { TRANSLATIONS } from '../data/translations';
import { formatBytes } from '../utils/acknowledgement';

interface DocumentsScreenProps {
  language: Language;
  simpleMode: boolean;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  onUploadDocument: (doc: UploadedDocument) => void;
  onRemoveDocument: (id: DocumentId) => void;
  onLoadAllSamples: () => void;
  onBack: () => void;
  onNext: () => void;
}

const DOC_ORDER: DocumentId[] = ['aadhaar', 'passbook', 'landRecord', 'photo'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
]);
const ALLOWED_EXTENSIONS = /\.(pdf|jpe?g|png)$/i;

const SAMPLE_FILES: Record<DocumentId, { name: string; size: number; type: string }> = {
  aadhaar: {
    name: 'sample-aadhaar-demo-only.pdf',
    size: 248320,
    type: 'application/pdf',
  },
  passbook: {
    name: 'sample-bank-passbook-front.jpg',
    size: 412672,
    type: 'image/jpeg',
  },
  landRecord: {
    name: 'sample-7-12-land-extract.pdf',
    size: 583680,
    type: 'application/pdf',
  },
  photo: {
    name: 'sample-passport-photo.png',
    size: 164864,
    type: 'image/png',
  },
};

export const DocumentsScreen: React.FC<DocumentsScreenProps> = ({
  language,
  simpleMode,
  documents,
  onUploadDocument,
  onRemoveDocument,
  onLoadAllSamples,
  onBack,
  onNext,
}) => {
  const t = TRANSLATIONS[language];
  const [dragOverId, setDragOverId] = useState<DocumentId | null>(null);
  const [uploadProgress, setUploadProgress] = useState<Partial<Record<DocumentId, number>>>({});
  const [errors, setErrors] = useState<Partial<Record<DocumentId, string>>>({});
  const [missingWarning, setMissingWarning] = useState(false);

  const fileInputRefs = useRef<Record<DocumentId, HTMLInputElement | null>>({
    aadhaar: null,
    passbook: null,
    landRecord: null,
    photo: null,
  });

  const uploadedCount = DOC_ORDER.filter((id) => Boolean(documents[id])).length;
  const completionPct = Math.round((uploadedCount / DOC_ORDER.length) * 100);
  const allUploaded = uploadedCount === DOC_ORDER.length;

  const simulateLocalUpload = (doc: UploadedDocument) => {
    setErrors((prev) => ({ ...prev, [doc.id]: undefined }));
    setMissingWarning(false);
    setUploadProgress((prev) => ({ ...prev, [doc.id]: 25 }));

    window.setTimeout(() => {
      setUploadProgress((prev) => ({ ...prev, [doc.id]: 70 }));
    }, 130);

    window.setTimeout(() => {
      setUploadProgress((prev) => ({ ...prev, [doc.id]: 100 }));
      onUploadDocument(doc);
      window.setTimeout(() => {
        setUploadProgress((prev) => {
          const next = { ...prev };
          delete next[doc.id];
          return next;
        });
      }, 200);
    }, 320);
  };

  const handleFileSelected = (id: DocumentId, file: File | null) => {
    if (!file) return;

    const validType =
      ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) ||
      ALLOWED_EXTENSIONS.test(file.name);

    if (!validType) {
      setErrors((prev) => ({ ...prev, [id]: t.documents.invalidFormatError }));
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({ ...prev, [id]: t.documents.fileTooLargeError }));
      return;
    }

    if (file.type.startsWith('image/') && file.size <= 150 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        simulateLocalUpload({
          id,
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type || 'image/jpeg',
          uploadedAt: new Date().toISOString(),
          isSampleDemo: false,
          previewDataUrl: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    } else {
      simulateLocalUpload({
        id,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type || 'application/pdf',
        uploadedAt: new Date().toISOString(),
        isSampleDemo: false,
      });
    }
  };

  const handleUseSample = (id: DocumentId) => {
    const sample = SAMPLE_FILES[id];
    simulateLocalUpload({
      id,
      fileName: sample.name,
      fileSize: sample.size,
      fileType: sample.type,
      uploadedAt: new Date().toISOString(),
      isSampleDemo: true,
    });
  };

  const handleContinue = () => {
    if (!allUploaded) {
      setMissingWarning(true);
      return;
    }
    setMissingWarning(false);
    onNext();
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
            {t.documents.pageTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl">
            {t.documents.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-white text-[#10233F] hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.nav.back}</span>
        </button>
      </div>

      {/* Privacy Notice */}
      <div className="bg-[#EAF1FF]/80 border border-[#2457D6]/20 rounded-2xl px-4 py-3.5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#2457D6] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs md:text-sm text-[#10233F] font-medium leading-relaxed">
          {t.documents.privacyWarning}
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Completion Percentage & Checklist */}
        <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-5 md:p-6 space-y-5 shadow-sm lg:sticky lg:top-24">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#10233F]">
                {t.documents.checklistTitle}
              </h2>
              <p className="text-xs md:text-sm font-semibold text-[#2457D6] tabular-nums">
                {t.documents.uploadedCount.replace('{count}', String(uploadedCount))}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-[#10233F] tabular-nums">
                {completionPct}%
              </span>
              <p className="text-[11px] text-slate-500">{t.documents.completionLabel}</p>
            </div>
          </div>

          <div className="h-2.5 bg-[#EAF1FF] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#159B62] rounded-full"
              initial={false}
              animate={{ width: `${completionPct}%` }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <ul className="divide-y divide-slate-100">
            {DOC_ORDER.map((id) => {
              const doc = documents[id];
              const isDone = Boolean(doc);
              return (
                <li key={id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isDone ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#159B62] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="w-5 h-5 text-slate-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`text-sm truncate ${
                        isDone ? 'font-bold text-[#10233F]' : 'text-slate-600'
                      }`}
                    >
                      {t.documents.items[id].title}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-bold shrink-0 ${
                      isDone ? 'text-[#159B62]' : 'text-amber-700'
                    }`}
                  >
                    {isDone ? t.documents.uploadedLabel : t.documents.pendingLabel}
                  </span>
                </li>
              );
            })}
          </ul>

          {!allUploaded && (
            <button
              type="button"
              onClick={() => {
                setMissingWarning(false);
                setErrors({});
                onLoadAllSamples();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#EAF1FF] hover:bg-[#DCE7FF] text-[#10233F] text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#2457D6] shrink-0" aria-hidden="true" />
              <span>{t.documents.loadAllSamplesBtn}</span>
            </button>
          )}
        </aside>

        {/* Right: Document Upload Cards */}
        <div className="lg:col-span-8 space-y-4">
          {DOC_ORDER.map((id, idx) => {
            const meta = t.documents.items[id];
            const uploaded = documents[id];
            const progress = uploadProgress[id];
            const errorMsg = errors[id];
            const isDragging = dragOverId === id;

            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                className={`bg-white rounded-2xl border p-5 transition-colors shadow-xs ${
                  uploaded
                    ? 'border-[#159B62]/50'
                    : isDragging
                    ? 'border-[#2457D6] bg-[#EAF1FF]/40'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-base md:text-lg font-bold text-[#10233F]">
                        {meta.title}
                      </h3>
                      {uploaded && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#159B62]">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>{t.documents.uploadedLabel}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                      {simpleMode ? meta.simpleInstruction : meta.instructionHiEn}
                    </p>
                    <p className="text-xs text-slate-500">{meta.acceptedNote}</p>
                  </div>
                </div>

                <input
                  ref={(el) => {
                    fileInputRefs.current[id] = el;
                  }}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  className="sr-only"
                  aria-label={meta.title}
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    handleFileSelected(id, file);
                    e.target.value = '';
                  }}
                />

                {/* Upload Progress */}
                {typeof progress === 'number' && (
                  <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#10233F]">
                      <span>{t.documents.uploadingLabel}</span>
                      <span className="tabular-nums">{progress}%</span>
                    </div>
                    <div className="h-2 bg-[#EAF1FF] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2457D6] transition-all duration-150"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Uploaded File State */}
                {uploaded && typeof progress !== 'number' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl bg-emerald-50/70 border border-[#159B62]/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {uploaded.previewDataUrl ? (
                        <img
                          src={uploaded.previewDataUrl}
                          alt={uploaded.fileName}
                          className="w-12 h-12 rounded-xl object-cover border border-[#159B62]/30 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-white border border-[#159B62]/25 flex items-center justify-center shrink-0">
                          {uploaded.fileType.includes('image') ? (
                            <FileImage className="w-5 h-5 text-[#159B62]" aria-hidden="true" />
                          ) : (
                            <FileText className="w-5 h-5 text-[#2457D6]" aria-hidden="true" />
                          )}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#10233F] truncate">
                          {uploaded.fileName}
                        </p>
                        <p className="text-xs text-slate-600 tabular-nums">
                          {formatBytes(uploaded.fileSize)}
                          <span aria-hidden="true"> · </span>
                          <span>{uploaded.isSampleDemo ? 'Sample Demo' : 'Local File'}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[id]?.click()}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-[#10233F] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.documents.replaceBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setErrors((prev) => ({ ...prev, [id]: undefined }));
                          onRemoveDocument(id);
                        }}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-red-200 hover:bg-red-50 text-xs font-bold text-red-700 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.documents.removeBtn}</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Drag & Drop Zone */}
                {!uploaded && typeof progress !== 'number' && (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOverId(id);
                    }}
                    onDragLeave={() => setDragOverId(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOverId(null);
                      const file = e.dataTransfer.files?.[0] || null;
                      handleFileSelected(id, file);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-5 text-center space-y-3 transition-colors ${
                      isDragging
                        ? 'border-[#2457D6] bg-[#EAF1FF]/70'
                        : 'border-slate-300 bg-[#FAF9F6] hover:border-[#2457D6]/60'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#EAF1FF] text-[#2457D6] flex items-center justify-center mb-1">
                        <UploadCloud className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <p className="text-xs md:text-sm font-semibold text-[#10233F]">
                        {t.documents.dragPrompt}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {t.documents.formatsHint}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[id]?.click()}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-[#10233F] hover:bg-[#19355E] text-white text-xs md:text-sm font-bold cursor-pointer transition-colors"
                      >
                        {t.documents.browseBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUseSample(id)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-[#2457D6] text-[#10233F] text-xs md:text-sm font-bold cursor-pointer transition-colors"
                      >
                        {t.documents.sampleBtn}
                      </button>
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-3 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-start gap-2 text-xs md:text-sm text-red-900"
                  >
                    <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </motion.div>
            );
          })}

          {missingWarning && (
            <div
              role="alert"
              className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3.5 flex items-start gap-3 text-sm text-red-900"
            >
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.documents.missingDocsWarning}</span>
            </div>
          )}

          {/* Bottom Nav */}
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[48px] px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.back}</span>
            </button>

            <button
              type="button"
              onClick={handleContinue}
              className="min-h-[52px] px-7 py-3 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 transition-colors cursor-pointer"
            >
              <span>{t.documents.proceedToReview}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
