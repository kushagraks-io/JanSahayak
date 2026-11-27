export type Language = 'hi' | 'en' | 'mr';

export type ScreenId =
  | 'welcome'
  | 'schemes'
  | 'eligibility'
  | 'documents'
  | 'review'
  | 'tracker'
  | 'case-study';

export type SchemeId = 'pm-kisan' | 'pmfby' | 'ayushman' | 'pmay-g';

export type SchemeCategory = 'all' | 'agriculture' | 'health' | 'housing';

export type DocumentId = 'aadhaar' | 'passbook' | 'landRecord' | 'photo';

export type ApplicationStatus =
  | 'submitted'
  | 'under_verification'
  | 'approved'
  | 'additional_info'
  | 'rejected';

export interface LocalizedText {
  hi: string;
  en: string;
  mr: string;
}

export interface Scheme {
  id: SchemeId;
  category: Exclude<SchemeCategory, 'all'>;
  featured?: boolean;
  code: string;
  title: LocalizedText;
  department: LocalizedText;
  benefitHighlight: LocalizedText;
  description: LocalizedText;
  simpleSummary: LocalizedText;
  benefits: {
    hi: string[];
    en: string[];
    mr: string[];
  };
  requirements: {
    hi: string[];
    en: string[];
    mr: string[];
  };
  estimatedTime: LocalizedText;
}

export interface EligibilityAnswers {
  indianCitizen: boolean | null;
  farmerHousehold: boolean | null;
  cultivableLand: boolean | null;
  disqualifyingBenefit: boolean | null;
}

export interface UploadedDocument {
  id: DocumentId;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
  isSampleDemo?: boolean;
  previewDataUrl?: string;
}

export interface ApplicantProfile {
  name: string;
  location: string;
  village: string;
  phone: string;
  preferredLanguage: Language;
}

export interface ApplicationRecord {
  submitted: boolean;
  referenceNumber: string;
  submittedAt: string;
  status: ApplicationStatus;
}

export interface AppState {
  language: Language;
  simpleMode: boolean;
  activeScreen: ScreenId;
  selectedSchemeId: SchemeId;
  eligibilityAnswers: EligibilityAnswers;
  eligibilityChecked: boolean;
  documents: Partial<Record<DocumentId, UploadedDocument>>;
  applicant: ApplicantProfile;
  consentAccepted: boolean;
  application: ApplicationRecord;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}
