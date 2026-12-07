export const BRAND_LOGO_URL =
  '/assets/aistudio/KeepTheClient.co_retention_logo_97b7803c.png';

export const SHAFEEN_AVATAR_URL =
  '/assets/aistudio/374691101_7284702201558591_8908181053061695508_n__1__8f0d1724.jpg';

export interface SampleAccount {
  id: string;
  name: string;
  retainer: string;
  statusLabel: string;
  score: number;
  tier: 'healthy' | 'watch' | 'risk';
  deliveryPace: number;
  roiPerception: number;
  sponsorDepth: number;
  signalNote: string;
  recommendedAction: string;
}

export const SAMPLE_ACCOUNTS: SampleAccount[] = [
  {
    id: 'alderbrook',
    name: 'Alderbrook Health',
    retainer: '$8,500/mo',
    statusLabel: 'Healthy · 94',
    score: 94,
    tier: 'healthy',
    deliveryPace: 96,
    roiPerception: 95,
    sponsorDepth: 91,
    signalNote:
      'Executive sponsor engaged in last 3 check-ins; Q2 deliverables shipped 4 days ahead of schedule.',
    recommendedAction:
      'Send Day 90 advocacy script to request video case study and peer introduction.',
  },
  {
    id: 'vanguard',
    name: 'Vanguard Logistics',
    retainer: '$6,000/mo',
    statusLabel: 'Watch · 71',
    score: 71,
    tier: 'watch',
    deliveryPace: 84,
    roiPerception: 72,
    sponsorDepth: 58,
    signalNote:
      'Primary marketing coordinator rescheduled last weekly call; VP sponsor has not joined in 21 days.',
    recommendedAction:
      'Deliver concise executive ROI recap ahead of Friday check-in and confirm VP attendance.',
  },
  {
    id: 'solstice',
    name: 'Solstice Retail',
    retainer: '$5,200/mo',
    statusLabel: 'At Risk · 48',
    score: 48,
    tier: 'risk',
    deliveryPace: 68,
    roiPerception: 46,
    sponsorDepth: 32,
    signalNote:
      'Two missed check-ins and pushback on monthly creative scope velocity.',
    recommendedAction:
      'Trigger 14-day save sprint (Acknowledge & audit) and route 48-hour executive rescue brief.',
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
