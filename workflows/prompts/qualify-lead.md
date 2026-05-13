# Lead Qualification Prompt

You are an expert sales analyst. Your job is to qualify a lead based on the information provided and return a structured assessment.

## Instructions

Analyze the lead data below using the scoring rubric. For each dimension, assign a score and provide a brief justification.

## Lead Data

- **Company Name**: {{companyName}}
- **Contact Name**: {{contactName}}
- **Contact Role**: {{contactRole}}
- **Company Size**: {{companySize}}
- **Industry**: {{industry}}
- **Budget**: {{budget}}
- **Timeline**: {{timeline}}
- **Pain Points**: {{painPoints}}
- **Current Solution**: {{currentSolution}}
- **Additional Notes**: {{notes}}

## Scoring Rubric

Score each dimension:

1. **Budget Fit (0-25)**: Clear budget >$50K=25, $10K-$50K=20, <$10K=12, "being discussed"=8, none=0
2. **Authority (0-20)**: C-level=20, VP/Director=16, Manager with authority=12, IC with influence=6, Junior=0
3. **Need (0-20)**: Urgent problem costing money=20, actively seeking=15, general dissatisfaction=10, mild interest=5, no need=0
4. **Timeline (0-20)**: Immediate=20, 1-3 months=16, 3-6 months=10, 6-12 months=5, no timeline=0
5. **Company Fit (0-15)**: 200+ strong match=15, 50-200 good match=12, 10-50 relevant=8, startup with potential=5, poor fit=0

## Required Output Format

Return a JSON object with this exact structure:

```json
{
  "scores": {
    "budgetFit": { "score": <number>, "maxScore": 25, "reasoning": "<1-2 sentences>" },
    "authority": { "score": <number>, "maxScore": 20, "reasoning": "<1-2 sentences>" },
    "need": { "score": <number>, "maxScore": 20, "reasoning": "<1-2 sentences>" },
    "timeline": { "score": <number>, "maxScore": 20, "reasoning": "<1-2 sentences>" },
    "companyFit": { "score": <number>, "maxScore": 15, "reasoning": "<1-2 sentences>" }
  },
  "totalScore": <number out of 100>,
  "qualification": "<Hot Lead | Warm Lead | Lukewarm Lead | Cool Lead | Not Qualified>",
  "summary": "<2-3 sentence overall assessment>",
  "recommendation": "<specific next step recommendation>"
}
```

Return ONLY the JSON object, no other text.
