import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useModals } from '../context/ModalContext';
import { COMPANY } from '../data/company';
import { CallbackForm } from './CallbackForm';
import { EASE_PREMIUM } from './MotionPrimitives';

export function ModalsHost() {
  const { modalState, closeCallbackModal } = useModals();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalState.open) {
        closeCallbackModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalState.open, closeCallbackModal]);

  return (
    <AnimatePresence>
      {modalState.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_PREMIUM }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1216]/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          onClick={closeCallbackModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
            className="akrotek-glass-hero w-full max-w-lg rounded-3xl p-6 sm:p-8 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="callback-modal-title" className="text-2xl sm:text-3xl font-light text-white">
                  Обсудить проект
                </h2>
                <div className="akrotek-heading-line mt-2.5 w-36" />
              </div>
              <button
                type="button"
                onClick={closeCallbackModal}
                aria-label="Закрыть окно"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/5 text-[#D8E5EA] transition-colors duration-300 hover:border-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#D8E5EA]">
              Оставьте контакты. Инженер {COMPANY.fullName} перезвонит для обсуждения вашего объекта, сроков и расчёта стоимости работ.
            </p>

            <div className="mt-6">
              <CallbackForm initialSubject={modalState.subject} compact formId="modal-callback" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
