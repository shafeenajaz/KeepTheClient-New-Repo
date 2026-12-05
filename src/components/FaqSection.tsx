import { useState } from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'existing-cs-team',
    question: 'Do I need an existing customer success team?',
    answer:
      "No. Whether you have a dedicated customer success team, a few account managers, or you're still handling client calls yourself, we'll build retention systems around how you work today.",
  },
  {
    id: 'consulting-or-dfy',
    question: 'Is this consulting or done-for-you implementation?',
    answer:
      "We're a hands-on implementation partner. We build and install custom retention systems with you, train your team to run them, and keep improving what works, rather than just handing over a list of recommendations.",
  },
  {
    id: 'clients-not-getting-results',
    question:
      "What if my clients are leaving because they're not getting results?",
    answer:
      "Retention systems won't replace good delivery. But clients often cancel because of unclear expectations, poor communication, or not seeing the value you're already creating before results kick in. We help fix that gap and spot delivery bottlenecks driving churn.",
  },
  {
    id: 'time-to-see-improvements',
    question: 'How long does it take to see improvements?',
    answer:
      "Some fixes, like better onboarding and regular client check-ins, start working right away, while higher average LTV takes longer to measure. We'll help you lock in quick wins while building long-term retention.",
  },
  {
    id: 'pricing',
    question: 'How much does it cost to work with KeepTheClient?',
    answer:
      "Pricing depends on your agency's size, how your team currently manages clients, and what systems you need installed. On your free retention audit, we'll pinpoint your biggest opportunities and see if working together makes financial sense.",
  },
];

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="faq"
      className="bg-light-surface-subtle border-b border-light-outline py-10 md:py-12 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-label text-label-md tracking-[0.06em] uppercase text-light-on-surface-muted">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Still Have Questions?
          </h2>

          <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
            Here&apos;s what agency owners should know before working with
            KeepTheClient.
          </p>
        </div>

        {/* Single-Column Accordion */}
        <div className="border-y border-light-outline divide-y divide-light-outline">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="bg-transparent">
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-4 text-left flex items-center justify-between gap-gutter-md cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span className="font-headline text-title-md md:text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                    {item.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-muted group-hover:text-light-primary shrink-0 transition-colors"
                    aria-hidden="true"
                  >
                    {isOpen ? 'remove' : 'add'}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 pr-8 font-body text-body-md text-light-on-surface-muted text-pretty">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
