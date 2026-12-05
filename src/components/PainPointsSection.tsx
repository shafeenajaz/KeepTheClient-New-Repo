interface PainPoint {
  icon: string;
  text: string;
}

const PAIN_POINTS: PainPoint[] = [
  {
    icon: 'trending_flat',
    text: "You're signing new clients every month, but your MRR barely moves.",
  },
  {
    icon: 'schedule',
    text: "Clients leave before you've had enough time to generate meaningful results.",
  },
  {
    icon: 'visibility_off',
    text: 'You only find out clients are unhappy when they ask to cancel.',
  },
  {
    icon: 'support_agent',
    text: "You're still personally involved in saving at-risk accounts.",
  },
  {
    icon: 'hourglass_bottom',
    text: "Your clients are getting results, but they still aren't sticking around as long as they should.",
  },
  {
    icon: 'person_add',
    text: 'Most of your revenue growth comes from signing new clients rather than growing existing accounts.',
  },
];

export function PainPointsSection() {
  return (
    <section
      id="pain-points"
      className="bg-light-surface border-b border-light-outline py-10 md:py-12 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl flex flex-col items-center gap-gutter-lg">
        <h2 className="max-w-2xl text-center font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          Signing More Clients, but Your Agency Isn&apos;t Growing?
        </h2>

        <ul className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
          {PAIN_POINTS.map((item) => (
            <li
              key={item.text}
              className="flex items-start gap-gutter-md py-0.5"
            >
              <span
                className="material-symbols-outlined text-[20px] text-light-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-body text-body-md text-light-on-surface text-pretty">
                {item.text}
              </span>
            </li>
          ))}
        </ul>

        <p className="max-w-2xl text-center pt-gutter-md border-t border-light-outline font-headline font-bold text-title-lg text-light-on-surface text-balance">
          If you&apos;re signing clients but your revenue isn&apos;t growing, it
          might be time to focus on what happens{' '}
          <span className="text-light-primary">After The Sale</span>.
        </p>
      </div>
    </section>
  );
}
