import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Language } from '../types/app';
import { TRANSLATIONS } from '../data/translations';
import { CivicImage } from './BrandEmblem';

interface CaseStudyScreenProps {
  language: Language;
  onBackToApp: () => void;
}

export const CaseStudyScreen: React.FC<CaseStudyScreenProps> = ({
  language,
  onBackToApp,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <article className="max-w-4xl mx-auto space-y-8 md:space-y-10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs md:text-sm font-bold text-[#2457D6]">
          {t.caseStudy.kicker}
        </p>
        <button
          type="button"
          onClick={onBackToApp}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#10233F] hover:bg-[#19355E] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.caseStudy.backToApp}</span>
        </button>
      </div>

      <header className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="p-6 md:p-10 space-y-4">
          <h1 className="text-2xl md:text-4xl font-extrabold text-[#10233F] leading-tight">
            {t.caseStudy.title}
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {t.caseStudy.subtitle}
          </p>
        </div>
        <div className="h-56 md:h-72 border-t border-slate-200">
          <CivicImage
            src="/src/assets/images/scheme_kisan_fields_1795778341748.jpg"
            alt="Agricultural fields representing rural citizen access"
            fallbackTitle="JANSAHAYAK Case Study"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {t.caseStudy.sections.map((sec) => (
          <section
            key={sec.number}
            className="bg-white rounded-3xl border border-slate-200/90 p-6 space-y-4 shadow-xs"
          >
            <div className="space-y-1.5">
              <span className="text-xs font-bold font-mono-tabular text-[#2457D6]">
                {sec.number}
              </span>
              <h2 className="text-lg md:text-xl font-bold text-[#10233F]">
                {sec.heading}
              </h2>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                {sec.summary}
              </p>
            </div>

            <div className="h-px bg-slate-100" aria-hidden="true" />

            <ul className="space-y-2.5">
              {sec.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#159B62] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="bg-[#10233F] text-white rounded-3xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-base md:text-lg font-extrabold">JANSAHAYAK</p>
          <p className="text-xs md:text-sm text-blue-200">
            {t.welcome.tagline}
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToApp}
          className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#2457D6] hover:bg-[#1D46B0] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.caseStudy.backToApp}</span>
        </button>
      </div>
    </article>
  );
};
