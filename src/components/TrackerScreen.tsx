import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  FileSearch,
  Home,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import {
  ApplicantProfile,
  ApplicationRecord,
  ApplicationStatus,
  DocumentId,
  Language,
  SchemeId,
  UploadedDocument,
} from '../types/app';
import { SCHEMES } from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import { downloadDemoAcknowledgement, formatBytes } from '../utils/acknowledgement';

interface TrackerScreenProps {
  language: Language;
  applicant: ApplicantProfile;
  selectedSchemeId: SchemeId;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  application: ApplicationRecord;
  onChangeStatus: (status: ApplicationStatus) => void;
  onCopyReference: () => void;
  onStartDemoApplication: () => void;
  onLoadSampleSubmitted: () => void;
  onReturnHome: () => void;
  onResetDemo: () => void;
}

const STATUS_LIST: ApplicationStatus[] = [
  'submitted',
  'under_verification',
  'approved',
  'additional_info',
  'rejected',
];

const DOC_ORDER: DocumentId[] = ['aadhaar', 'passbook', 'landRecord', 'photo'];

export const TrackerScreen: React.FC<TrackerScreenProps> = ({
  language,
  applicant,
  selectedSchemeId,
  documents,
  application,
  onChangeStatus,
  onCopyReference,
  onStartDemoApplication,
  onLoadSampleSubmitted,
  onReturnHome,
  onResetDemo,
}) => {
  const t = TRANSLATIONS[language];
  const [copied, setCopied] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [supportQuery, setSupportQuery] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];

  const docCount = DOC_ORDER.filter((id) => Boolean(documents[id])).length;
  const uploadedDocNames = DOC_ORDER.map((id) => {
    const d = documents[id];
    return d
      ? `${t.documents.items[id].title}: ${d.fileName} (${formatBytes(d.fileSize)})`
      : `${t.documents.items[id].title}: ${t.documents.pendingLabel}`;
  });

  const handleCopyRef = async () => {
    try {
      await navigator.clipboard.writeText(application.referenceNumber);
      setCopied(true);
      onCopyReference();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!application.submitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/90 p-6 md:p-10 text-center space-y-5 shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-[#EAF1FF] text-[#2457D6] flex items-center justify-center mx-auto">
          <FileSearch className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl md:text-2xl font-extrabold text-[#10233F]">
            {t.tracker.noAppTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.tracker.noAppDesc}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onStartDemoApplication}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 cursor-pointer"
          >
            <span>{t.tracker.startApplicationBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onLoadSampleSubmitted}
            className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm cursor-pointer"
          >
            {t.common.illustrativeLabel}: Rahul Patil (PM-KISAN)
          </button>
        </div>
      </div>
    );
  }

  const currentStatus = application.status;
  const statusInfo = t.tracker.statuses[currentStatus];
  const submittedFormatted = new Date(application.submittedAt).toLocaleString(
    language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
    { dateStyle: 'medium', timeStyle: 'short' }
  );

  const stage2Active = currentStatus === 'under_verification';
  const stage2Done =
    currentStatus === 'approved' ||
    currentStatus === 'additional_info' ||
    currentStatus === 'rejected';
  const stage3Reached = stage2Done;

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
            {t.tracker.pageTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl">
            {t.tracker.pageSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-300 bg-white text-[#10233F] hover:bg-slate-50 text-sm font-semibold transition-colors cursor-pointer"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{t.tracker.actions.returnHome}</span>
        </button>
      </div>

      {/* Trust Notice */}
      <div className="bg-[#EAF1FF]/80 border border-[#2457D6]/20 rounded-2xl px-4 py-3 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#2457D6] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs md:text-sm text-[#10233F] font-medium leading-relaxed">
          {t.common.demoNotice}
        </p>
      </div>

      {/* Approved Celebration Banner */}
      {currentStatus === 'approved' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#159B62] to-[#117A4D] text-white p-5 md:p-6 shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 0.7 }}
              className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0"
            >
              <Award className="w-7 h-7 text-amber-200" aria-hidden="true" />
            </motion.div>
            <div>
              <p className="text-base md:text-lg font-extrabold">
                {t.tracker.celebrationBanner}
              </p>
              <p className="text-xs md:text-sm text-emerald-100 mt-0.5">
                {statusInfo.nextAction}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Fintech-Style Dashboard Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Hero Status Card + Metrics + Actions */}
        <section className="lg:col-span-7 space-y-5">
          {/* Midnight Navy Reference & Status Hero Card */}
          <div className="bg-[#10233F] text-white rounded-3xl p-6 md:p-7 space-y-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-200">
                  {t.tracker.refLabel}
                </p>
                <div className="flex items-center gap-2.5">
                  <p className="text-xl md:text-2xl font-extrabold font-mono-tabular tracking-wide">
                    {application.referenceNumber}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyRef}
                    aria-label={t.tracker.copyRefBtn}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#159B62]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 self-start">
                {currentStatus === 'approved' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#159B62] shrink-0" aria-hidden="true" />
                ) : currentStatus === 'additional_info' ? (
                  <AlertTriangle className="w-4 h-4 text-[#FF9933] shrink-0" aria-hidden="true" />
                ) : currentStatus === 'rejected' ? (
                  <XCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4 text-[#FF9933] shrink-0" aria-hidden="true" />
                )}
                <span className="text-xs font-bold whitespace-nowrap">
                  {statusInfo.label}
                </span>
              </div>
            </div>

            {/* 4 Key Metrics Grid */}
            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <dt className="text-[11px] text-blue-200">{t.tracker.schemeLabel}</dt>
                <dd className="text-sm md:text-base font-bold mt-0.5">
                  {selectedScheme.title[language]}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-blue-200">
                  {t.tracker.submittedDateLabel}
                </dt>
                <dd className="text-xs md:text-sm font-semibold mt-0.5 tabular-nums">
                  {submittedFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-blue-200">
                  {t.tracker.docStatusLabel}
                </dt>
                <dd className="text-xs md:text-sm font-bold text-emerald-300 mt-0.5 tabular-nums">
                  {t.tracker.docVerifiedCount.replace('{count}', String(docCount))}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-blue-200">{t.tracker.estTimeLabel}</dt>
                <dd className="text-xs md:text-sm font-semibold text-[#FF9933] mt-0.5">
                  {selectedScheme.estimatedTime[language]}
                </dd>
              </div>
            </dl>
          </div>

          {/* Plain-Language Meaning & Next Step Card */}
          <div
            role="status"
            aria-live="polite"
            className="bg-white rounded-3xl border border-slate-200/90 p-5 md:p-6 space-y-3 shadow-xs"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-[#2457D6]">
              {t.tracker.currentStatusLabel} · {statusInfo.label}
            </p>
            <p className="text-sm md:text-base font-medium text-[#10233F] leading-relaxed">
              {statusInfo.meaning}
            </p>
            <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 px-4 py-3 text-xs md:text-sm font-semibold text-[#10233F]">
              → {statusInfo.nextAction}
            </div>
          </div>

          {/* Dashboard Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setShowDetailsModal(true)}
              className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#10233F] hover:bg-[#19355E] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.tracker.actions.viewDetails}</span>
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
              className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.tracker.actions.downloadAck}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSupportSent(false);
                setShowSupportModal(true);
              }}
              className="min-h-[48px] px-4 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 shrink-0 text-[#2457D6]" aria-hidden="true" />
              <span>{t.tracker.actions.contactSupport}</span>
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              className="min-h-[48px] px-4 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.tracker.actions.startNewDemo}</span>
            </button>
          </div>
        </section>

        {/* Right 5 cols: Animated Vertical Progress Timeline */}
        <aside className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-5 md:p-7 space-y-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#10233F]">
            {t.tracker.timelineTitle}
          </h2>

          <ol className="relative space-y-6 pl-2">
            {/* Vertical Connector Line */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-4 bottom-6 w-0.5 bg-slate-200"
            />

            {/* Stage 1: Submitted */}
            <motion.li
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="relative flex items-start gap-4"
            >
              <div className="relative z-10 w-8 h-8 rounded-full bg-[#159B62] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Check className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="space-y-1 pt-0.5">
                <p className="text-sm font-bold text-[#10233F]">
                  {t.tracker.stages.submitted.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.tracker.stages.submitted.subtitle}
                </p>
                <p className="text-[11px] font-medium text-[#159B62] tabular-nums">
                  {submittedFormatted}
                </p>
              </div>
            </motion.li>

            {/* Stage 2: Verification */}
            <motion.li
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.08 }}
              className="relative flex items-start gap-4"
            >
              <div
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs ${
                  stage2Done
                    ? 'bg-[#159B62] text-white'
                    : stage2Active
                    ? 'bg-[#2457D6] text-white'
                    : 'bg-white border-2 border-slate-300 text-slate-400'
                }`}
              >
                {stage2Done ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <FileSearch className="w-4 h-4" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-1 pt-0.5">
                <p className="text-sm font-bold text-[#10233F]">
                  {t.tracker.stages.verification.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.tracker.stages.verification.subtitle}
                </p>
                <p className="text-[11px] font-semibold text-[#2457D6]">
                  {stage2Done
                    ? t.documents.uploadedLabel
                    : stage2Active
                    ? t.tracker.statuses.under_verification.label
                    : t.documents.pendingLabel}
                </p>
              </div>
            </motion.li>

            {/* Stage 3: Final Decision */}
            <motion.li
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: 0.16 }}
              className="relative flex items-start gap-4"
            >
              <div
                className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs ${
                  currentStatus === 'approved'
                    ? 'bg-[#159B62] text-white'
                    : currentStatus === 'additional_info'
                    ? 'bg-[#FF9933] text-[#10233F]'
                    : currentStatus === 'rejected'
                    ? 'bg-red-700 text-white'
                    : 'bg-white border-2 border-slate-300 text-slate-400'
                }`}
              >
                {currentStatus === 'approved' ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : currentStatus === 'additional_info' ? (
                  <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                ) : currentStatus === 'rejected' ? (
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-1 pt-0.5">
                <p className="text-sm font-bold text-[#10233F]">
                  {t.tracker.stages.decision.title}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t.tracker.stages.decision.subtitle}
                </p>
                <p className="text-[11px] font-bold text-[#10233F]">
                  {stage3Reached ? statusInfo.label : t.documents.pendingLabel}
                </p>
              </div>
            </motion.li>
          </ol>
        </aside>
      </div>

      {/* Interactive Demo Status Simulator */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-5 md:p-6 space-y-3 shadow-xs">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[#10233F]">
            {t.tracker.demoSimulatorTitle}
          </h3>
          <p className="text-xs md:text-sm text-slate-600">
            {t.tracker.demoSimulatorDesc}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_LIST.map((st) => {
            const active = st === currentStatus;
            return (
              <button
                key={st}
                type="button"
                onClick={() => onChangeStatus(st)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs md:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#10233F] border-[#10233F] text-white'
                    : 'bg-[#FAF9F6] border-slate-300 text-[#10233F] hover:border-[#2457D6]'
                }`}
              >
                {t.tracker.statuses[st].label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Details Modal */}
      {showDetailsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="details-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="details-modal-title"
                className="text-lg font-bold text-[#10233F]"
              >
                {t.tracker.detailsModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowDetailsModal(false)}
                aria-label={t.common.close}
                className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#FAF9F6] rounded-2xl border border-slate-200 p-4">
              <div>
                <dt className="text-xs text-slate-500">{t.tracker.refLabel}</dt>
                <dd className="text-sm font-bold font-mono-tabular text-[#2457D6]">
                  {application.referenceNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.name}</dt>
                <dd className="text-sm font-bold text-[#10233F]">{applicant.name}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.location}</dt>
                <dd className="text-sm font-semibold text-slate-800">
                  {applicant.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t.review.fields.village}</dt>
                <dd className="text-sm font-semibold text-slate-800">
                  {applicant.village}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">
                  {t.review.fields.selectedScheme}
                </dt>
                <dd className="text-sm font-bold text-[#10233F]">
                  {selectedScheme.title[language]} ({selectedScheme.code})
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                {t.review.docsSectionTitle}
              </p>
              <ul className="space-y-1.5">
                {uploadedDocNames.map((line) => (
                  <li
                    key={line}
                    className="text-xs md:text-sm text-[#10233F] bg-[#FAF9F6] rounded-xl px-3 py-2 border border-slate-200"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => setShowDetailsModal(false)}
              className="w-full min-h-[48px] rounded-xl bg-[#10233F] text-white font-semibold text-sm cursor-pointer"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {showSupportModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="support-modal-title"
                className="text-lg font-bold text-[#10233F]"
              >
                {t.tracker.supportModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowSupportModal(false)}
                aria-label={t.common.close}
                className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {t.tracker.supportModalDesc}
            </p>

            <div className="bg-[#EAF1FF]/70 rounded-2xl border border-[#2457D6]/20 p-4 space-y-2 text-xs md:text-sm text-[#10233F]">
              <p className="font-bold text-[#2457D6]">{t.tracker.supportHelpline}</p>
              <p>{t.tracker.supportHours}</p>
              <p className="text-slate-700">{t.tracker.supportCscNote}</p>
            </div>

            {supportSent ? (
              <div className="rounded-2xl bg-emerald-50 border border-[#159B62]/30 p-4 flex items-start gap-2.5 text-sm text-emerald-950">
                <CheckCircle2
                  className="w-5 h-5 text-[#159B62] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{t.tracker.supportCallbackSuccess}</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSupportSent(true);
                  setSupportQuery('');
                }}
                className="space-y-3"
              >
                <textarea
                  rows={3}
                  value={supportQuery}
                  onChange={(e) => setSupportQuery(e.target.value)}
                  placeholder={t.tracker.supportCallbackPlaceholder}
                  required
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm text-[#10233F]"
                />
                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm cursor-pointer"
                >
                  {t.tracker.supportCallbackBtn}
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => setShowSupportModal(false)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
