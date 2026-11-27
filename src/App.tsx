import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ApplicantProfile,
  AppState,
  ApplicationStatus,
  DocumentId,
  EligibilityAnswers,
  Language,
  SchemeId,
  ScreenId,
  ToastMessage,
  UploadedDocument,
} from './types/app';
import { TRANSLATIONS } from './data/translations';
import { generateDemoReferenceNumber } from './utils/acknowledgement';
import { HeaderNav } from './components/HeaderNav';
import { StepProgressBar } from './components/StepProgressBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SchemesScreen } from './components/SchemesScreen';
import { EligibilityScreen } from './components/EligibilityScreen';
import { DocumentsScreen } from './components/DocumentsScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { TrackerScreen } from './components/TrackerScreen';
import { CaseStudyScreen } from './components/CaseStudyScreen';
import { HelpAssistant } from './components/HelpAssistant';
import { ToastBanner } from './components/ToastBanner';

const STORAGE_KEY = 'jansahayak_demo_state_v2';

const createInitialState = (): AppState => ({
  language: 'hi',
  simpleMode: false,
  activeScreen: 'welcome',
  selectedSchemeId: 'pm-kisan',
  eligibilityAnswers: {
    indianCitizen: null,
    farmerHousehold: null,
    cultivableLand: null,
    disqualifyingBenefit: null,
  },
  eligibilityChecked: false,
  documents: {},
  applicant: {
    name: 'Rahul Patil',
    location: 'Pune, Maharashtra',
    village: 'Baramati, Pune',
    phone: '98XXX-XX410',
    preferredLanguage: 'hi',
  },
  consentAccepted: false,
  application: {
    submitted: false,
    referenceNumber: '',
    submittedAt: '',
    status: 'submitted',
  },
});

function loadPersistedState(): AppState {
  const fallback = createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...fallback,
      ...parsed,
      eligibilityAnswers: {
        ...fallback.eligibilityAnswers,
        ...(parsed.eligibilityAnswers || {}),
      },
      applicant: {
        ...fallback.applicant,
        ...(parsed.applicant || {}),
      },
      application: {
        ...fallback.application,
        ...(parsed.application || {}),
      },
      documents: parsed.documents || {},
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadPersistedState());
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('welcome');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2600);
  };

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [state]);

  const navigateTo = (screen: ScreenId) => {
    if (state.activeScreen !== 'case-study' && screen === 'case-study') {
      setPreviousScreen(state.activeScreen);
    }
    setState((prev) => ({ ...prev, activeScreen: screen }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLanguage = (language: Language) => {
    setState((prev) => ({
      ...prev,
      language,
      applicant: {
        ...prev.applicant,
        preferredLanguage: language,
      },
    }));
    showToast(TRANSLATIONS[language].common.languageSwitchedToast, 'info');
  };

  const handleToggleSimpleMode = () => {
    setState((prev) => ({ ...prev, simpleMode: !prev.simpleMode }));
  };

  const handleSelectScheme = (schemeId: SchemeId) => {
    setState((prev) => ({ ...prev, selectedSchemeId: schemeId }));
  };

  const handleUpdateAnswer = (
    key: keyof EligibilityAnswers,
    value: boolean
  ) => {
    setState((prev) => ({
      ...prev,
      eligibilityAnswers: {
        ...prev.eligibilityAnswers,
        [key]: value,
      },
    }));
  };

  const handleCheckEligibility = () => {
    setState((prev) => ({ ...prev, eligibilityChecked: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetEligibility = () => {
    setState((prev) => ({
      ...prev,
      eligibilityChecked: false,
      eligibilityAnswers: {
        indianCitizen: null,
        farmerHousehold: null,
        cultivableLand: null,
        disqualifyingBenefit: null,
      },
    }));
  };

  const handleUploadDocument = (doc: UploadedDocument) => {
    setState((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [doc.id]: doc,
      },
    }));
    showToast(TRANSLATIONS[state.language].documents.uploadSuccessToast, 'success');
  };

  const handleRemoveDocument = (id: DocumentId) => {
    setState((prev) => {
      const nextDocs = { ...prev.documents };
      delete nextDocs[id];
      return {
        ...prev,
        documents: nextDocs,
      };
    });
  };

  const handleLoadAllSamples = () => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      documents: {
        aadhaar: {
          id: 'aadhaar',
          fileName: 'sample-aadhaar-demo-only.pdf',
          fileSize: 248320,
          fileType: 'application/pdf',
          uploadedAt: now,
          isSampleDemo: true,
        },
        passbook: {
          id: 'passbook',
          fileName: 'sample-bank-passbook-front.jpg',
          fileSize: 412672,
          fileType: 'image/jpeg',
          uploadedAt: now,
          isSampleDemo: true,
        },
        landRecord: {
          id: 'landRecord',
          fileName: 'sample-7-12-land-extract.pdf',
          fileSize: 583680,
          fileType: 'application/pdf',
          uploadedAt: now,
          isSampleDemo: true,
        },
        photo: {
          id: 'photo',
          fileName: 'sample-passport-photo.png',
          fileSize: 164864,
          fileType: 'image/png',
          uploadedAt: now,
          isSampleDemo: true,
        },
      },
    }));
    showToast(TRANSLATIONS[state.language].documents.uploadSuccessToast, 'success');
  };

  const handleUpdateApplicant = (updated: ApplicantProfile) => {
    setState((prev) => ({
      ...prev,
      applicant: updated,
      language: updated.preferredLanguage,
    }));
  };

  const handleToggleConsent = (checked: boolean) => {
    setState((prev) => ({ ...prev, consentAccepted: checked }));
  };

  const handleSubmitApplication = () => {
    setState((prev) => ({
      ...prev,
      application: {
        submitted: true,
        referenceNumber:
          prev.application.referenceNumber || generateDemoReferenceNumber(),
        submittedAt: new Date().toISOString(),
        status: 'submitted',
      },
    }));
    showToast(TRANSLATIONS[state.language].review.submittedToast, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeStatus = (status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      application: {
        ...prev.application,
        status,
      },
    }));
  };

  const handleLoadSampleSubmitted = () => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      selectedSchemeId: 'pm-kisan',
      eligibilityChecked: true,
      eligibilityAnswers: {
        indianCitizen: true,
        farmerHousehold: true,
        cultivableLand: true,
        disqualifyingBenefit: false,
      },
      documents: {
        aadhaar: {
          id: 'aadhaar',
          fileName: 'sample-aadhaar-demo-only.pdf',
          fileSize: 248320,
          fileType: 'application/pdf',
          uploadedAt: now,
          isSampleDemo: true,
        },
        passbook: {
          id: 'passbook',
          fileName: 'sample-bank-passbook-front.jpg',
          fileSize: 412672,
          fileType: 'image/jpeg',
          uploadedAt: now,
          isSampleDemo: true,
        },
        landRecord: {
          id: 'landRecord',
          fileName: 'sample-7-12-land-extract.pdf',
          fileSize: 583680,
          fileType: 'application/pdf',
          uploadedAt: now,
          isSampleDemo: true,
        },
        photo: {
          id: 'photo',
          fileName: 'sample-passport-photo.png',
          fileSize: 164864,
          fileType: 'image/png',
          uploadedAt: now,
          isSampleDemo: true,
        },
      },
      consentAccepted: true,
      application: {
        submitted: true,
        referenceNumber: generateDemoReferenceNumber(),
        submittedAt: now,
        status: 'under_verification',
      },
    }));
  };

  const handleResetDemo = () => {
    const fresh = createInitialState();
    fresh.language = state.language;
    fresh.simpleMode = state.simpleMode;
    fresh.applicant.preferredLanguage = state.language;
    fresh.activeScreen = 'welcome';
    setState(fresh);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const docsCount = Object.keys(state.documents).length;
  const t = TRANSLATIONS[state.language];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#10233F]">
      <HeaderNav
        language={state.language}
        activeScreen={state.activeScreen}
        onSelectLanguage={handleSelectLanguage}
        onNavigate={navigateTo}
      />

      <StepProgressBar
        language={state.language}
        simpleMode={state.simpleMode}
        activeScreen={state.activeScreen}
        onNavigate={navigateTo}
        onToggleSimpleMode={handleToggleSimpleMode}
        eligibilityDone={state.eligibilityChecked}
        docsCount={docsCount}
        applicationSubmitted={state.application.submitted}
      />

      <ToastBanner toast={toast} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-6 md:py-10 pb-24 md:pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.activeScreen}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {state.activeScreen === 'welcome' && (
              <WelcomeScreen
                language={state.language}
                onSelectLanguage={handleSelectLanguage}
                onFindScheme={() => navigateTo('schemes')}
                onTrackApplication={() => navigateTo('tracker')}
                onNavigate={navigateTo}
              />
            )}

            {state.activeScreen === 'schemes' && (
              <SchemesScreen
                language={state.language}
                simpleMode={state.simpleMode}
                selectedSchemeId={state.selectedSchemeId}
                eligibilityDone={state.eligibilityChecked}
                onSelectScheme={handleSelectScheme}
                onBack={() => navigateTo('welcome')}
                onStartEligibility={() => navigateTo('eligibility')}
              />
            )}

            {state.activeScreen === 'eligibility' && (
              <EligibilityScreen
                language={state.language}
                simpleMode={state.simpleMode}
                selectedSchemeId={state.selectedSchemeId}
                answers={state.eligibilityAnswers}
                eligibilityChecked={state.eligibilityChecked}
                onSelectScheme={handleSelectScheme}
                onUpdateAnswer={handleUpdateAnswer}
                onCheckEligibility={handleCheckEligibility}
                onResetEligibility={handleResetEligibility}
                onBack={() => navigateTo('schemes')}
                onNext={() => navigateTo('documents')}
              />
            )}

            {state.activeScreen === 'documents' && (
              <DocumentsScreen
                language={state.language}
                simpleMode={state.simpleMode}
                documents={state.documents}
                onUploadDocument={handleUploadDocument}
                onRemoveDocument={handleRemoveDocument}
                onLoadAllSamples={handleLoadAllSamples}
                onBack={() => navigateTo('eligibility')}
                onNext={() => navigateTo('review')}
              />
            )}

            {state.activeScreen === 'review' && (
              <ReviewScreen
                language={state.language}
                applicant={state.applicant}
                selectedSchemeId={state.selectedSchemeId}
                documents={state.documents}
                consentAccepted={state.consentAccepted}
                application={state.application}
                onUpdateApplicant={handleUpdateApplicant}
                onSelectScheme={handleSelectScheme}
                onToggleConsent={handleToggleConsent}
                onSubmitApplication={handleSubmitApplication}
                onEditDocuments={() => navigateTo('documents')}
                onBack={() => navigateTo('documents')}
                onTrackStatus={() => navigateTo('tracker')}
                onReturnHome={() => navigateTo('welcome')}
              />
            )}

            {state.activeScreen === 'tracker' && (
              <TrackerScreen
                language={state.language}
                applicant={state.applicant}
                selectedSchemeId={state.selectedSchemeId}
                documents={state.documents}
                application={state.application}
                onChangeStatus={handleChangeStatus}
                onCopyReference={() =>
                  showToast(t.tracker.copiedToast, 'success')
                }
                onStartDemoApplication={() => navigateTo('schemes')}
                onLoadSampleSubmitted={handleLoadSampleSubmitted}
                onReturnHome={() => navigateTo('welcome')}
                onResetDemo={handleResetDemo}
              />
            )}

            {state.activeScreen === 'case-study' && (
              <CaseStudyScreen
                language={state.language}
                onBackToApp={() => navigateTo(previousScreen)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <HelpAssistant
        language={state.language}
        activeScreen={state.activeScreen}
      />

      <footer className="border-t border-slate-200 bg-white pb-16 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-extrabold text-[#10233F]">JANSAHAYAK</span>
            <span aria-hidden="true">·</span>
            <span>{t.welcome.tagline}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('case-study')}
              className="font-bold text-[#2457D6] hover:underline cursor-pointer"
            >
              {t.nav.caseStudy}
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleResetDemo}
              className="text-slate-600 hover:text-[#10233F] hover:underline cursor-pointer"
            >
              {t.tracker.actions.startNewDemo}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
