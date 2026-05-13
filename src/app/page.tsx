"use client";

import { useState } from "react";
import LeadForm from "@/components/LeadForm";
import QualificationResult from "@/components/QualificationResult";

export default function Home() {
  const [runId, setRunId] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: {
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
  }) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to start analysis");
      }

      const result = await response.json();
      setRunId(result.runId);
      setAccessToken(result.publicAccessToken);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setRunId(null);
    setAccessToken(null);
    setError(null);
  };

  return (
    <div className="noise flex flex-col flex-1 min-h-screen dot-grid">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      {/* Header */}
      <header className="w-full border-b border-white/[0.04]">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-sm border border-amber-500/30 bg-amber-500/10 flex items-center justify-center">
              <svg
                className="h-3.5 w-3.5 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
                />
              </svg>
            </div>
            <span className="font-[family-name:var(--font-display)] text-lg text-stone-200 tracking-wide">
              Lead Qualifier
            </span>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-widest uppercase text-stone-600">
            AI-Powered
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-10 sm:py-16 relative ambient-glow">
        {/* Hero — only on form view */}
        {!runId && (
          <div className="text-center mb-10 animate-fade-in relative z-10">
            <p className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.3em] uppercase text-amber-500/70 mb-3">
              Intelligent Lead Scoring
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-stone-100 leading-tight">
              Qualify your leads
              <br />
              <span className="text-amber-400">in seconds</span>
            </h1>
            <p className="mt-4 text-sm text-stone-500 max-w-md mx-auto leading-relaxed">
              Enter lead details below. Our AI analyzes budget, authority, need,
              timeline, and company fit — returning a scored qualification instantly.
            </p>
          </div>
        )}

        {/* Card */}
        <div className="w-full max-w-2xl relative z-10">
          {error && (
            <div className="mb-5 surface-raised rounded-lg px-4 py-3 text-sm text-amber-300/90 flex items-center gap-2.5 animate-fade-in border-amber-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              {error}
            </div>
          )}

          <div className="surface rounded-xl overflow-hidden">
            {/* Card top accent */}
            <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

            <div className="p-6 sm:p-8">
              {runId && accessToken ? (
                <QualificationResult
                  runId={runId}
                  accessToken={accessToken}
                  onReset={handleReset}
                />
              ) : (
                <LeadForm onSubmit={handleSubmit} isLoading={isLoading} />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        {!runId && (
          <div className="mt-8 flex items-center gap-4 text-[11px] text-stone-700 animate-fade-in-d3">
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse-warm" />
              Model online
            </span>
            <span className="text-stone-800">|</span>
            <span>Claude Sonnet</span>
            <span className="text-stone-800">|</span>
            <span>~10s analysis</span>
          </div>
        )}
      </main>
    </div>
  );
}
