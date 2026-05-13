"use client";

import { useState } from "react";

interface LeadFormData {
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

const initialFormData: LeadFormData = {
  companyName: "",
  contactName: "",
  contactRole: "",
  companySize: "",
  industry: "",
  budget: "",
  timeline: "",
  painPoints: "",
  currentSolution: "",
  notes: "",
};

const fieldClass =
  "mt-1.5 block w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-sm text-stone-200 placeholder:text-stone-600 transition-all duration-200 focus:border-amber-500/30 focus:bg-white/[0.04] focus:outline-none focus:ring-1 focus:ring-amber-500/20";

const labelClass =
  "block text-xs font-medium tracking-wide uppercase text-stone-500";

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="font-[family-name:var(--font-mono)] text-[10px] text-amber-500/60 tabular-nums">
        {number}
      </span>
      <div className="accent-line flex-1" />
      <span className="font-[family-name:var(--font-display)] text-base text-stone-300 tracking-wide">
        {title}
      </span>
      <div className="accent-line flex-1" />
    </div>
  );
}

export default function LeadForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (data: LeadFormData) => void;
  isLoading: boolean;
}) {
  const [form, setForm] = useState<LeadFormData>(initialFormData);

  const update = (field: keyof LeadFormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Section 1: Company & Contact */}
      <div className="animate-fade-in">
        <SectionLabel number="01" title="Company & Contact" />
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Company</label>
            <input
              required
              type="text"
              value={form.companyName}
              onChange={(e) => update("companyName", e.target.value)}
              placeholder="Acme Corp"
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Industry</label>
            <input
              required
              type="text"
              value={form.industry}
              onChange={(e) => update("industry", e.target.value)}
              placeholder="SaaS, Healthcare, Finance..."
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Contact Name</label>
            <input
              required
              type="text"
              value={form.contactName}
              onChange={(e) => update("contactName", e.target.value)}
              placeholder="Jane Smith"
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Role</label>
            <input
              required
              type="text"
              value={form.contactRole}
              onChange={(e) => update("contactRole", e.target.value)}
              placeholder="VP of Engineering"
              className={fieldClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Company Size</label>
            <select
              required
              value={form.companySize}
              onChange={(e) => update("companySize", e.target.value)}
              className={fieldClass}
            >
              <option value="">Select...</option>
              <option value="1-10">1 - 10 employees</option>
              <option value="10-50">10 - 50 employees</option>
              <option value="50-200">50 - 200 employees</option>
              <option value="200-1000">200 - 1,000 employees</option>
              <option value="1000+">1,000+ employees</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 2: Budget & Timeline */}
      <div className="animate-fade-in-d1">
        <SectionLabel number="02" title="Budget & Timeline" />
        <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Budget</label>
            <select
              required
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              className={fieldClass}
            >
              <option value="">Select range...</option>
              <option value="No budget">No budget / Exploring</option>
              <option value="Under $10K">Under $10K</option>
              <option value="$10K-$50K">$10K - $50K</option>
              <option value="$50K-$100K">$50K - $100K</option>
              <option value="$100K+">$100K+</option>
              <option value="Budget being discussed">Being discussed</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Timeline</label>
            <select
              required
              value={form.timeline}
              onChange={(e) => update("timeline", e.target.value)}
              className={fieldClass}
            >
              <option value="">Select timeline...</option>
              <option value="Immediate (within 1 month)">Immediate (&lt;1 month)</option>
              <option value="Short-term (1-3 months)">Short-term (1-3 mo)</option>
              <option value="Medium-term (3-6 months)">Medium-term (3-6 mo)</option>
              <option value="Long-term (6-12 months)">Long-term (6-12 mo)</option>
              <option value="No timeline">No timeline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 3: Context */}
      <div className="animate-fade-in-d2">
        <SectionLabel number="03" title="Context" />
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Pain Points</label>
            <textarea
              required
              rows={3}
              value={form.painPoints}
              onChange={(e) => update("painPoints", e.target.value)}
              placeholder="What problems are they trying to solve?"
              className={fieldClass + " resize-none"}
            />
          </div>
          <div>
            <label className={labelClass}>Current Solution</label>
            <input
              type="text"
              value={form.currentSolution}
              onChange={(e) => update("currentSolution", e.target.value)}
              placeholder="What are they using now?"
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Notes{" "}
              <span className="normal-case tracking-normal text-stone-700 font-normal">
                — optional
              </span>
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Any other relevant context..."
              className={fieldClass + " resize-none"}
            />
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="animate-fade-in-d3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="group w-full relative overflow-hidden rounded-lg bg-amber-500 px-4 py-3.5 text-sm font-semibold text-stone-950 transition-all duration-200 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:ring-offset-2 focus:ring-offset-stone-950 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2.5">
              <svg
                className="h-4 w-4 animate-rotate-slow"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-20"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="opacity-80"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Analyzing...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Analyze Lead
              <svg
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </span>
          )}
        </button>
      </div>
    </form>
  );
}
