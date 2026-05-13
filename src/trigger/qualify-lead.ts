import { schemaTask, metadata } from "@trigger.dev/sdk";
import { z } from "zod";
import Anthropic from "@anthropic-ai/sdk";
import { buildPrompt, type LeadData } from "../../tools/formatters";
import { validateScores, type QualificationResult } from "../../tools/scoring";

const leadSchema = z.object({
  companyName: z.string().min(1),
  contactName: z.string().min(1),
  contactRole: z.string().min(1),
  companySize: z.string().min(1),
  industry: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  painPoints: z.string().min(1),
  currentSolution: z.string(),
  notes: z.string(),
});

export const qualifyLeadTask = schemaTask({
  id: "qualify-lead",
  maxDuration: 120,
  schema: leadSchema,
  run: async (payload) => {
    // Step 1: Preparing
    metadata.set("step", "preparing");
    metadata.set("progress", 10);

    const leadData: LeadData = payload;
    const prompt = buildPrompt(leadData);

    // Step 2: Calling AI
    metadata.set("step", "analyzing");
    metadata.set("progress", 30);

    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const completion = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      system:
        "You are an expert sales analyst. Return ONLY valid JSON, no markdown, no code fences.",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });

    metadata.set("step", "scoring");
    metadata.set("progress", 70);

    // Step 3: Parse and validate
    const firstBlock = completion.content[0];
    const responseText =
      firstBlock?.type === "text" ? firstBlock.text.trim() : undefined;
    if (!responseText) {
      throw new Error("No response from AI model");
    }

    let rawResult: QualificationResult;
    try {
      rawResult = JSON.parse(responseText);
    } catch {
      throw new Error(`Failed to parse AI response as JSON: ${responseText.slice(0, 200)}`);
    }

    const result = validateScores(rawResult);

    // Step 4: Done
    metadata.set("step", "complete");
    metadata.set("progress", 100);
    metadata.set("qualification", result.qualification);
    metadata.set("totalScore", result.totalScore);

    return result;
  },
});
