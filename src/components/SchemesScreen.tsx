import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  HeartPulse,
  Home,
  Search,
  Sprout,
  Wheat,
} from 'lucide-react';
import { Language, SchemeCategory, SchemeId } from '../types/app';
import { SCHEMES } from '../data/schemes';
import { TRANSLATIONS } from '../data/translations';
import { CivicImage } from './BrandEmblem';

interface SchemesScreenProps {
  language: Language;
  simpleMode: boolean;
  selectedSchemeId: SchemeId;
  eligibilityDone: boolean;
  onSelectScheme: (id: SchemeId) => void;
  onBack: () => void;
  onStartEligibility: () => void;
}

const CATEGORIES: SchemeCategory[] = ['all', 'agriculture', 'health', 'housing'];

export const SchemesScreen: React.FC<SchemesScreenProps> = ({
  language,
  simpleMode,
  selectedSchemeId,
  eligibilityDone,
  onSelectScheme,
  onBack,
  onStartEligibility,
}) => {
  const t = TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<SchemeCategory>('all');

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCHEMES.filter((scheme) => {
      const catMatch = category === 'all' || scheme.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        scheme.title[language].toLowerCase().includes(q) ||
        scheme.title.en.toLowerCase().includes(q) ||
        scheme.code.toLowerCase().includes(q) ||
        scheme.benefitHighlight[language].toLowerCase().includes(q) ||
        scheme.description[language].toLowerCase().includes(q)
      );
    });
  }, [searchQuery, category, language]);

  const selectedScheme =
    SCHEMES.find((s) => s.id === selectedSchemeId) || SCHEMES[0];

  const getCategoryIcon = (cat: SchemeCategory | 'agriculture' | 'health' | 'housing') => {
    switch (cat) {
      case 'health':
        return HeartPulse;
      case 'housing':
        return Home;
      case 'agriculture':
        return Wheat;
      default:
        return Sprout;
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#10233F]">
            {t.schemes.pageTitle}
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl">
            {t.schemes.pageSubtitle}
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

      {/* Search + Category Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3 shadow-xs">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.schemes.searchPlaceholder}
              aria-label={t.schemes.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-[#FAF9F6] text-sm text-[#10233F] placeholder:text-slate-400"
            />
          </div>

          <div
            role="tablist"
            aria-label="Scheme categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAF1FF]/70 rounded-xl"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10233F] text-white shadow-xs'
                      : 'text-[#10233F]/80 hover:bg-white/80'
                  }`}
                >
                  {t.schemes.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scheme Cards Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
          <p className="text-base font-semibold text-[#10233F]">
            {t.schemes.emptySearchTitle}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategory('all');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2457D6] text-white text-sm font-semibold cursor-pointer"
          >
            {t.schemes.emptySearchReset}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSchemes.map((scheme, idx) => {
            const isSelected = scheme.id === selectedSchemeId;
            const Icon = getCategoryIcon(scheme.category);
            return (
              <motion.button
                key={scheme.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                onClick={() => onSelectScheme(scheme.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 cursor-pointer min-h-[168px] ${
                  isSelected
                    ? 'bg-[#10233F] border-[#10233F] text-white shadow-md'
                    : 'bg-white border-slate-200 text-[#10233F] hover:border-[#2457D6] hover:shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#2457D6] text-white'
                          : 'bg-[#EAF1FF] text-[#2457D6]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-[#FF9933]' : 'text-[#2457D6]'
                      }`}
                    >
                      {scheme.code}
                      {scheme.featured ? ` · ${t.schemes.recommendedTag}` : ''}
                    </span>
                  </div>

                  <h2 className="text-base md:text-lg font-bold leading-snug">
                    {scheme.title[language]}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  <p
                    className={`text-xs md:text-sm font-medium leading-relaxed ${
                      isSelected ? 'text-blue-100' : 'text-slate-600'
                    }`}
                  >
                    {simpleMode
                      ? scheme.simpleSummary[language]
                      : scheme.benefitHighlight[language]}
                  </p>
                  <div
                    className={`text-xs font-bold flex items-center gap-1.5 ${
                      isSelected ? 'text-[#159B62]' : 'text-[#2457D6]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="text-emerald-300">
                          {t.schemes.selectedLabel}
                        </span>
                      </>
                    ) : (
                      <span>{t.schemes.selectButton} →</span>
                    )}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Selected Scheme Deep-Dive & Eligibility Launch Card */}
      <section className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Scheme Visual */}
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[320px]">
            <CivicImage
              src="/src/assets/images/scheme_kisan_fields_1795778341748.jpg"
              alt={selectedScheme.title[language]}
              fallbackTitle={selectedScheme.title[language]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10233F]/95 via-[#10233F]/45 to-transparent p-6 flex flex-col justify-end">
              <p className="text-xs font-semibold text-[#FF9933]">
                {selectedScheme.department[language]}
              </p>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                {selectedScheme.title[language]}
              </h2>
              <p className="text-sm font-semibold text-blue-100 mt-1">
                {selectedScheme.benefitHighlight[language]}
              </p>
            </div>
          </div>

          {/* Scheme Details + Start Eligibility CTA */}
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                {simpleMode
                  ? selectedScheme.simpleSummary[language]
                  : selectedScheme.description[language]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#10233F]">
                    {t.schemes.benefitsTitle}
                  </h3>
                  <ul className="space-y-2">
                    {selectedScheme.benefits[language].map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs md:text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#159B62] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-[#10233F]">
                    {t.schemes.requirementsTitle}
                  </h3>
                  <ul className="space-y-2">
                    {selectedScheme.requirements[language].map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-xs md:text-sm text-slate-700"
                      >
                        <FileCheck
                          className="w-4 h-4 text-[#2457D6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Readiness Strip & CTA */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-slate-500">
                  {t.schemes.eligibilityBannerTitle}
                </p>
                <p className="text-xs md:text-sm font-semibold text-[#10233F]">
                  {eligibilityDone
                    ? t.schemes.eligibilityBannerDone
                    : t.schemes.eligibilityBannerPending}
                </p>
              </div>

              <button
                type="button"
                onClick={onStartEligibility}
                className="min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm md:text-base flex items-center justify-center gap-2 shadow-md shadow-[#2457D6]/20 transition-all cursor-pointer shrink-0"
              >
                <span>{t.schemes.startEligibilityCta}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
