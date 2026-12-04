import { useState, type KeyboardEvent } from 'react';
import {
  CS_REP_PERSPECTIVES,
  OWNER_PERSPECTIVES,
} from '../data/retentionData';

type RoleTab = 'owners' | 'cs';

export function RoleSwitcher() {
  const [activeTab, setActiveTab] = useState<RoleTab>('owners');

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab((prev) => (prev === 'owners' ? 'cs' : 'owners'));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveTab('owners');
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveTab('cs');
    }
  };

  const items =
    activeTab === 'owners' ? OWNER_PERSPECTIVES : CS_REP_PERSPECTIVES;

  return (
    <section
      id="roles"
      className="bg-light-surface-subtle border-y border-light-outline py-section-md md:py-section-lg scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Built for both the owner&apos;s MRR &amp; profit and the CS
            rep&apos;s Monday morning.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
            Switch perspectives to see how keeptheclient.co aligns leadership
            economics with daily account execution.
          </p>
        </div>

        <div
          data-component-id="tabs-horizontal"
          data-component-type="tabs"
          data-component-variant="horizontal"
          className="flex flex-col gap-gutter-lg"
        >
          <div
            role="tablist"
            aria-label="Role perspectives"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-surface border border-light-outline w-fit"
          >
            <button
              type="button"
              role="tab"
              id="tab-owners"
              aria-selected={activeTab === 'owners'}
              aria-controls="panel-owners"
              tabIndex={activeTab === 'owners' ? 0 : -1}
              onClick={() => setActiveTab('owners')}
              onKeyDown={handleKeyDown}
              className={`cursor-pointer rounded-full px-gutter-lg py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                activeTab === 'owners'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-muted hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg">
                For Agency Owners
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-cs"
              aria-selected={activeTab === 'cs'}
              aria-controls="panel-cs"
              tabIndex={activeTab === 'cs' ? 0 : -1}
              onClick={() => setActiveTab('cs')}
              onKeyDown={handleKeyDown}
              className={`cursor-pointer rounded-full px-gutter-lg py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                activeTab === 'cs'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-muted hover:text-light-on-surface'
              }`}
            >
              <span className="font-label text-label-lg">
                For Customer Success Reps
              </span>
            </button>
          </div>

          <div
            role="tabpanel"
            id={activeTab === 'owners' ? 'panel-owners' : 'panel-cs'}
            aria-labelledby={activeTab === 'owners' ? 'tab-owners' : 'tab-cs'}
            tabIndex={0}
            className="rounded-lg bg-light-surface border border-light-outline p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg"
          >
            {items.map((item) => (
              <div key={item.title} className="flex flex-col gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
