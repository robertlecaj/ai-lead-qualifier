export interface ScoreDimension {
  score: number;
  maxScore: number;
  reasoning: string;
}

export interface QualificationScores {
  budgetFit: ScoreDimension;
  authority: ScoreDimension;
  need: ScoreDimension;
  timeline: ScoreDimension;
  companyFit: ScoreDimension;
}

export interface QualificationResult {
  scores: QualificationScores;
  totalScore: number;
  qualification: string;
  summary: string;
  recommendation: string;
}

export function getQualificationLevel(totalScore: number): string {
  if (totalScore >= 80) return "Hot Lead";
  if (totalScore >= 60) return "Warm Lead";
  if (totalScore >= 40) return "Lukewarm Lead";
  if (totalScore >= 20) return "Cool Lead";
  return "Not Qualified";
}

export function validateScores(result: QualificationResult): QualificationResult {
  const clamp = (val: number, max: number) => Math.max(0, Math.min(val, max));

  const scores: QualificationScores = {
    budgetFit: { ...result.scores.budgetFit, score: clamp(result.scores.budgetFit.score, 25) },
    authority: { ...result.scores.authority, score: clamp(result.scores.authority.score, 20) },
    need: { ...result.scores.need, score: clamp(result.scores.need.score, 20) },
    timeline: { ...result.scores.timeline, score: clamp(result.scores.timeline.score, 20) },
    companyFit: { ...result.scores.companyFit, score: clamp(result.scores.companyFit.score, 15) },
  };

  const totalScore =
    scores.budgetFit.score +
    scores.authority.score +
    scores.need.score +
    scores.timeline.score +
    scores.companyFit.score;

  return {
    scores,
    totalScore,
    qualification: getQualificationLevel(totalScore),
    summary: result.summary,
    recommendation: result.recommendation,
  };
}
