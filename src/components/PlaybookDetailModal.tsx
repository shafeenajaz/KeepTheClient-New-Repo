import { useEffect } from 'react';
import {
  BOOKING_URL,
  type DeEscalationStep,
  type SampleAccount,
} from '../data/retentionData';

interface PlaybookDetailModalProps {
  account: SampleAccount | null;
  step: DeEscalationStep | null;
  onClose: () => void;
}

export function PlaybookDetailModal({
  account,
  step,
  onClose,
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
                  Example account review · {account.retainer}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    id="playbook-modal-title"
                    className="font-headline text-title-lg text-light-on-surface"
                  >
                    {account.name}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-label text-[11px] whitespace-nowrap ${
                      account.tier === 'healthy'
                        ? 'bg-light-primary-tint text-light-on-primary-tint'
                        : account.tier === 'watch'
                          ? 'bg-light-surface-muted text-light-on-surface'
                          : 'bg-light-on-surface text-light-on-primary'
                    }`}
                  >
                    {account.tier === 'healthy'
                      ? 'Healthy'
                      : account.tier === 'watch'
                        ? 'Watch'
                        : 'At Risk'}
                  </span>
                </div>
                <span className="font-body text-body-sm text-light-on-surface-muted">
                  Following up: {account.owner}
                </span>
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

            <div className="flex flex-col gap-gutter-sm">
              <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-muted">
                  What the account manager noticed
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {account.noticed}
                </p>
              </div>
              <div className="rounded-md bg-light-primary-tint border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-primary-tint">
                  What they&apos;ll do next
                </span>
                <p className="font-body text-body-sm text-light-on-surface">
                  {account.nextStep}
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
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="rounded-full bg-light-primary px-gutter-lg py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-primary-hover transition-colors cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Book Your Free Retention Audit
          </a>
        </footer>
      </div>
    </div>
  );
}
