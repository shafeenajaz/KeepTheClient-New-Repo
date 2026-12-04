import { useState } from 'react';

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
  onBookAuditClick: () => void;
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
}: LtvSimulatorProps) {
  const [isEditingRetainer, setIsEditingRetainer] = useState(false);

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

  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="rounded-lg bg-light-surface border border-light-primary/25 shadow-[0_12px_32px_-12px_rgba(17,24,39,0.08)] p-gutter-lg flex flex-col gap-gutter-md"
    >
      <header className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-title-lg text-light-on-surface text-balance">
          How Much Revenue Is Your Agency Leaving on the Table?
        </h2>
        <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
          See what just{' '}
          <span className="font-semibold text-light-primary tabular-nums">
            +{extraMonths} {extraMonths === 1 ? 'month' : 'months'}
          </span>{' '}
          of client retention could mean for your agency.
        </p>
      </header>

      <div className="flex flex-col gap-3">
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
            onChange={(e) => onClientsChange(parseInt(e.target.value, 10))}
            className="w-full accent-light-primary cursor-pointer"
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
            <div className="inline-flex items-center rounded-sm border border-light-outline bg-light-surface-subtle px-2 py-0.5 focus-within:border-light-primary">
              <span className="font-mono text-mono-md text-light-on-surface-muted">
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
            </div>
          </div>
          <input
            id="sim-retainer"
            type="range"
            min={500}
            max={15000}
            step={100}
            value={sliderRetainer}
            onChange={(e) => onRetainerChange(parseInt(e.target.value, 10))}
            aria-label="Average monthly retainer slider"
            className="w-full accent-light-primary cursor-pointer"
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
            onChange={(e) =>
              onCurrentLifespanChange(parseInt(e.target.value, 10))
            }
            className="w-full accent-light-primary cursor-pointer"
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
            onChange={(e) => onExtraMonthsChange(parseInt(e.target.value, 10))}
            className="w-full accent-light-primary cursor-pointer"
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
            <span className="font-mono text-title-md text-light-on-surface tabular-nums">
              {formatUSD(baseLtv)}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              Projected Client LTV
            </span>
            <span className="font-mono text-title-md text-light-on-surface tabular-nums">
              {formatUSD(newLtv)}
            </span>
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-0.5 min-w-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-light-outline">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              LTV Increase (%)
            </span>
            <span className="font-mono text-title-md font-semibold text-light-primary tabular-nums">
              {formatPercent(pctLift)}
            </span>
          </div>
        </div>

        <div className="pt-2.5 border-t border-light-outline flex flex-wrap items-baseline justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface">
            Potential Additional Revenue
          </span>
          <span className="font-mono text-mono-lg font-extrabold text-light-primary tabular-nums">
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
          href="#audit"
          onClick={(e) => {
            e.preventDefault();
            onBookAuditClick();
          }}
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
