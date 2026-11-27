import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { ToastMessage } from '../types/app';

interface ToastBannerProps {
  toast: ToastMessage | null;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast }) => {
  return (
    <div
      aria-live="polite"
      className="fixed top-16 md:top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-md flex justify-center"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto rounded-2xl bg-[#10233F] text-white px-4 py-3 shadow-xl border border-white/10 flex items-center gap-2.5 text-xs md:text-sm font-medium"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#159B62] shrink-0" aria-hidden="true" />
            ) : toast.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-[#FF9933] shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-[#EAF1FF] shrink-0" aria-hidden="true" />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
