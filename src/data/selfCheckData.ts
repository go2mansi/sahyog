export interface AssistSubstance {
  id: string;
  name: string;
  examples: string;
}

export const ASSIST_SUBSTANCES: AssistSubstance[] = [
  { id: 'tobacco', name: 'Tobacco products', examples: 'Cigarettes, bidis, gutkha, khaini, vapes' },
  { id: 'alcohol', name: 'Alcoholic beverages', examples: 'Beer, wine, spirits, local liquor' },
  { id: 'cannabis', name: 'Cannabis', examples: 'Bhang, ganja, charas, hash' },
  { id: 'opioids', name: 'Opioids', examples: 'Heroin, smack, opium, unprescribed strong painkillers' },
  { id: 'sedatives', name: 'Sedatives or sleeping pills', examples: 'Unprescribed calming or sleep tablets' },
  { id: 'cocaine', name: 'Cocaine', examples: 'Coke, crack' },
  { id: 'stimulants', name: 'Amphetamine-type stimulants', examples: 'Speed, ecstasy, unprescribed focus pills' },
  { id: 'inhalants', name: 'Inhalants', examples: 'Glue, thinner, correction fluid, solvents' },
  { id: 'hallucinogens', name: 'Hallucinogens', examples: 'LSD, mushrooms, PCP' },
  { id: 'other', name: 'Other drugs', examples: 'Any other substance not listed above' },
];

export interface AssistQuestion {
  key: 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7';
  prompt: string;
  options: Array<{ label: string; score: number }>;
}

/**
 * Simplified, clearly-labelled implementation of WHO ASSIST v3.1 scoring weights
 * so separate substance scores align cleanly with official cut-offs:
 * Alcohol: 0-10 Low, 11-26 Moderate, 27+ High
 * Other substances: 0-3 Low, 4-26 Moderate, 27+ High
 */
export const ASSIST_QUESTIONS: AssistQuestion[] = [
  {
    key: 'q2',
    prompt: 'In the past 3 months, how often have you used this substance?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Once or twice', score: 2 },
      { label: 'Monthly', score: 3 },
      { label: 'Weekly', score: 4 },
      { label: 'Daily or almost daily', score: 6 },
    ],
  },
  {
    key: 'q3',
    prompt: 'In the past 3 months, how often have you had a strong desire or urge to use it?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Once or twice', score: 3 },
      { label: 'Monthly', score: 4 },
      { label: 'Weekly', score: 5 },
      { label: 'Daily or almost daily', score: 6 },
    ],
  },
  {
    key: 'q4',
    prompt:
      'In the past 3 months, how often has your use led to health, social, legal, or financial problems?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Once or twice', score: 4 },
      { label: 'Monthly', score: 5 },
      { label: 'Weekly', score: 6 },
      { label: 'Daily or almost daily', score: 7 },
    ],
  },
  {
    key: 'q5',
    prompt:
      'In the past 3 months, how often have you failed to do what was normally expected of you because of use?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Once or twice', score: 5 },
      { label: 'Monthly', score: 6 },
      { label: 'Weekly', score: 7 },
      { label: 'Daily or almost daily', score: 8 },
    ],
  },
  {
    key: 'q6',
    prompt: 'Has a friend, relative, or anyone else ever expressed concern about your use?',
    options: [
      { label: 'No, never', score: 0 },
      { label: 'Yes, but not in the past 3 months', score: 3 },
      { label: 'Yes, in the past 3 months', score: 6 },
    ],
  },
  {
    key: 'q7',
    prompt: 'Have you ever tried and found it hard to control, cut down, or stop using?',
    options: [
      { label: 'No, never', score: 0 },
      { label: 'Yes, but not in the past 3 months', score: 3 },
      { label: 'Yes, in the past 3 months', score: 6 },
    ],
  },
];

export interface AuditQuestion {
  id: string;
  number: number;
  prompt: string;
  options: Array<{ label: string; score: number }>;
}

const AUDIT_FREQ_OPTIONS = [
  { label: 'Never', score: 0 },
  { label: 'Less than monthly', score: 1 },
  { label: 'Monthly', score: 2 },
  { label: 'Weekly', score: 3 },
  { label: 'Daily or almost daily', score: 4 },
];

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 'audit1',
    number: 1,
    prompt: 'How often do you have a drink containing alcohol?',
    options: [
      { label: 'Never', score: 0 },
      { label: 'Monthly or less', score: 1 },
      { label: '2–4 times a month', score: 2 },
      { label: '2–3 times a week', score: 3 },
      { label: '4 or more times a week', score: 4 },
    ],
  },
  {
    id: 'audit2',
    number: 2,
    prompt: 'How many standard drinks do you have on a typical day when you are drinking?',
    options: [
      { label: '1 or 2', score: 0 },
      { label: '3 or 4', score: 1 },
      { label: '5 or 6', score: 2 },
      { label: '7 to 9', score: 3 },
      { label: '10 or more', score: 4 },
    ],
  },
  {
    id: 'audit3',
    number: 3,
    prompt: 'How often do you have 6 or more drinks on one occasion?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit4',
    number: 4,
    prompt: 'During the past year, how often have you found that you were not able to stop drinking once you started?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit5',
    number: 5,
    prompt: 'During the past year, how often have you failed to do what was normally expected of you because of drinking?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit6',
    number: 6,
    prompt: 'During the past year, how often have you needed a first drink in the morning to get yourself going after a heavy session?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit7',
    number: 7,
    prompt: 'During the past year, how often have you felt regret or uneasiness after drinking?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit8',
    number: 8,
    prompt: 'During the past year, how often have you been unable to remember what happened the night before because of drinking?',
    options: AUDIT_FREQ_OPTIONS,
  },
  {
    id: 'audit9',
    number: 9,
    prompt: 'Have you or someone else been injured because of your drinking?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Yes, but not in the past year', score: 2 },
      { label: 'Yes, during the past year', score: 4 },
    ],
  },
  {
    id: 'audit10',
    number: 10,
    prompt: 'Has a relative, friend, doctor, or other health worker been concerned about your drinking or suggested you cut down?',
    options: [
      { label: 'No', score: 0 },
      { label: 'Yes, but not in the past year', score: 2 },
      { label: 'Yes, during the past year', score: 4 },
    ],
  },
];
