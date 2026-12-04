import { useEffect, useState, type FormEvent } from 'react';
import { formatUSD, type SimulatorValues } from './LtvSimulator';

interface BookingModalProps {
  isOpen: boolean;
  hasSimulated: boolean;
  simulatorValues: SimulatorValues;
  onClose: () => void;
}

const TIME_SLOTS = [
  'Tue · 10:00 AM EST',
  'Wed · 2:00 PM EST',
  'Thu · 11:30 AM EST',
  'Fri · 1:00 PM EST',
];

export function BookingModal({
  isOpen,
  hasSimulated,
  simulatorValues,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agency, setAgency] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedAgency = agency.trim();

    if (!trimmedName || !trimmedAgency) {
      setError('Please enter your name and agency name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/45 px-page-margin py-gutter-lg overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">
              15-Minute Retention Audit with Shafeen
            </span>
            <h3
              id="booking-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {submitted
                ? 'Your retention audit is requested'
                : 'Lock in your agency LTV audit'}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close booking modal"
            className="rounded-full p-1.5 text-light-on-surface-muted hover:bg-light-surface-subtle hover:text-light-on-surface cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg">
              close
            </span>
          </button>
        </header>

        {hasSimulated && (
          <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md grid grid-cols-3 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                Clients
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {simulatorValues.clients}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                Avg Retainer
              </span>
              <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                {formatUSD(simulatorValues.retainer)}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-muted">
                +{simulatorValues.extraMonths} mo Upside
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                +{formatUSD(simulatorValues.totalLift)}
              </span>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="flex flex-col gap-gutter-md">
            <div className="rounded-md bg-light-primary-tint border border-light-outline p-gutter-md flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-lg text-light-on-surface">
                  Calendar invite queued for {selectedSlot}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  We&apos;ve logged your roster snapshot for{' '}
                  <span className="font-medium text-light-on-surface">
                    {agency}
                  </span>{' '}
                  and sent confirmation details to{' '}
                  <span className="font-medium text-light-on-surface">
                    {email}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full bg-light-primary px-gutter-xl py-3 font-label text-label-lg text-light-on-primary hover:bg-light-primary-hover cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="booking-name"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Your name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  required
                  className="rounded-md border border-light-outline bg-light-surface px-3 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="booking-agency"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Agency name
                </label>
                <input
                  id="booking-agency"
                  type="text"
                  value={agency}
                  onChange={(e) => setAgency(e.target.value)}
                  placeholder="Northstar Digital"
                  required
                  className="rounded-md border border-light-outline bg-light-surface px-3 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="booking-email"
                className="font-label text-label-md text-light-on-surface"
              >
                Work email
              </label>
              <input
                id="booking-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@northstardigital.co"
                required
                className="rounded-md border border-light-outline bg-light-surface px-3 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred audit window
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {TIME_SLOTS.map((slot) => {
                  const isActive = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-md border px-3 py-2 font-label text-label-sm text-left transition-colors duration-state-change ease-state-change cursor-pointer ${
                        isActive
                          ? 'border-light-primary bg-light-primary-tint text-light-on-primary-tint'
                          : 'border-light-outline bg-light-surface-subtle text-light-on-surface-muted hover:text-light-on-surface'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="font-body text-body-sm text-red-700">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-full border border-light-outline bg-light-surface px-gutter-lg py-2.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-subtle cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-light-primary px-gutter-xl py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-primary-hover cursor-pointer"
              >
                Confirm audit call
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
