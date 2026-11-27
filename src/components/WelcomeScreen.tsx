import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Globe,
  HeartHandshake,
  SearchCheck,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { Language, ScreenId } from '../types/app';
import { TRANSLATIONS } from '../data/translations';
import { BrandEmblem, CivicImage } from './BrandEmblem';

interface WelcomeScreenProps {
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  onFindScheme: () => void;
  onTrackApplication: () => void;
  onNavigate: (screen: ScreenId) => void;
}

const LANGUAGE_CARDS: { code: Language; native: string; subtitle: string }[] = [
  { code: 'hi', native: 'हिंदी', subtitle: 'Hindi' },
  { code: 'en', native: 'English', subtitle: 'अंग्रेजी' },
  { code: 'mr', native: 'मराठी', subtitle: 'Marathi' },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  language,
  onSelectLanguage,
  onFindScheme,
  onTrackApplication,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const stepIcons = [CheckCircle2, FileCheck2, SearchCheck];

  return (
    <div className="relative space-y-10 md:space-y-14">
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-16 w-72 h-72 rounded-full bg-[#EAF1FF] blur-3xl opacity-80 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-12 w-64 h-64 rounded-full bg-[#FF9933]/12 blur-3xl opacity-80 -z-10"
      />

      {/* Trust / Simulation Indicator Strip */}
      <div className="bg-white/90 border border-[#2457D6]/20 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-start sm:items-center gap-2.5">
          <ShieldAlert className="w-4 h-4 md:w-5 md:h-5 text-[#2457D6] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="text-xs md:text-sm text-[#10233F] font-medium leading-relaxed">
            {t.common.demoNotice}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('case-study')}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#2457D6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.welcome.viewCaseStudy}</span>
        </button>
      </div>

      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Brand Identity, Headline, Language Selector & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 md:p-9 flex flex-col justify-between shadow-sm"
        >
          <div className="space-y-6">
            {/* Brand Header */}
            <div className="flex items-center gap-3.5">
              <BrandEmblem className="w-12 h-12 shrink-0" />
              <div>
                <p className="text-lg md:text-xl font-extrabold tracking-tight text-[#10233F]">
                  JANSAHAYAK
                </p>
                <p className="text-xs font-semibold text-[#2457D6]">
                  {t.common.trustBadgeDemo}
                </p>
              </div>
            </div>

            {/* Large Bilingual Headline + Subtitle */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#10233F] leading-[1.18] tracking-tight">
                {t.welcome.heroTitle}
              </h1>
              <p className="text-base md:text-lg font-medium text-[#2457D6]">
                {t.welcome.bilingualLeadEn}
              </p>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl">
                {t.welcome.heroSubtitle}
              </p>
            </div>

            {/* Prominent Language Switcher */}
            <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#10233F]">
                <Globe className="w-4 h-4 text-[#FF9933]" aria-hidden="true" />
                <span>{t.welcome.selectLanguageLabel}</span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {LANGUAGE_CARDS.map((item) => {
                  const isSelected = language === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onSelectLanguage(item.code)}
                      aria-pressed={isSelected}
                      className={`min-h-[56px] px-3 py-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                        isSelected
                          ? 'bg-[#10233F] border-[#10233F] text-white shadow-sm'
                          : 'bg-white border-slate-200 text-[#10233F] hover:border-[#2457D6] hover:bg-[#EAF1FF]/40'
                      }`}
                    >
                      <span className="text-base font-bold leading-tight">
                        {item.native}
                      </span>
                      <span
                        className={`text-[11px] mt-0.5 ${
                          isSelected ? 'text-[#FF9933]' : 'text-slate-500'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={onFindScheme}
              className="flex-1 min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] active:scale-[0.99] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-md shadow-[#2457D6]/20 transition-all cursor-pointer"
            >
              <span>{t.welcome.findMySchemeCta}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onTrackApplication}
              className="min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#EAF1FF] hover:bg-[#DCE7FF] text-[#10233F] font-bold text-sm md:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <SearchCheck className="w-4 h-4 text-[#2457D6] shrink-0" aria-hidden="true" />
              <span>{t.welcome.trackApplicationCta}</span>
            </button>
          </div>
        </motion.div>

        {/* Right: Hero Illustration + Floating Scheme Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col justify-between bg-[#10233F] rounded-3xl overflow-hidden shadow-md border border-[#10233F]"
        >
          <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
            <CivicImage
              src="/src/assets/images/citizen_mobile_illustration_1795778711143.jpg"
              alt="Indian citizens accessing government welfare schemes via smartphone"
              fallbackTitle="JANSAHAYAK"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#10233F] via-[#10233F]/20 to-transparent"
            />

            {/* Floating Scheme Card 1 */}
            <div className="hidden sm:flex animate-float-slow absolute top-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/60 items-center gap-3 max-w-[230px]">
              <div className="w-9 h-9 rounded-xl bg-[#EAF1FF] text-[#2457D6] flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#10233F] truncate">
                  {t.welcome.floatingCard1Title}
                </p>
                <p className="text-[11px] font-semibold text-[#159B62] truncate">
                  {t.welcome.floatingCard1Sub}
                </p>
              </div>
            </div>

            {/* Floating Scheme Card 2 */}
            <div className="hidden sm:flex animate-float-delayed absolute bottom-20 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/60 items-center gap-3 max-w-[230px]">
              <div className="w-9 h-9 rounded-xl bg-[#FF9933]/15 text-[#10233F] flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5 text-[#D96B16]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#10233F] truncate">
                  {t.welcome.floatingCard2Title}
                </p>
                <p className="text-[11px] font-semibold text-[#2457D6] truncate">
                  {t.welcome.floatingCard2Sub}
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-[#10233F] text-white space-y-2 border-t border-white/10">
            <p className="text-xs md:text-sm font-medium text-blue-100 leading-relaxed">
              {t.welcome.citizenStoryCaption}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('case-study')}
              className="sm:hidden inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9933] hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.welcome.viewCaseStudy}</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* 3-Step Journey Overview */}
      <section className="space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-[#10233F]">
          {t.welcome.howItWorksTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.welcome.steps.map((step, index) => {
            const Icon = stepIcons[index] || CheckCircle2;
            return (
              <div
                key={step.title}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 md:p-6 space-y-3 shadow-xs"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#EAF1FF] text-[#2457D6] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#10233F]">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
