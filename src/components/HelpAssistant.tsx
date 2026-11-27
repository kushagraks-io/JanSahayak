import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle, ShieldCheck, X } from 'lucide-react';
import { Language, ScreenId } from '../types/app';
import { TRANSLATIONS } from '../data/translations';
import { CivicImage } from './BrandEmblem';

interface HelpAssistantProps {
  language: Language;
  activeScreen: ScreenId;
}

export const HelpAssistant: React.FC<HelpAssistantProps> = ({
  language,
  activeScreen,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const t = TRANSLATIONS[language];

  const tip =
    t.assistant.screenTips[activeScreen] || t.assistant.screenTips.welcome;

  return (
    <>
      {/* Floating Assistant Trigger */}
      <div className="fixed bottom-18 right-4 md:bottom-6 md:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={t.assistant.buttonLabel}
          className="h-12 pl-2 pr-4 rounded-full bg-[#10233F] hover:bg-[#19355E] text-white shadow-lg shadow-[#10233F]/20 border border-white/15 flex items-center gap-2.5 transition-transform active:scale-95 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#FF9933] shrink-0 bg-[#EAF1FF]">
            <CivicImage
              src="/src/assets/images/sahayak_guide_avatar_1795778711395.jpg"
              alt={t.assistant.buttonLabel}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs md:text-sm font-semibold whitespace-nowrap">
            {t.assistant.buttonLabel}
          </span>
        </button>
      </div>

      {/* Contextual Help Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.assistant.panelTitle}
            className="fixed bottom-32 right-4 left-4 sm:left-auto sm:w-[370px] md:bottom-22 md:right-6 z-50 bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#10233F] text-white p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#FF9933] shrink-0 bg-[#EAF1FF]">
                  <CivicImage
                    src="/src/assets/images/sahayak_guide_avatar_1795778711395.jpg"
                    alt={t.assistant.panelTitle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{t.assistant.panelTitle}</p>
                  <p className="text-[11px] text-blue-200 truncate">
                    {t.assistant.panelSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.common.close}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Screen-aware guidance */}
              <div className="rounded-2xl bg-[#EAF1FF] border border-[#2457D6]/20 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#2457D6]">
                  <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.nav[activeScreen === 'case-study' ? 'caseStudy' : activeScreen]}</span>
                </div>
                <p className="text-xs md:text-sm text-[#10233F] leading-relaxed">
                  {tip}
                </p>
              </div>

              {/* FAQs */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  {t.assistant.faqTitle}
                </p>
                {t.assistant.faqs.map((faq, idx) => {
                  const expanded = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-slate-200 bg-[#FAF9F6] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                        className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs md:text-sm font-semibold text-[#10233F] cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {expanded ? (
                          <ChevronUp className="w-4 h-4 shrink-0 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />
                        )}
                      </button>
                      {expanded && (
                        <div className="px-3.5 pb-3 text-xs text-slate-600 leading-relaxed border-t border-slate-200/70 pt-2 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#159B62] shrink-0" aria-hidden="true" />
                <span>{t.common.trustBadgeDemo}</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
