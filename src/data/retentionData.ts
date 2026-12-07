export const BRAND_LOGO_URL =
  '/assets/aistudio/KeepTheClient.co_retention_logo_97b7803c.png';

export const SHAFEEN_AVATAR_URL =
  '/assets/aistudio/374691101_7284702201558591_8908181053061695508_n__1__8f0d1724.jpg';

export const BOOKING_URL = 'https://cal.com/keeptheclient/freeretentionaudit';

export interface SampleAccount {
  id: string;
  name: string;
  retainer: string;
  tier: 'healthy' | 'watch' | 'risk';
  owner: string;
  noticed: string;
  nextStep: string;
}

export const SAMPLE_ACCOUNTS: SampleAccount[] = [
  {
    id: 'alderbrook',
    name: 'Alderbrook Health',
    retainer: '$8,500/mo',
    tier: 'healthy',
    owner: 'Sarah (Account Manager)',
    noticed:
      "Sponsor praised Q2 results on this week's call and mentioned planning an expansion next quarter.",
    nextStep:
      'Sarah to send a quick recap and ask for a testimonial while momentum is high.',
  },
  {
    id: 'vanguard',
    name: 'Vanguard Logistics',
    retainer: '$6,000/mo',
    tier: 'watch',
    owner: 'David (Account Manager)',
    noticed:
      "Marketing coordinator rescheduled the last weekly call, and the main decision-maker hasn't joined in three weeks.",
    nextStep:
      "David to send a concise ROI summary before Friday's check-in and confirm decision-maker attendance.",
  },
  {
    id: 'solstice',
    name: 'Solstice Retail',
    retainer: '$5,200/mo',
    tier: 'risk',
    owner: 'Sarah (Account Manager)',
    noticed: 'Missed two check-ins.',
    nextStep:
      'Account manager to reach out and ask if priorities have changed.',
  },
];

export interface DeEscalationStep {
  step: string;
  title: string;
  highlighted?: boolean;
  summary: string;
  scriptPrompt: string;
}

export const DE_ESCALATION_STEPS: DeEscalationStep[] = [
  {
    step: 'Step 01',
    title: 'Acknowledge & audit',
    summary:
      'Open with zero defensiveness. Separate perceived delivery gaps from tracked output inside 24 hours.',
    scriptPrompt:
      '"We noticed the turnaround on the last two sprints missed the mark for your team. Let us review the exact bottlenecks together on a 20-minute reset call."',
  },
  {
    step: 'Step 02',
    title: 'Reset 14-day scope',
    highlighted: true,
    summary:
      'Lock a tight, high-visibility 14-day deliverable sprint so the client sees momentum immediately.',
    scriptPrompt:
      '"For the next 14 days, we are reprioritizing 100% of our sprint hours onto the two assets your leadership team needs live before month-end."',
  },
  {
    step: 'Step 03',
    title: 'Re-anchor ROI',
    summary:
      'Present before-and-after metrics in the executive recap to restore sponsor confidence and lock renewal.',
    scriptPrompt:
      '"With those two priorities shipped, here is how pipeline velocity moved over the last 14 days and our proposed focus for next quarter."',
  },
];
