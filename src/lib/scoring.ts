import type { ConcernBand, SubstanceScore } from '../db/types';

export function getAssistBand(substanceId: string, score: number): ConcernBand {
  if (substanceId === 'alcohol') {
    if (score >= 27) return 'high';
    if (score >= 11) return 'moderate';
    return 'low';
  }
  if (score >= 27) return 'high';
  if (score >= 4) return 'moderate';
  return 'low';
}

export function getOverallAssistBand(
  substanceScores: SubstanceScore[],
  injectionUse: boolean
): ConcernBand {
  if (injectionUse) return 'high';
  if (substanceScores.some((s) => s.band === 'high')) return 'high';
  if (substanceScores.some((s) => s.band === 'moderate')) return 'moderate';
  return 'low';
}

export function getAuditBand(totalScore: number): ConcernBand {
  if (totalScore >= 16) return 'high';
  if (totalScore >= 8) return 'moderate';
  return 'low';
}

export function formatBandLabel(band: ConcernBand): string {
  switch (band) {
    case 'high':
      return 'High concern';
    case 'moderate':
      return 'Moderate concern';
    default:
      return 'Low concern';
  }
}
