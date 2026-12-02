const CRISIS_PHRASES = [
  'kill myself',
  'end my life',
  'suicide',
  'suicidal',
  'hurt myself',
  'self harm',
  'self-harm',
  'want to die',
  'dont want to live',
  "don't want to live",
  'overdose',
  'take too many pills',
  'no reason to live',
  'marna chahta',
  'marna chahti',
  'khud ko nuksan',
  'aatmahatya',
];

export function detectHighRiskCrisisLanguage(input: string): boolean {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return false;
  return CRISIS_PHRASES.some((phrase) => normalized.includes(phrase));
}
