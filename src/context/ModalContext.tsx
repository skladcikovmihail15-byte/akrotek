import { createContext, useContext, useState, type ReactNode } from 'react';

interface CallbackModalState {
  open: boolean;
  subject: string;
}

interface ModalContextValue {
  modalState: CallbackModalState;
  openCallbackModal: (subject?: string) => void;
  closeCallbackModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState<CallbackModalState>({
    open: false,
    subject: '',
  });

  const openCallbackModal = (subject = '') => {
    setModalState({ open: true, subject });
  };

  const closeCallbackModal = () => {
    setModalState({ open: false, subject: '' });
  };

  return (
    <ModalContext.Provider
      value={{
        modalState,
        openCallbackModal,
        closeCallbackModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModals(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModals must be used inside ModalProvider');
  }
  return ctx;
}
