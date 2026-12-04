export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCt4gd8f76W-Ef9YPftKlPfeWJ7j6xhakQIgjpNUA70PVBk1HslLcadpGhQ2gMdi7Kb-3wjNVomEx55Ulk_hd1HZLZV_M9zf2EmlY67FMijG-pf_S0ZVvBtE5hr_pA90UosLS2Rq_p24FRiN8xJ6U8To5E_hpp9sKUBtGBUYH37sUV4kqKnG8vENHUOO-H1aS4DBe20owsfkx5arLDCaLJvT5gvrqZRfHu3MJ2-IwdD4ownWnHeu_0fUvQW';

export const SHAFEEN_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCrfjra3rfSAm9EdYHeRIPtsEfoMC7g_0j_5cXsOIGHan_b5krc5PYI-69c6XCaEp0VTZCWVDK39N4sOALoJDScOV2weD2akFtNTcZVFPQQnkshxavrtoNB7KK-aR4ML2riga8j_-i8rJcpeWV9HRhNnEzF0cS6QSNQV_Iv-dOEL2Ky0tv8IHjB94s9qeAaAFG8OY89VujCrTPTzJaHVdNWrWXbnmvIep_mg3zzLlECmPXwD6I4K2YH6XgP';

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

export interface RolePerspectiveItem {
  icon: string;
  title: string;
  description: string;
}

export const OWNER_PERSPECTIVES: RolePerspectiveItem[] = [
  {
    icon: 'account_balance',
    title: 'Predictable NRR',
    description:
      'See which retainers are safe, which need executive rescue, and where expansion revenue is ready 60 days out.',
  },
  {
    icon: 'savings',
    title: 'Higher Profit Per Client',
    description:
      'Keep each client longer so your upfront acquisition cost pays off faster and every extra month drops straight to profit.',
  },
  {
    icon: 'groups',
    title: 'Repeatable CS Standards',
    description:
      'Stop relying on one heroic account manager. Every rep follows the same proven retention playbooks.',
  },
];

export const CS_REP_PERSPECTIVES: RolePerspectiveItem[] = [
  {
    icon: 'checklist',
    title: 'Clear Weekly Priorities',
    description:
      'Start Monday knowing the exact 3 accounts that need a check-in and the exact playbook step to run.',
  },
  {
    icon: 'event_repeat',
    title: 'Weekly-to-Monthly Check-In Kits',
    description:
      'Walk into every weekly, bi-weekly, or monthly client call with structured ROI recaps and natural expansion prompts.',
  },
  {
    icon: 'support_agent',
    title: 'Save-Plan Scripts',
    description:
      'When a client goes quiet or pushes back on scope, run a step-by-step 14-day alignment reset to rebuild trust, agree on quick fixes, and save the retainer.',
  },
];
