"use client";

import { useRealtimeRun } from "@trigger.dev/react-hooks";
import type { qualifyLeadTask } from "@/trigger/qualify-lead";

const qualificationConfig: Record<
  string,
  { label: string; color: string; gaugeClass: string; accent: string }
> = {
  "Hot Lead": {
    label: "HOT",
    color: "text-red-400",
    gaugeClass: "gauge-fill-hot",
    accent: "border-red-500/20 bg-red-500/5",
  },
  "Warm Lead": {
    label: "WARM",
    color: "text-orange-400",
    gaugeClass: "gauge-fill-warm",
    accent: "border-orange-500/20 bg-orange-500/5",
  },
  "Lukewarm Lead": {
    label: "LUKEWARM",
    color: "text-amber-400",
    gaugeClass: "gauge-fill-lukewarm",
    accent: "border-amber-500/20 bg-amber-500/5",
  },
  "Cool Lead": {
    label: "COOL",
    color: "text-stone-400",
    gaugeClass: "gauge-fill-cool",
    accent: "border-stone-500/20 bg-stone-500/5",
  },
  "Not Qualified": {
    label: "UNQUALIFIED",
    color: "text-stone-500",
    gaugeClass: "gauge-fill-none",
    accent: "border-stone-700/30 bg-stone-800/20",
  },
};

const dimensionMeta: Record<string, { label: string; short: string }> = {
  budgetFit: { label: "Budget Fit", short: "BDG" },
  authority: { label: "Authority", short: "AUT" },
  need: { label: "Need", short: "NED" },
  timeline: { label: "Timeline", short: "TML" },
  companyFit: { label: "Company Fit", short: "FIT" },
};

const stepData: Record<string, { label: string; detail: string }> = {
  preparing: { label: "PREPARING", detail: "Organizing lead data for analysis" },
  analyzing: { label: "ANALYZING", detail: "AI evaluating lead profile" },
  scoring: { label: "SCORING", detail: "Calculating qualification scores" },
  complete: { label: "COMPLETE", detail: "Analysis finished" },
};

function ScoreGauge({ score, maxScore, label, short, delayClass }: {
  score: number;
  maxScore: number;
  label: string;
  short: string;
  delayClass: string;
}) {
  const pct = (score / maxScore) * 100;
  const barColor =
    pct >= 75 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : pct >= 25 ? "bg-orange-500" : "bg-stone-600";

  return (
    <div className={`flex items-center gap-3 ${delayClass}`}>
      <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-stone-600 w-7 shrink-0">
        {short}
      </span>
      <div className="flex-1 relative">
        <div className="h-1.5 rounded-full gauge-track overflow-hidden">
          <div
            className={`h-full rounded-full ${barColor} animate-slide-bar`}
            style={{ width: `${pct}%` }}
          />
        </div>
        {/* Tick marks */}
        <div className="absolute inset-0 flex justify-between px-px pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-px h-1.5 bg-white/[0.04]" />
          ))}
        </div>
      </div>
      <span className="font-[family-name:var(--font-mono)] text-[11px] tabular-nums text-stone-400 w-10 text-right shrink-0">
        {score}/{maxScore}
      </span>
    </div>
  );
}

function CircularScore({ score }: { score: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-32 w-32">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
        {/* Track */}
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-white/[0.04]"
        />
        {/* Tick marks */}
        {[...Array(20)].map((_, i) => {
          const angle = (i / 20) * 360;
          const rad = (angle * Math.PI) / 180;
          const x1 = 60 + (radius - 2) * Math.cos(rad);
          const y1 = 60 + (radius - 2) * Math.sin(rad);
          const x2 = 60 + (radius + 2) * Math.cos(rad);
          const y2 = 60 + (radius + 2) * Math.sin(rad);
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-white/[0.08]"
            />
          );
        })}
        {/* Score arc */}
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-amber-500 animate-tick"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-[family-name:var(--font-mono)] text-3xl font-bold text-stone-100 tabular-nums">
          {score}
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[9px] tracking-widest text-stone-600 uppercase">
          of 100
        </span>
      </div>
    </div>
  );
}

export default function QualificationResult({
  runId,
  accessToken,
  onReset,
}: {
  runId: string;
  accessToken: string;
  onReset: () => void;
}) {
  const { run, error } = useRealtimeRun<typeof qualifyLeadTask>(runId, {
    accessToken,
  });

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center py-10 animate-fade-in">
        <div className="h-10 w-10 rounded-full border border-red-500/20 bg-red-500/5 flex items-center justify-center mb-4">
          <span className="text-red-400 text-sm">!</span>
        </div>
        <p className="text-sm font-medium text-stone-300">Connection Error</p>
        <p className="text-xs text-stone-600 mt-1 font-[family-name:var(--font-mono)]">
          {error.message}
        </p>
        <button
          onClick={onReset}
          className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-5 py-2 text-xs font-medium text-stone-400 hover:bg-white/[0.05] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  // Connecting
  if (!run) {
    return (
      <div className="flex flex-col items-center justify-center py-14 animate-fade-in">
        <div className="h-8 w-8 rounded-full border border-amber-500/20 border-t-amber-500 animate-rotate-slow" />
        <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] tracking-wider text-stone-600 uppercase">
          Connecting
        </p>
      </div>
    );
  }

  const meta = run.metadata as Record<string, unknown> | undefined;
  const step = (meta?.step as string) || "preparing";
  const progress = (meta?.progress as number) || 0;

  // Running
  if (run.status === "EXECUTING" || run.status === "QUEUED") {
    const info = stepData[step] || { label: "PROCESSING", detail: "Working..." };
    const steps = ["preparing", "analyzing", "scoring"];
    const currentIdx = steps.indexOf(step);

    return (
      <div className="space-y-8 py-4 animate-fade-in">
        {/* Central spinner */}
        <div className="flex flex-col items-center">
          <div className="relative h-16 w-16">
            <div className="absolute inset-0 rounded-full border border-amber-500/10" />
            <div className="absolute inset-0 rounded-full border border-transparent border-t-amber-500/60 animate-rotate-slow" />
            <div className="absolute inset-2 rounded-full border border-transparent border-t-amber-500/30 animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "2s" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse-warm" />
            </div>
          </div>
          <p className="mt-5 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-amber-500/70 uppercase">
            {info.label}
          </p>
          <p className="mt-1 text-xs text-stone-600">{info.detail}</p>
        </div>

        {/* Progress */}
        <div>
          <div className="h-0.5 w-full rounded-full gauge-track overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-500/60 transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-3">
            {steps.map((s, i) => (
              <span
                key={s}
                className={`font-[family-name:var(--font-mono)] text-[9px] tracking-widest uppercase transition-colors ${
                  i <= currentIdx ? "text-amber-500/60" : "text-stone-800"
                }`}
              >
                {stepData[s]?.label || s}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Failed
  if (run.status === "FAILED" || run.status === "CANCELED") {
    return (
      <div className="flex flex-col items-center py-10 animate-fade-in">
        <div className="h-10 w-10 rounded-full border border-stone-700 bg-stone-800/50 flex items-center justify-center mb-4">
          <svg className="h-4 w-4 text-stone-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </div>
        <p className="text-sm font-medium text-stone-300">Analysis Failed</p>
        <p className="text-xs text-stone-600 mt-1">
          The qualification could not be completed.
        </p>
        <button
          onClick={onReset}
          className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-5 py-2 text-xs font-medium text-stone-400 hover:bg-white/[0.05] transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Completed
  const result = run.output;
  if (!result) {
    return (
      <div className="flex flex-col items-center py-10 animate-fade-in">
        <p className="text-sm text-stone-500">No results returned.</p>
        <button
          onClick={onReset}
          className="mt-4 rounded-lg border border-white/[0.06] bg-white/[0.02] px-5 py-2 text-xs font-medium text-stone-400 hover:bg-white/[0.05] transition-colors"
        >
          Analyze Another Lead
        </button>
      </div>
    );
  }

  const config = qualificationConfig[result.qualification] || qualificationConfig["Not Qualified"];

  return (
    <div className="space-y-7">
      {/* Score header */}
      <div className="flex flex-col items-center pt-2 animate-fade-in">
        <CircularScore score={result.totalScore} />
        <div className="mt-4 flex items-center gap-2">
          <span
            className={`font-[family-name:var(--font-mono)] text-[11px] tracking-[0.25em] font-bold uppercase ${config.color}`}
          >
            {config.label}
          </span>
          <span className="text-stone-700">—</span>
          <span className="font-[family-name:var(--font-display)] text-base text-stone-300">
            {result.qualification}
          </span>
        </div>
      </div>

      {/* Accent divider */}
      <div className="accent-line" />

      {/* Score breakdown */}
      <div className="animate-fade-in-d1">
        <h3 className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-stone-600 mb-4">
          Score Breakdown
        </h3>
        <div className="space-y-3">
          {Object.entries(result.scores).map(([key, dim], i) => {
            const info = dimensionMeta[key] || { label: key, short: "---" };
            const delays = ["", "animate-fade-in-d1", "animate-fade-in-d2", "animate-fade-in-d3", "animate-fade-in-d4"];
            return (
              <ScoreGauge
                key={key}
                score={dim.score}
                maxScore={dim.maxScore}
                label={info.label}
                short={info.short}
                delayClass={delays[i] || ""}
              />
            );
          })}
        </div>
      </div>

      {/* Accent divider */}
      <div className="accent-line" />

      {/* Analysis */}
      <div className="animate-fade-in-d2">
        <h3 className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-stone-600 mb-4">
          Analysis
        </h3>
        <div className="space-y-3">
          {Object.entries(result.scores).map(([key, dim]) => {
            const info = dimensionMeta[key] || { label: key, short: "---" };
            return (
              <div key={key} className="text-sm leading-relaxed">
                <span className="font-medium text-stone-300">{info.label}:</span>{" "}
                <span className="text-stone-500">{dim.reasoning}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accent divider */}
      <div className="accent-line" />

      {/* Summary */}
      <div className="animate-fade-in-d3">
        <h3 className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-stone-600 mb-2">
          Summary
        </h3>
        <p className="text-sm text-stone-400 leading-relaxed font-[family-name:var(--font-display)] text-base">
          {result.summary}
        </p>
      </div>

      {/* Recommendation */}
      <div className={`rounded-lg border p-4 ${config.accent} animate-fade-in-d4`}>
        <h3 className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-amber-500/70 mb-2">
          Recommended Action
        </h3>
        <p className="text-sm text-stone-300 leading-relaxed">
          {result.recommendation}
        </p>
      </div>

      {/* Reset */}
      <button
        onClick={onReset}
        className="w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs font-medium text-stone-500 hover:text-stone-300 hover:bg-white/[0.04] transition-all"
      >
        Analyze Another Lead
      </button>
    </div>
  );
}
