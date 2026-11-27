import { ApplicantProfile, ApplicationRecord, Language, Scheme } from '../types/app';
import { TRANSLATIONS } from '../data/translations';

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function generateDemoReferenceNumber(): string {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `JS-DEMO-${year}-${randomDigits}`;
}

export function downloadDemoAcknowledgement(
  applicant: ApplicantProfile,
  scheme: Scheme,
  application: ApplicationRecord,
  language: Language,
  uploadedDocNames: string[]
): void {
  const t = TRANSLATIONS[language];
  const statusLabel = t.tracker.statuses[application.status].label;
  const formattedDate = new Date(application.submittedAt).toLocaleString(
    language === 'en' ? 'en-IN' : language === 'mr' ? 'mr-IN' : 'hi-IN',
    {
      dateStyle: 'medium',
      timeStyle: 'short',
    }
  );

  const content = [
    '============================================================',
    'JANSAHAYAK — DEMO ACKNOWLEDGEMENT RECEIPT',
    'सरकारी योजनाएं, अब आपकी भाषा में।',
    '============================================================',
    '',
    `NOTICE: ${t.common.demoNotice}`,
    '',
    `${t.tracker.refLabel}: ${application.referenceNumber}`,
    `${t.tracker.submittedDateLabel}: ${formattedDate}`,
    `${t.tracker.currentStatusLabel}: ${statusLabel}`,
    `${t.tracker.estTimeLabel}: ${scheme.estimatedTime[language]}`,
    '',
    '--- APPLICANT DETAILS (SAMPLE) ---',
    `${t.review.fields.name}: ${applicant.name}`,
    `${t.review.fields.location}: ${applicant.location}`,
    `${t.review.fields.village}: ${applicant.village}`,
    `${t.review.fields.phone}: ${applicant.phone}`,
    `${t.review.fields.selectedScheme}: ${scheme.title[language]} (${scheme.code})`,
    '',
    '--- ATTACHED DEMO DOCUMENTS ---',
    ...(uploadedDocNames.length > 0
      ? uploadedDocNames.map((doc, idx) => `${idx + 1}. ${doc}`)
      : ['No documents attached']),
    '',
    '============================================================',
    'DISCLAIMER: This is a simulated acknowledgement generated',
    'locally for hackathon demonstration purposes only. It is not',
    'an official government receipt.',
    '============================================================',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${application.referenceNumber}-acknowledgement.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
