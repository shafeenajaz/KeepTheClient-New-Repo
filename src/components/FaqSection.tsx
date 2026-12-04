import { useState } from 'react';

interface FaqItem {
  id: string;
  question: string;
  paragraphs: string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'types-of-agencies',
    question: 'What types of agencies do you work with?',
    paragraphs: [
      'We work with retainer-based agencies, including SEO, paid advertising, digital marketing, AI implementation, and other recurring-service agencies. If your business depends on keeping clients month after month, our systems are designed to help.',
    ],
  },
  {
    id: 'existing-cs-team',
    question: 'Do I need an existing customer success team?',
    paragraphs: [
      "No. Whether you have a dedicated customer success department, a handful of account managers, or you're still managing client relationships yourself, we can build systems around your current team and help you develop the infrastructure needed to scale.",
    ],
  },
  {
    id: 'consulting-vs-dfy',
    question: 'Is this consulting, coaching, or done-for-you implementation?',
    paragraphs: [
      "We're a hands-on implementation partner. We don't simply identify problems and leave you with a list of recommendations. We work alongside your agency to build customized customer success systems, implement them, train your team, and optimize performance.",
    ],
  },
  {
    id: 'clients-not-getting-results',
    question:
      "What if my clients are leaving because they're not getting results?",
    paragraphs: [
      "Customer success isn't a replacement for effective service delivery. However, many clients leave because of misaligned expectations, poor communication, or a lack of perceived value before meaningful results have had time to materialize.",
      'We help your agency address these issues while identifying underlying delivery problems that may be contributing to churn.',
    ],
  },
  {
    id: 'time-to-see-improvements',
    question: 'How long does it take to see improvements?',
    paragraphs: [
      "It depends on your agency's current retention challenges, client lifecycle, and existing processes. Some improvements can be implemented immediately, while meaningful changes to average client LTV take longer to measure.",
      "We'll help you identify both quick wins and long-term opportunities.",
    ],
  },
  {
    id: 'existing-tools',
    question:
      'Will we need to change our existing CRM or project management tools?',
    paragraphs: [
      "Not necessarily. Our approach is to build systems around your existing operations and technology wherever possible. If additional tools are needed, we'll identify those requirements during the engagement.",
    ],
  },
  {
    id: 'pricing',
    question: 'How much does it cost to work with KeepTheClient?',
    paragraphs: [
      'Pricing depends on the size of your agency, your existing customer success infrastructure, and the scope of implementation required.',
      "During your free retention audit, we'll identify your biggest opportunities and determine whether working together makes financial sense.",
    ],
  },
  {
    id: 'audit-call',
    question: 'What happens during the free retention audit?',
    paragraphs: [
      "During our 15-minute call, we'll discuss your agency's current client retention challenges, identify potential opportunities to increase client LTV, and outline actionable next steps.",
      "There's no obligation to work with us.",
    ],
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
      className="bg-light-surface-subtle border-b border-light-outline py-section-md md:py-section-lg scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center gap-gutter-sm">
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
                  className="w-full py-5 text-left flex items-center justify-between gap-gutter-md cursor-pointer group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
                >
                  <span className="font-headline text-title-md md:text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
                    {item.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-on-surface-muted group-hover:text-light-primary shrink-0 transition-colors duration-state-change ease-state-change"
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
                    <div className="pb-5 pr-8 flex flex-col gap-3 font-body text-body-md text-light-on-surface-muted text-pretty">
                      {item.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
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
