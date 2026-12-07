import { useEffect } from 'react';
import { LtvSimulator } from './LtvSimulator';

interface LtvCalculatorModalProps {
  isOpen: boolean;
  clients: number;
  retainer: number;
  currentLifespan: number;
  extraMonths: number;
  onClientsChange: (value: number) => void;
  onRetainerChange: (value: number) => void;
  onCurrentLifespanChange: (value: number) => void;
  onExtraMonthsChange: (value: number) => void;
  onClose: () => void;
  onBookAuditClick: () => void;
}

export function LtvCalculatorModal({
  isOpen,
  clients,
  retainer,
  currentLifespan,
  extraMonths,
  onClientsChange,
  onRetainerChange,
  onCurrentLifespanChange,
  onExtraMonthsChange,
  onClose,
  onBookAuditClick,
}: LtvCalculatorModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/45 px-page-margin py-gutter-lg overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Client LTV Calculator"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <LtvSimulator
          clients={clients}
          retainer={retainer}
          currentLifespan={currentLifespan}
          extraMonths={extraMonths}
          onClientsChange={onClientsChange}
          onRetainerChange={onRetainerChange}
          onCurrentLifespanChange={onCurrentLifespanChange}
          onExtraMonthsChange={onExtraMonthsChange}
          onBookAuditClick={() => {
            onClose();
            onBookAuditClick();
          }}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
