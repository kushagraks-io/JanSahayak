import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Language, ScreenId } from '../types/app';
import { TRANSLATIONS } from '../data/translations';

interface StepProgressBarProps {
  language: Language;
  simpleMode: boolean;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onToggleSimpleMode: () => void;
  eligibilityDone: boolean;
  docsCount: number;
  applicationSubmitted: boolean;
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  language,
  simpleMode,
  activeScreen,
  onNavigate,
  onToggleSimpleMode,
  eligibilityDone,
  docsCount,
  applicationSubmitted,
}) => {
  if (activeScreen === 'case-study') return null;

  const t = TRANSLATIONS[language];

  const steps: { id: ScreenId; label: string; completed: boolean }[] = [
    { id: 'welcome', label: t.nav.welcome, completed: activeScreen !== 'welcome' },
    { id: 'schemes', label: t.nav.schemes, completed: activeScreen !== 'welcome' && activeScreen !== 'schemes' },
    { id: 'eligibility', label: t.nav.eligibility, completed: eligibilityDone },
    { id: 'documents', label: t.nav.documents, completed: docsCount === 4 },
    { id: 'review', label: t.nav.review, completed: applicationSubmitted },
    { id: 'tracker', label: t.nav.tracker, completed: applicationSubmitted },
  ];

  const currentIdx = Math.max(
    0,
    steps.findIndex((s) => s.id === activeScreen)
  );

  // Calculate overall application journey completion %
  let journeyPercent = 10;
  if (activeScreen !== 'welcome') journeyPercent = 25;
  if (eligibilityDone) journeyPercent = 45;
  if (docsCount > 0) journeyPercent = 45 + Math.round((docsCount / 4) * 30);
  if (activeScreen === 'review') journeyPercent = Math.max(journeyPercent, 85);
  if (applicationSubmitted) journeyPercent = 100;

  return (
    <div className="bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 space-y-2.5">
        {/* Top Row: Journey Progress % + Simple Language Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="text-xs font-bold text-[#10233F] tabular-nums whitespace-nowrap">
              {t.common.journeyProgress.replace('{percent}', String(journeyPercent))}
            </span>
            <div className="hidden sm:block flex-1 max-w-xs h-2 bg-[#EAF1FF] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2457D6] rounded-full transition-all duration-300"
                style={{ width: `${journeyPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleSimpleMode}
            aria-pressed={simpleMode}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              simpleMode
                ? 'bg-[#10233F] border-[#10233F] text-white'
                : 'bg-[#FAF9F6] border-slate-300 text-[#10233F] hover:border-[#2457D6]'
            }`}
          >
            <Sparkles
              className={`w-3.5 h-3.5 shrink-0 ${
                simpleMode ? 'text-[#FF9933]' : 'text-[#2457D6]'
              }`}
              aria-hidden="true"
            />
            <span>{t.common.simpleModeLabel}</span>
            <span className="opacity-75">· {simpleMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Mobile Step Bar */}
        <div className="flex md:hidden items-center justify-between gap-3">
          <span className="text-xs font-semibold text-[#2457D6] tabular-nums">
            {t.common.stepOf
              .replace('{current}', String(currentIdx + 1))
              .replace('{total}', '6')}
          </span>
          <div className="flex-1 h-1.5 bg-[#EAF1FF] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF9933] rounded-full transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / 6) * 100}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-[#10233F] truncate max-w-[120px]">
            {steps[currentIdx].label}
          </span>
        </div>

        {/* Desktop 6-Step Journey Rail */}
        <ol className="hidden md:grid grid-cols-6 gap-2" aria-label="Application journey steps">
          {steps.map((step, index) => {
            const isCurrent = step.id === activeScreen;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-[#10233F] border-[#10233F] text-white shadow-xs'
                      : step.completed
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                      : 'bg-[#FAF9F6] border-slate-200 text-slate-700 hover:border-[#2457D6]/40 hover:bg-[#EAF1FF]/40'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums ${
                      isCurrent
                        ? 'bg-[#FF9933] text-[#10233F]'
                        : step.completed
                        ? 'bg-[#159B62] text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {step.completed && !isCurrent ? (
                      <Check className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="text-xs font-semibold truncate">{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
