import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Edit3,
  FileText,
  Home,
  ShieldAlert,
} from 'lucide-react';
import {
  ApplicantProfile,
  ApplicationRecord,
  DocumentId,
  Language,
  SchemeId,
  UploadedDocument,
} from '../types/app';
import { SCHEMES } from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import { downloadDemoAcknowledgement, formatBytes } from '../utils/acknowledgement';

interface ReviewScreenProps {
  language: Language;
  applicant: ApplicantProfile;
  selectedSchemeId: SchemeId;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  consentAccepted: boolean;
  application: ApplicationRecord;
  onUpdateApplicant: (updated: ApplicantProfile) => void;
  onSelectScheme: (id: SchemeId) => void;
  onToggleConsent: (checked: boolean) => void;
  onSubmitApplication: () => void;
  onEditDocuments: () => void;
  onBack: () => void;
  onTrackStatus: () => void;
  onReturnHome: () => void;
}

const DOC_ORDER: DocumentId[] = ['aadhaar', 'passbook', 'landRecord', 'photo'];

export const ReviewScreen: React.FC<ReviewScreenProps> = ({
  language,
  applicant,
  selectedSchemeId,
  documents,
  consentAccepted,
  application,
  onUpdateApplicant,
  onSelectScheme,
  onToggleConsent,
  onSubmitApplication,
  onEditDocuments,
  onBack,
  onTrackStatus,
  onReturnHome,
}) => {
  const t = TRANSLATIONS[language];
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<ApplicantProfile>(applicant);
  const [draftSchemeId, setDraftSchemeId] = useState<SchemeId>(selectedSchemeId);
  const [editError, setEditError] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];

  const uploadedDocNames = DOC_ORDER.map((id) => {
    const d = documents[id];
    return d
      ? `${t.documents.items[id].title}: ${d.fileName} (${formatBytes(d.fileSize)})`
      : `${t.documents.items[id].title}: ${t.documents.pendingLabel}`;
  });

  const handleSaveEdit = () => {
    if (!draft.name.trim() || !draft.location.trim()) {
      setEditError(true);
      return;
    }
    setEditError(false);
    onUpdateApplicant({
      ...draft,
      name: draft.name.trim(),
      location: draft.location.trim(),
      village: draft.village.trim() || 'Baramati, Pune',
      phone: draft.phone.trim() || '98XXX-XX410',
    });
    onSelectScheme(draftSchemeId);
    setIsEditing(false);
  };

  const handleSubmit = () => {
    if (!consentAccepted) {
      setConsentError(true);
      return;
    }
    setConsentError(false);
    onSubmitApplication();
  };

  if (application.submitted) {
    const submittedFormatted = new Date(application.submittedAt).toLocaleString(
      language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
      { dateStyle: 'medium', timeStyle: 'short' }
    );

    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-3xl mx-auto space-y-6"
      >
        <div className="bg-white rounded-3xl border border-[#159B62]/40 p-6 md:p-9 space-y-6 shadow-md">
          <div className="flex flex-col items-center text-center space-y-3">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="w-16 h-16 rounded-full bg-emerald-100 text-[#159B62] flex items-center justify-center"
            >
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </motion.div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
              {t.review.successTitle}
            </h1>
            <p className="text-sm md:text-base text-slate-600 max-w-xl leading-relaxed">
              {t.review.successSubtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-[#10233F] text-white p-6 text-center space-y-1.5">
            <p className="text-xs font-semibold text-[#FF9933]">
              {t.review.refNumberLabel}
            </p>
            <p className="text-2xl md:text-3xl font-extrabold font-mono-tabular tracking-wide">
              {application.referenceNumber}
            </p>
            <p className="text-xs text-blue-200 pt-1">
              {t.review.submittedOnLabel}: {submittedFormatted}
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF9F6] rounded-2xl border border-slate-200 p-4 md:p-5">
            <div>
              <dt className="text-xs text-slate-500">{t.review.fields.name}</dt>
              <dd className="text-sm font-bold text-[#10233F] mt-0.5">{applicant.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">{t.review.fields.location}</dt>
              <dd className="text-sm font-bold text-[#10233F] mt-0.5">{applicant.location}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">{t.review.fields.selectedScheme}</dt>
              <dd className="text-sm font-bold text-[#2457D6] mt-0.5">
                {selectedScheme.title[language]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">{t.review.fields.preferredLanguage}</dt>
              <dd className="text-sm font-bold text-[#10233F] mt-0.5">
                {t.common.languageName[applicant.preferredLanguage]}
              </dd>
            </div>
          </dl>

          <div className="bg-[#EAF1FF]/80 border border-[#2457D6]/20 rounded-2xl px-4 py-3 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#2457D6] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs md:text-sm text-[#10233F] font-medium leading-relaxed">
              {t.review.simulationBanner}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onTrackStatus}
              className="flex-1 min-h-[52px] px-6 py-3 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 transition-colors cursor-pointer"
            >
              <span>{t.review.trackStatusBtn}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                downloadDemoAcknowledgement(
                  applicant,
                  selectedScheme,
                  application,
                  language,
                  uploadedDocNames
                )
              }
              className="min-h-[52px] px-5 py-3 rounded-2xl bg-[#10233F] hover:bg-[#19355E] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.review.downloadAckBtn}</span>
            </button>

            <button
              type="button"
              onClick={onReturnHome}
              className="min-h-[52px] px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.review.returnHomeBtn}</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const missingDocsCount = DOC_ORDER.filter((id) => !documents[id]).length;

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
            {t.review.pageTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl">
            {t.review.pageSubtitle}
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

      <div className="bg-[#EAF1FF]/80 border border-[#2457D6]/20 rounded-2xl px-4 py-3.5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#2457D6] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs md:text-sm text-[#10233F] font-medium leading-relaxed">
          {t.review.simulationBanner}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Applicant Details & Consent */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 md:p-7 space-y-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg md:text-xl font-bold text-[#10233F]">
              {t.review.applicantSectionTitle}
            </h2>
            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setDraft(applicant);
                  setDraftSchemeId(selectedSchemeId);
                  setEditError(false);
                  setIsEditing(true);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs md:text-sm font-bold text-[#2457D6] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" aria-hidden="true" />
                <span>{t.review.editInfoBtn}</span>
              </button>
            )}
          </div>

          {!isEditing ? (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF9F6] rounded-2xl border border-slate-200 p-4 md:p-5">
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.name}</dt>
                <dd className="text-sm md:text-base font-bold text-[#10233F] mt-0.5">
                  {applicant.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.location}</dt>
                <dd className="text-sm md:text-base font-bold text-[#10233F] mt-0.5">
                  {applicant.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.village}</dt>
                <dd className="text-sm font-semibold text-slate-800 mt-0.5">
                  {applicant.village}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.phone}</dt>
                <dd className="text-sm font-semibold font-mono-tabular text-slate-800 mt-0.5">
                  {applicant.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">
                  {t.review.fields.preferredLanguage}
                </dt>
                <dd className="text-sm font-semibold text-slate-800 mt-0.5">
                  {t.common.languageName[applicant.preferredLanguage]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.selectedScheme}</dt>
                <dd className="text-sm font-bold text-[#2457D6] mt-0.5">
                  {selectedScheme.title[language]} ({selectedScheme.code})
                </dd>
              </div>
            </dl>
          ) : (
            <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200 p-4 md:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {t.review.fields.name}
                  </span>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-[#10233F]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {t.review.fields.location}
                  </span>
                  <input
                    type="text"
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-[#10233F]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {t.review.fields.village}
                  </span>
                  <input
                    type="text"
                    value={draft.village}
                    onChange={(e) => setDraft({ ...draft, village: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-[#10233F]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {t.review.fields.preferredLanguage}
                  </span>
                  <select
                    value={draft.preferredLanguage}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        preferredLanguage: e.target.value as Language,
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-[#10233F]"
                  >
                    <option value="hi">हिंदी</option>
                    <option value="en">English</option>
                    <option value="mr">मराठी</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">
                  {t.review.fields.selectedScheme}
                </span>
                <select
                  value={draftSchemeId}
                  onChange={(e) => setDraftSchemeId(e.target.value as SchemeId)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-[#10233F]"
                >
                  {SCHEMES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title[language]} ({s.code})
                    </option>
                  ))}
                </select>
              </label>

              {editError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-900 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0" aria-hidden="true" />
                  <span>{t.review.validationError}</span>
                </div>
              )}

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#10233F] hover:bg-[#19355E] text-white text-sm font-bold cursor-pointer"
                >
                  {t.common.save}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setEditError(false);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer"
                >
                  {t.common.cancel}
                </button>
              </div>
            </div>
          )}

          <div className="pt-2 space-y-4">
            <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 bg-[#FAF9F6] cursor-pointer hover:border-[#2457D6]/40">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => {
                  setConsentError(false);
                  onToggleConsent(e.target.checked);
                }}
                className="mt-0.5 w-5 h-5 rounded border-slate-300 text-[#2457D6] accent-[#2457D6] shrink-0 cursor-pointer"
              />
              <span className="text-xs md:text-sm text-[#10233F] leading-relaxed font-medium">
                {t.review.consentText}
              </span>
            </label>

            {consentError && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-sm text-red-900"
              >
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.review.consentError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.review.submitBtn}</span>
            </button>
          </div>
        </section>

        {/* Right: Document Checklist */}
        <aside className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 md:p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#10233F]">
              {t.review.docsSectionTitle}
            </h2>
            <button
              type="button"
              onClick={onEditDocuments}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-[#2457D6] cursor-pointer"
            >
              {t.review.editDocsBtn}
            </button>
          </div>

          {missingDocsCount > 0 && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amber-950">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.review.missingDocAlert}</span>
            </div>
          )}

          <ul className="divide-y divide-slate-100">
            {DOC_ORDER.map((id) => {
              const doc = documents[id];
              return (
                <li key={id} className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    {doc ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#159B62] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Clock
                        className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#10233F]">
                        {t.documents.items[id].title}
                      </p>
                      {doc ? (
                        <p className="text-xs text-slate-600 truncate mt-0.5 flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{doc.fileName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums shrink-0">
                            {formatBytes(doc.fileSize)}
                          </span>
                        </p>
                      ) : (
                        <p className="text-xs text-amber-700 mt-0.5">
                          {t.documents.pendingLabel}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
};
