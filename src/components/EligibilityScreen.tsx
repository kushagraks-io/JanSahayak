import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { EligibilityAnswers, Language, SchemeId } from '../types/app';
import { SCHEMES } from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import { CivicImage } from './BrandEmblem';

interface EligibilityScreenProps {
  language: Language;
  simpleMode: boolean;
  selectedSchemeId: SchemeId;
  answers: EligibilityAnswers;
  eligibilityChecked: boolean;
  onSelectScheme: (id: SchemeId) => void;
  onUpdateAnswer: (key: keyof EligibilityAnswers, value: boolean) => void;
  onCheckEligibility: () => void;
  onResetEligibility: () => void;
  onBack: () => void;
  onNext: () => void;
}

export const EligibilityScreen: React.FC<EligibilityScreenProps> = ({
  language,
  simpleMode,
  selectedSchemeId,
  answers,
  eligibilityChecked,
  onSelectScheme,
  onUpdateAnswer,
  onCheckEligibility,
  onResetEligibility,
  onBack,
  onNext,
}) => {
  const t = TRANSLATIONS[language];
  const [questionIdx, setQuestionIdx] = useState(0);
  const [stepError, setStepError] = useState(false);

  const questions = t.eligibility.questions;
  const activeQ = questions[questionIdx];
  const currentAnswer = answers[activeQ.key];

  const allAnswered = questions.every((q) => answers[q.key] !== null);
  const isEligible =
    allAnswered &&
    questions.every((q) => answers[q.key] === q.expectedAnswer);

  const handleSelectOption = (val: boolean) => {
    setStepError(false);
    onUpdateAnswer(activeQ.key, val);
  };

  const handleNextStep = () => {
    if (currentAnswer === null) {
      setStepError(true);
      return;
    }
    setStepError(false);
    if (questionIdx < questions.length - 1) {
      setQuestionIdx((prev) => prev + 1);
    } else {
      onCheckEligibility();
    }
  };

  const handlePrevStep = () => {
    setStepError(false);
    if (questionIdx > 0) {
      setQuestionIdx((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const handleRetake = () => {
    setStepError(false);
    setQuestionIdx(0);
    onResetEligibility();
  };

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];

  // Smart Scheme Matching Recommendations
  const matchedSchemes = isEligible
    ? SCHEMES.filter((s) => s.id === 'pm-kisan' || s.id === 'pmfby')
    : SCHEMES.filter((s) => s.id === 'ayushman' || s.id === 'pmay-g');

  return (
    <div className="max-w-4xl mx-auto space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-[#2457D6]">
            {selectedScheme.title[language]} ({selectedScheme.code})
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
            {t.eligibility.pageTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl">
            {t.eligibility.pageSubtitle}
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

      {/* Results View when Check Completed */}
      {eligibilityChecked && allAnswered ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="space-y-6"
        >
          <div
            role="status"
            aria-live="polite"
            className={`rounded-3xl border p-6 md:p-8 space-y-6 shadow-sm ${
              isEligible
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                  isEligible
                    ? 'bg-[#159B62] text-white'
                    : 'bg-[#FF9933] text-[#10233F]'
                }`}
              >
                {isEligible ? (
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-8 h-8" aria-hidden="true" />
                )}
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xl md:text-2xl font-extrabold">
                  {isEligible
                    ? t.eligibility.resultEligibleTitle
                    : t.eligibility.resultNotEligibleTitle}
                </h2>
                <p className="text-sm md:text-base leading-relaxed opacity-90">
                  {isEligible
                    ? t.eligibility.resultEligibleDesc
                    : t.eligibility.resultNotEligibleDesc}
                </p>
              </div>
            </div>

            {/* Answer Breakdown */}
            <div className="bg-white rounded-2xl border border-black/10 p-5 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {t.eligibility.reasonsTitle}
              </p>
              <ul className="divide-y divide-slate-100">
                {questions.map((q, i) => {
                  const userVal = answers[q.key];
                  const matches = userVal === q.expectedAnswer;
                  return (
                    <li
                      key={q.key}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs md:text-sm"
                    >
                      <span className="text-[#10233F] font-medium">
                        {i + 1}. {simpleMode ? q.simpleQuestion : q.question}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-bold shrink-0 ${
                          matches ? 'text-[#159B62]' : 'text-red-700'
                        }`}
                      >
                        {matches ? (
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{userVal ? t.common.yes : t.common.no}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Feature A: Smart Scheme Matching */}
            <div className="bg-white rounded-2xl border border-[#2457D6]/20 p-5 space-y-4">
              <div className="flex items-center gap-2 text-[#2457D6]">
                <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#10233F]">
                  {t.eligibility.smartMatchTitle}
                </h3>
              </div>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                {isEligible
                  ? t.eligibility.smartMatchEligibleNote
                  : t.eligibility.smartMatchAltNote}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedSchemes.map((ms) => {
                  const active = ms.id === selectedSchemeId;
                  return (
                    <div
                      key={ms.id}
                      className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        active
                          ? 'bg-[#EAF1FF]/70 border-[#2457D6]'
                          : 'bg-[#FAF9F6] border-slate-200'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#2457D6]">{ms.code}</p>
                        <p className="text-sm font-bold text-[#10233F] mt-0.5">
                          {ms.title[language]}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          {ms.benefitHighlight[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectScheme(ms.id)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#10233F] text-white'
                            : 'bg-white border border-slate-300 text-[#10233F] hover:border-[#2457D6]'
                        }`}
                      >
                        {active
                          ? t.schemes.selectedLabel
                          : t.eligibility.switchToMatchedScheme}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#10233F]" aria-hidden="true" />
              <p>{t.eligibility.disclaimer}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={onNext}
                className="flex-1 min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-base flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 cursor-pointer"
              >
                <span>{t.eligibility.proceedToDocs}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleRetake}
                className="min-h-[52px] px-5 py-3.5 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.eligibility.resetCheck}</span>
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        /* One-Question-At-A-Time Guided Stepper */
        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 md:p-8 space-y-6 shadow-sm">
          {/* Progress Header */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[#2457D6] tabular-nums">
                {t.eligibility.stepCounter.replace(
                  '{current}',
                  String(questionIdx + 1)
                )}
              </span>
              <div className="flex items-center gap-1.5">
                {questions.map((q, idx) => (
                  <button
                    key={q.key}
                    type="button"
                    aria-label={`Question ${idx + 1}`}
                    onClick={() => {
                      setStepError(false);
                      setQuestionIdx(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === questionIdx
                        ? 'w-8 bg-[#2457D6]'
                        : answers[q.key] !== null
                        ? 'w-3 bg-[#159B62]'
                        : 'w-3 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="h-2 bg-[#EAF1FF] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2457D6] rounded-full transition-all duration-300"
                style={{ width: `${((questionIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Animated Single Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeQ.key}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Visual Guide Bubble */}
              <div className="rounded-2xl bg-[#EAF1FF]/70 border border-[#2457D6]/15 p-4 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-xs shrink-0 bg-[#EAF1FF]">
                  <CivicImage
                    src="/src/assets/images/sahayak_guide_avatar_1795778711395.jpg"
                    alt={t.eligibility.guideLabel}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-[#2457D6]">
                    {t.eligibility.guideLabel}
                  </p>
                  <p className="text-xs md:text-sm text-[#10233F] leading-relaxed">
                    {activeQ.guideTip}
                  </p>
                </div>
              </div>

              {/* Question Prompt */}
              <div className="space-y-2 py-2">
                <h2 className="text-xl md:text-2xl font-extrabold text-[#10233F] leading-snug">
                  {simpleMode ? activeQ.simpleQuestion : activeQ.question}
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {simpleMode ? activeQ.simpleHint : activeQ.hint}
                </p>
              </div>

              {/* Large Yes / No Selection Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => handleSelectOption(true)}
                  aria-pressed={currentAnswer === true}
                  className={`min-h-[76px] p-5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    currentAnswer === true
                      ? 'bg-[#10233F] border-[#10233F] text-white shadow-md'
                      : 'bg-[#FAF9F6] border-slate-200 text-[#10233F] hover:border-[#2457D6] hover:bg-[#EAF1FF]/40'
                  }`}
                >
                  <span className="text-lg font-extrabold">{t.common.yes}</span>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      currentAnswer === true
                        ? 'bg-[#159B62] text-white'
                        : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectOption(false)}
                  aria-pressed={currentAnswer === false}
                  className={`min-h-[76px] p-5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    currentAnswer === false
                      ? 'bg-[#10233F] border-[#10233F] text-white shadow-md'
                      : 'bg-[#FAF9F6] border-slate-200 text-[#10233F] hover:border-[#2457D6] hover:bg-[#EAF1FF]/40'
                  }`}
                >
                  <span className="text-lg font-extrabold">{t.common.no}</span>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      currentAnswer === false
                        ? 'bg-[#FF9933] text-[#10233F]'
                        : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    <XCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {stepError && (
            <div
              role="alert"
              className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-sm text-red-900"
            >
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0" aria-hidden="true" />
              <span>{t.eligibility.incompleteError}</span>
            </div>
          )}

          {/* Question Navigation Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrevStep}
              className="min-h-[48px] px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#10233F] font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.eligibility.prevQuestionBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm md:text-base flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>
                {questionIdx < questions.length - 1
                  ? t.eligibility.nextQuestionBtn
                  : t.eligibility.finishCheckBtn}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-xs text-slate-500 flex items-start gap-2 pt-1">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
            <span>{t.eligibility.disclaimer}</span>
          </p>
        </div>
      )}
    </div>
  );
};
