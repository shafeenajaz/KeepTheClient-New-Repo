export interface SimulatorValues {
  clients: number;
  retainer: number;
  extraMonths: number;
  baseLtv: number;
  newLtv: number;
  totalLift: number;
  pctLift: number;
}

interface LtvSimulatorProps {
  clients: number;
  retainer: number;
  extraMonths: number;
  onClientsChange: (value: number) => void;
  onRetainerChange: (value: number) => void;
  onExtraMonthsChange: (value: number) => void;
}

export function formatUSD(n: number): string {
  return '$' + n.toLocaleString('en-US');
}

export function calculateLtvMetrics(
  clients: number,
  retainer: number,
  extraMonths: number
): SimulatorValues {
  const baseMonths = 8;
  const baseLtv = retainer * baseMonths;
  const newLtv = retainer * (baseMonths + extraMonths);
  const totalLift = clients * retainer * extraMonths;
  const pctLift = Math.round((extraMonths / baseMonths) * 100);

  return {
    clients,
    retainer,
    extraMonths,
    baseLtv,
    newLtv,
    totalLift,
    pctLift,
  };
}

export function LtvSimulator({
  clients,
  retainer,
  extraMonths,
  onClientsChange,
  onRetainerChange,
  onExtraMonthsChange,
}: LtvSimulatorProps) {
  const { baseLtv, newLtv, totalLift, pctLift } = calculateLtvMetrics(
    clients,
    retainer,
    extraMonths
  );

  const sliderRetainer = Math.min(15000, Math.max(1000, retainer));

  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
    >
      <header className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Agency LTV Simulator
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            Model what{' '}
            <span className="font-medium text-light-on-surface">
              +{extraMonths} {extraMonths === 1 ? 'month' : 'months'}
            </span>{' '}
            of retention adds to your bottom line.
          </p>
        </div>
        <span
          data-component-id="badge-numeric"
          data-component-type="badge"
          data-component-variant="numeric"
          role="status"
          className="inline-flex items-center justify-center rounded-full bg-light-primary-tint text-light-on-primary-tint px-gutter-sm py-gutter-xs font-label text-label-sm shrink-0 tabular-nums whitespace-nowrap"
        >
          <span className="font-label text-label-sm">+{pctLift}% LTV</span>
        </span>
      </header>

      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-clients"
              className="font-label text-label-md text-light-on-surface"
            >
              Active retainer clients
            </label>
            <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
              {clients}
            </span>
          </div>
          <input
            id="sim-clients"
            type="range"
            min={8}
            max={60}
            value={clients}
            onChange={(e) => onClientsChange(parseInt(e.target.value, 10))}
            className="w-full accent-light-primary cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-retainer-val"
              className="font-label text-label-md text-light-on-surface"
            >
              Avg. monthly retainer
            </label>
            <div className="inline-flex items-center rounded-md border border-light-outline bg-light-surface-subtle px-2 py-0.5 focus-within:border-light-primary">
              <span className="font-mono text-mono-md text-light-on-surface-muted">
                $
              </span>
              <input
                id="sim-retainer-val"
                type="number"
                min={0}
                step={100}
                value={retainer}
                onChange={(e) => {
                  const parsed = parseInt(e.target.value, 10);
                  onRetainerChange(Number.isNaN(parsed) ? 0 : Math.max(0, parsed));
                }}
                aria-label="Average monthly retainer in dollars"
                className="w-20 border-0 bg-transparent p-0 text-right font-mono text-mono-md text-light-on-surface tabular-nums focus:outline-none focus:ring-0"
              />
            </div>
          </div>
          <input
            id="sim-retainer"
            type="range"
            min={1000}
            max={15000}
            step={500}
            value={sliderRetainer}
            onChange={(e) => onRetainerChange(parseInt(e.target.value, 10))}
            aria-label="Average monthly retainer slider"
            className="w-full accent-light-primary cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="sim-months"
              className="font-label text-label-md text-light-on-surface"
            >
              Extra months retained
            </label>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              +{extraMonths} mo
            </span>
          </div>
          <input
            id="sim-months"
            type="range"
            min={1}
            max={8}
            value={extraMonths}
            onChange={(e) => onExtraMonthsChange(parseInt(e.target.value, 10))}
            className="w-full accent-light-primary cursor-pointer"
          />
        </div>
      </div>

      <div className="rounded-md bg-light-surface-subtle border border-light-outline p-gutter-md flex flex-col gap-gutter-md">
        <div className="grid grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              Baseline LTV
            </span>
            <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
              {formatUSD(baseLtv)}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <span className="font-label text-label-sm text-light-on-surface-muted">
              Projected LTV
            </span>
            <span className="font-mono text-title-lg text-light-primary tabular-nums">
              {formatUSD(newLtv)}
            </span>
          </div>
        </div>

        <div className="pt-gutter-sm border-t border-light-outline flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface">
            Added revenue
          </span>
          <span className="font-mono text-mono-lg text-light-primary tabular-nums">
            +{formatUSD(totalLift)}
          </span>
        </div>
      </div>
    </article>
  );
}
