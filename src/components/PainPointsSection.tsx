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
    icon: 'local_fire_department',
    text: 'Your account managers spend more time firefighting than proactively managing clients.',
  },
  {
    icon: 'shuffle',
    text: 'Upsells and referrals happen by chance rather than by design.',
  },
  {
    icon: 'support_agent',
    text: "You're still personally involved in saving at-risk accounts.",
  },
];

export function PainPointsSection() {
  return (
    <section
      id="pain-points"
      className="bg-[#FAFBFB] border-b border-light-outline py-section-sm md:py-section-md scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl flex flex-col items-center gap-gutter-xl">
        <div className="max-w-2xl text-center flex flex-col items-center gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Signing More Clients, but Your Agency Isn&apos;t Growing?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
            If any of these sound familiar, your biggest growth opportunity
            might be sitting inside your existing client base.
          </p>
        </div>

        <ul className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {PAIN_POINTS.map((item) => (
            <li
              key={item.text}
              className="flex items-start gap-gutter-md py-1"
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

        <div className="max-w-2xl text-center pt-gutter-md border-t border-light-outline flex flex-col gap-gutter-xs">
          <p className="font-headline font-bold text-title-lg text-light-on-surface text-balance">
            You don&apos;t necessarily have a client acquisition problem. You
            might have a{' '}
            <span className="text-light-primary">client retention problem</span>
            .
          </p>
          <p className="font-headline font-bold text-title-md text-light-on-surface-muted text-pretty">
            And spending more on client acquisition won&apos;t fix it.
          </p>
        </div>
      </div>
    </section>
  );
}
