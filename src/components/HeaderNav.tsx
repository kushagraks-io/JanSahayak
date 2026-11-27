import React from 'react';
import {
  CheckSquare,
  Compass,
  FileUp,
  Home,
  SearchCheck,
} from 'lucide-react';
import { Language, ScreenId } from '../types/app';
import { TRANSLATIONS } from '../data/translations';
import { BrandEmblem } from './BrandEmblem';

interface HeaderNavProps {
  language: Language;
  activeScreen: ScreenId;
  onSelectLanguage: (lang: Language) => void;
  onNavigate: (screen: ScreenId) => void;
}

const LANGUAGES: { code: Language; shortLabel: string; ariaLabel: string }[] = [
  { code: 'hi', shortLabel: 'हिंदी', ariaLabel: 'Switch language to Hindi' },
  { code: 'en', shortLabel: 'English', ariaLabel: 'Switch language to English' },
  { code: 'mr', shortLabel: 'मराठी', ariaLabel: 'Switch language to Marathi' },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  language,
  activeScreen,
  onSelectLanguage,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];

  // Top Bar Contract: 5 concise single-line links
  const desktopLinks: { id: ScreenId; label: string }[] = [
    { id: 'schemes', label: t.nav.schemes },
    { id: 'eligibility', label: t.nav.eligibility },
    { id: 'documents', label: t.nav.documents },
    { id: 'review', label: t.nav.review },
    { id: 'tracker', label: t.nav.tracker },
  ];

  // Mobile Bottom Tab Bar: 5 thumb-zone destinations
  const mobileTabs: { id: ScreenId; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'welcome', label: t.nav.welcome, icon: Home },
    { id: 'schemes', label: t.nav.schemes, icon: Compass },
    { id: 'eligibility', label: t.nav.eligibility, icon: CheckSquare },
    { id: 'documents', label: t.nav.documents, icon: FileUp },
    { id: 'tracker', label: t.nav.tracker, icon: SearchCheck },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-13 md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg py-1 pr-2 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <BrandEmblem className="w-7 h-7 md:w-8 md:h-8 shrink-0" />
            <span className="text-base md:text-lg font-extrabold tracking-tight text-[#10233F] whitespace-nowrap shrink-0">
              JANSAHAYAK
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {desktopLinks.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#10233F] font-bold'
                      : 'text-slate-600 hover:text-[#2457D6]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#2457D6] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher */}
          <div
            role="group"
            aria-label={t.welcome.selectLanguageLabel}
            className="flex items-center gap-0.5 p-1 bg-[#EAF1FF]/70 rounded-xl border border-[#2457D6]/15 shrink-0"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onSelectLanguage(lang.code)}
                  aria-label={lang.ariaLabel}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[32px] ${
                    active
                      ? 'bg-[#10233F] text-white shadow-xs'
                      : 'text-[#10233F]/80 hover:text-[#10233F] hover:bg-white/80'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200"
      >
        <div className="grid grid-cols-5 h-full max-w-md mx-auto">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#2457D6] font-bold'
                    : 'text-slate-500 hover:text-[#10233F]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-[#2457D6]' : 'text-slate-500'
                  }`}
                />
                <span className="text-[10px] leading-tight mt-0.5 truncate max-w-full">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
