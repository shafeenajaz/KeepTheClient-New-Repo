import { useEffect } from 'react';
import type { DeEscalationStep, SampleAccount } from '../data/retentionData';

interface PlaybookDetailModalProps {
  account: SampleAccount | null;
  step: DeEscalationStep | null;
  onClose: () => void;
  onBookAudit: () => void;
}

export function PlaybookDetailModal({
  account,
  step,
  onClose,
  onBookAudit,
}: PlaybookDetailModalProps) {
  const isOpen = account !== null || step !== null;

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/40 px-page-margin py-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="playbook-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {account && (
          <>
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  Weekly Account Pulse · {account.retainer}
                </span>
                <h3
                  id="playbook-modal-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  {account.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-light-on-surface-muted hover:bg-light-surface-subtle hover:text-light-on-surface cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg">
                  close
                </span>
              </button>
            </header>

            <div className="grid grid-cols-3 gap-gutter-sm">
              <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  Delivery Pace
                </span>
                <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                  {account.deliveryPace} / 100
                </span>
              </div>
              <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  ROI Perception
                </span>
                <span className="font-mono text-title-md text-light-primary tabular-nums">
                  {account.roiPerception} / 100
                </span>
              </div>
              <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  Sponsor Depth
                </span>
                <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                  {account.sponsorDepth} / 100
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  Latest Risk Signal
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {account.signalNote}
                </p>
              </div>
              <div className="rounded-md bg-light-primary-tint border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-tint">
                  Recommended CS Playbook Move
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {account.recommendedAction}
                </p>
              </div>
            </div>
          </>
        )}

        {step && (
          <>
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">
                  14-Day Save Sprint · {step.step}
                </span>
                <h3
                  id="playbook-modal-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  {step.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full p-1.5 text-light-on-surface-muted hover:bg-light-surface-subtle hover:text-light-on-surface cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-lg">
                  close
                </span>
              </button>
            </header>

            <p className="font-body text-body-md text-light-on-surface-muted">
              {step.summary}
            </p>

            <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                Rep Call &amp; Email Script
              </span>
              <p className="font-body text-body-sm text-light-on-surface italic">
                {step.scriptPrompt}
              </p>
            </div>
          </>
        )}

        <footer className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-light-outline bg-light-surface px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-subtle cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookAudit();
            }}
            className="rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-hover transition-colors cursor-pointer whitespace-nowrap"
          >
            Book Your Free Retention Audit
          </button>
        </footer>
      </div>
    </div>
  );
}
