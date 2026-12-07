import { useState } from 'react';
import { BOOKING_URL } from '../data/retentionData';

export interface SimulatorValues {
  clients: number;
  retainer: number;
  currentLifespan: number;
  extraMonths: number;
  baseLtv: number;
  newLtv: number;
  totalLift: number;
  pctLift: number;
}

interface LtvSimulatorProps {
  clients: number;
  retainer: number;
  currentLifespan: number;
  extraMonths: number;
  onClientsChange: (value: number) => void;
  onRetainerChange: (value: number) => void;
  onCurrentLifespanChange: (value: number) => void;
  onExtraMonthsChange: (value: number) => void;
  onBookAuditClick?: () => void;
  onClose?: () => void;
}

export function formatUSD(n: number): string {
  return '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
}

export function formatPercent(n: number): string {
  const rounded = Number(n.toFixed(1));
  return `+${rounded.toLocaleString('en-US')}%`;
}

export function calculateLtvMetrics(
  clients: number,
  retainer: number,
  currentLifespan: number,
  extraMonths: number
): SimulatorValues {
  const safeClients = Math.max(0, clients);
  const safeRetainer = Math.max(0, retainer);
  const safeLifespan = Math.max(1, currentLifespan);
  const safeExtraMonths = Math.max(1, extraMonths);

  const baseLtv = safeRetainer * safeLifespan;
  const newLtv = safeRetainer * (safeLifespan + safeExtraMonths);
  const totalLift = safeClients * safeRetainer * safeExtraMonths;
  const pctLift = baseLtv > 0 ? ((newLtv - baseLtv) / baseLtv) * 100 : 0;

  return {
    clients: safeClients,
    retainer: safeRetainer,
    currentLifespan: safeLifespan,
    extraMonths: safeExtraMonths,
    baseLtv,
    newLtv,
    totalLift,
    pctLift,
  };
}

export function LtvSimulator({
  clients,
  retainer,
  currentLifespan,
  extraMonths,
  onClientsChange,
  onRetainerChange,
  onCurrentLifespanChange,
  onExtraMonthsChange,
  onBookAuditClick,
  onClose,
}: LtvSimulatorProps) {
  const [isEditingRetainer, setIsEditingRetainer] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const { baseLtv, newLtv, totalLift, pctLift } = calculateLtvMetrics(
    clients,
    retainer,
    currentLifespan,
    extraMonths
  );

  const sliderRetainer = Math.min(15000, Math.max(500, retainer));
  const retainerDisplay = isEditingRetainer
    ? retainer === 0
      ? ''
      : String(retainer)
    : retainer.toLocaleString('en-US');

  const animateKey = hasInteracted
    ? `${clients}-${retainer}-${currentLifespan}-${extraMonths}`
    : 'initial';

  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="rounded-lg bg-light-surface border border-light-primary/25 shadow-[0_12px_32px_-12px_rgba(17,24,39,0.08)] p-gutter-lg flex flex-col gap-gutter-md"
    >
      <header className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-title-lg text-light-on-surface text-balance">
            How Much More Could Your Existing Clients Be Worth?
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
            Adjust the sliders below to match your agency and see how much more
            revenue you could generate by keeping your clients just{' '}
            <span className="font-semibold text-light-primary tabular-nums">
              {extraMonths} {extraMonths === 1 ? 'month' : 'months'}
            </span>{' '}
            longer.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close LTV calculator"
            className="rounded-full p-1.5 -mt-1 -mr-1 text-light-on-surface-muted hover:bg-light-surface-subtle hover:text-light-on-surface cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg">
              close
            </span>
          </button>
        )}
      </header>

      <div className="flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 rounded-sm bg-light-primary-tint/75 border border-light-primary/15 px-2.5 py-1 self-start">
          <span
            className="material-symbols-outlined text-[15px] text-light-primary shrink-0"
            aria-hidden="true"
          >
            tune
          </span>
          <span className="font-label text-label-sm text-light-primary">
            Adjust to match your agency
          </span>
        </div>

        {/* Input 1: Active Clients */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-clients"
              className="font-label text-label-md text-light-on-surface"
            >
              Active Clients
            </label>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {clients}
            </span>
          </div>
          <input
            id="sim-clients"
            type="range"
            min={5}
            max={150}
            step={1}
            value={clients}
            onChange={(e) => {
              setHasInteracted(true);
              onClientsChange(parseInt(e.target.value, 10));
            }}
            className="ltv-slider"
          />
        </div>

        {/* Input 2: Avg. Monthly Retainer */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-retainer-val"
              className="font-label text-label-md text-light-on-surface"
            >
              Avg. Monthly Retainer
            </label>
            <label
              htmlFor="sim-retainer-val"
              className="inline-flex items-center gap-1 rounded-sm border border-light-on-surface-muted/35 bg-light-surface px-2.5 py-1 shadow-[inset_0_1px_2px_rgba(17,24,39,0.06)] hover:border-light-primary/70 focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/20 transition-colors cursor-text"
            >
              <span className="font-mono text-mono-md text-light-on-surface-muted select-none">
                $
              </span>
              <input
                id="sim-retainer-val"
                type="text"
                inputMode="numeric"
                value={retainerDisplay}
                onFocus={() => setIsEditingRetainer(true)}
                onBlur={() => setIsEditingRetainer(false)}
                onChange={(e) => {
                  setHasInteracted(true);
                  const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                  if (!digitsOnly) {
                    onRetainerChange(0);
                    return;
                  }
                  const parsed = parseInt(digitsOnly, 10);
                  onRetainerChange(Math.min(1000000, Math.max(0, parsed)));
                }}
                aria-label="Average monthly retainer in dollars"
                className="w-16 border-0 bg-transparent p-0 text-right font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-0"
              />
              <span
                className="material-symbols-outlined text-[13px] text-light-on-surface-muted/75 shrink-0 select-none"
                aria-hidden="true"
              >
                edit
              </span>
            </label>
          </div>
          <input
            id="sim-retainer"
            type="range"
            min={500}
            max={15000}
            step={100}
            value={sliderRetainer}
            onChange={(e) => {
              setHasInteracted(true);
              onRetainerChange(parseInt(e.target.value, 10));
            }}
            aria-label="Average monthly retainer slider"
            className="ltv-slider"
          />
        </div>

        {/* Input 3: Current Avg. Client Lifespan */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-lifespan"
              className="font-label text-label-md text-light-on-surface"
            >
              Current Avg. Client Lifespan
            </label>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {currentLifespan} {currentLifespan === 1 ? 'mo' : 'mos'}
            </span>
          </div>
          <input
            id="sim-lifespan"
            type="range"
            min={1}
            max={36}
            step={1}
            value={currentLifespan}
            onChange={(e) => {
              setHasInteracted(true);
              onCurrentLifespanChange(parseInt(e.target.value, 10));
            }}
            className="ltv-slider"
          />
        </div>

        {/* Input 4: Extra Months Retained */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-months"
              className="font-label text-label-md text-light-on-surface"
            >
              Extra Months Retained
            </label>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              +{extraMonths} {extraMonths === 1 ? 'mo' : 'mos'}
            </span>
          </div>
          <input
            id="sim-months"
            type="range"
            min={1}
            max={24}
            step={1}
            value={extraMonths}
            onChange={(e) => {
              setHasInteracted(true);
              onExtraMonthsChange(parseInt(e.target.value, 10));
            }}
            className="ltv-slider"
          />
        </div>
      </div>

      {/* Calculated Outputs */}
      <div className="rounded-md bg-light-surface-subtle border border-light-outline p-3.5 flex flex-col gap-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm">
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              Current Client LTV
            </span>
            <span
              key={`base-${animateKey}`}
              className={`font-mono text-title-md text-light-on-surface tabular-nums ${
                hasInteracted ? 'ltv-value-animate' : ''
              }`}
            >
              {formatUSD(baseLtv)}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              Projected Client LTV
            </span>
            <span
              key={`new-${animateKey}`}
              className={`font-mono text-title-md text-light-on-surface tabular-nums ${
                hasInteracted ? 'ltv-value-animate' : ''
              }`}
            >
              {formatUSD(newLtv)}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-0.5 min-w-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-light-outline">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              LTV Increase (%)
            </span>
            <span
              key={`pct-${animateKey}`}
              className={`font-mono text-title-md font-semibold text-light-primary tabular-nums ${
                hasInteracted ? 'ltv-value-animate' : ''
              }`}
            >
              {formatPercent(pctLift)}
            </span>
          </div>
        </div>

        <div className="pt-2.5 border-t border-light-outline flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface">
            Potential Additional Revenue
          </span>
          <span
            key={`lift-${animateKey}`}
            className={`font-mono text-mono-lg font-extrabold text-light-primary tabular-nums ${
              hasInteracted ? 'ltv-value-animate' : ''
            }`}
          >
            {formatUSD(totalLift)}
          </span>
        </div>
      </div>

      {/* CTA & Disclaimer */}
      <div className="flex flex-col gap-2">
        <p className="font-label text-label-md text-light-on-surface text-center">
          Let&apos;s build a plan to capture this additional revenue.
        </p>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onBookAuditClick}
          className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-md hover:bg-light-primary-hover transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <span>Book Your Free Retention Audit</span>
        </a>

        <p className="font-body text-[11px] leading-[15px] text-light-on-surface-muted text-center text-pretty">
          Illustrative projection assuming all selected clients stay for the
          additional months at their current monthly retainer.
        </p>
      </div>
    </article>
  );
}
