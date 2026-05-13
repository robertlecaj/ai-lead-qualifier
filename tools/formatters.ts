import { readFileSync } from "fs";
import { join } from "path";

export interface LeadData {
  companyName: string;
  contactName: string;
  contactRole: string;
  companySize: string;
  industry: string;
  budget: string;
  timeline: string;
  painPoints: string;
  currentSolution: string;
  notes: string;
}

export function buildPrompt(lead: LeadData): string {
  const templatePath = join(process.cwd(), "workflows", "prompts", "qualify-lead.md");
  let template = readFileSync(templatePath, "utf-8");

  template = template.replace("{{companyName}}", lead.companyName);
  template = template.replace("{{contactName}}", lead.contactName);
  template = template.replace("{{contactRole}}", lead.contactRole);
  template = template.replace("{{companySize}}", lead.companySize);
  template = template.replace("{{industry}}", lead.industry);
  template = template.replace("{{budget}}", lead.budget);
  template = template.replace("{{timeline}}", lead.timeline);
  template = template.replace("{{painPoints}}", lead.painPoints);
  template = template.replace("{{currentSolution}}", lead.currentSolution);
  template = template.replace("{{notes}}", lead.notes || "None");

  return template;
}
