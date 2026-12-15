import type { Metadata } from "next";
import { Activity, CheckCircle2, Coins, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { DeltaPill, StatNumber } from "@/components/stat-number";
import { stats } from "@/lib/data";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Evaluation",
  description:
    "Evaluator verification summary, PASS/WARN/FAIL breakdown, and token usage & cost report across all 500 campaign budget requests.",
};

export default function EvaluationPage() {
  const ev = stats.evaluation;
  const usage = stats.usage;
  const totalVerdicts = ev.pass + ev.warn + ev.fail || 500;
  const passPct = (ev.pass / totalVerdicts) * 100;
  const warnPct = (ev.warn / totalVerdicts) * 100;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34D399]">
            <Activity className="size-3.5" aria-hidden="true" />
            <span>Verification & Cost</span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
            Evaluation Summary
          </h1>
          <p className="mt-1 text-sm text-[#8FA39B]">
            Deterministic hard-check verification, optimum allocation matching, and full
            token accounting for the 500-request run.
          </p>
        </div>

        <DeltaPill>
          <CheckCircle2 className="size-3" aria-hidden="true" />
          0 hard failures across 500 cases
        </DeltaPill>
      </div>

      {/* 5 Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <GlassCard delay={0.02} className="p-4">
          <p className="text-xs text-[#8FA39B]">Scored requests</p>
          <div className="mt-2">
            <StatNumber value={stats.totals.requests} className="text-3xl font-semibold" />
          </div>
          <p className="mt-1.5 text-xs text-[#8FA39B]">Across 30 campaigns</p>
        </GlassCard>

        <GlassCard delay={0.05} className="p-4">
          <p className="text-xs text-[#8FA39B]">Hard checks passed</p>
          <div className="mt-2 flex items-center gap-2">
            <StatNumber
              value={ev.hardChecksRate}
              suffix="%"
              className="text-3xl font-semibold"
            />
            <DeltaPill>500/500</DeltaPill>
          </div>
          <p className="mt-1.5 text-xs text-[#8FA39B]">Schema, caps, limits & RLS</p>
        </GlassCard>

        <GlassCard delay={0.08} className="p-4">
          <p className="text-xs text-[#8FA39B]">Optimum match</p>
          <div className="mt-2 flex items-center gap-2">
            <StatNumber
              value={ev.optimumRate}
              suffix="%"
              className="text-3xl font-semibold"
            />
            <DeltaPill>500/500</DeltaPill>
          </div>
          <p className="mt-1.5 text-xs text-[#8FA39B]">Independent solver agreement</p>
        </GlassCard>

        <GlassCard delay={0.11} className="p-4">
          <p className="text-xs text-[#8FA39B]">Failed cases</p>
          <div className="mt-2 flex items-center gap-2">
            <StatNumber value={ev.fail} className="text-3xl font-semibold" />
            <DeltaPill>0 FAIL</DeltaPill>
          </div>
          <p className="mt-1.5 text-xs text-[#8FA39B]">Zero constraint violations</p>
        </GlassCard>

        <GlassCard delay={0.14} className="p-4">
          <p className="text-xs text-[#8FA39B]">AI-planned cases</p>
          <div className="mt-2 flex items-center gap-2">
            <StatNumber value={ev.llmPlanned} className="text-3xl font-semibold" />
            <DeltaPill tone="muted">16.4%</DeltaPill>
          </div>
          <p className="mt-1.5 text-xs text-[#8FA39B]">418 deterministic engine</p>
        </GlassCard>
      </div>

      {/* PASS / WARN / FAIL Segmented Bar */}
      <GlassCard delay={0.16} className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
              <ShieldCheck className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#ECFDF5]">
                Verdict Distribution
              </h2>
              <p className="text-xs text-[#8FA39B]">
                Independent evaluation across all {totalVerdicts} cases
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[#6EE7B7]">
              <span className="size-2 rounded-full bg-[#34D399]" />
              PASS {ev.pass}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-950/70 px-3 py-1 text-[#A7F3D0]">
              <span className="size-2 rounded-full bg-[#065F46]" />
              WARN {ev.warn}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/[0.04] px-3 py-1 text-[#8FA39B]">
              <span className="size-2 rounded-full bg-[#F87171]/60" />
              FAIL {ev.fail}
            </span>
          </div>
        </div>

        {/* Segmented horizontal bar */}
        <div
          className="mt-5 flex h-4 w-full overflow-hidden rounded-full border border-emerald-500/20 bg-[#050a08] p-0.5 gap-1"
          role="img"
          aria-label={`Verdicts: ${ev.pass} PASS, ${ev.warn} WARN, ${ev.fail} FAIL`}
        >
          <div
            className="h-full rounded-l-full bg-gradient-to-r from-[#10B981] to-[#34D399] shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            style={{ width: `${passPct}%` }}
          />
          <div
            className="h-full rounded-r-full bg-[#065F46]/90"
            style={{ width: `${warnPct}%` }}
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#8FA39B]">
          WARN mostly marks the 418 cases written by the deterministic engine after the
          free-tier quota ran out; all still pass every hard check.
        </p>
      </GlassCard>

      {/* Token & Cost Table + Per-request averages */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <GlassCard delay={0.2} className="p-0 overflow-hidden lg:col-span-8" hover={false}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/15 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
                <Cpu className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#ECFDF5]">
                  Token Usage & Cost Breakdown
                </h2>
                <p className="text-xs text-[#8FA39B]">
                  {usage.provider} · {usage.billing}
                </p>
              </div>
            </div>
            <DeltaPill>$0.00 total</DeltaPill>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-emerald-500/12 bg-emerald-500/[0.03] text-xs font-medium text-[#8FA39B]">
                  <th className="px-5 py-3">Role</th>
                  <th className="px-4 py-3">Model</th>
                  <th className="px-4 py-3 text-right">Calls</th>
                  <th className="px-4 py-3 text-right">Input</th>
                  <th className="px-4 py-3 text-right">Cache read</th>
                  <th className="px-4 py-3 text-right">Output</th>
                  <th className="px-4 py-3 text-right">Total tokens</th>
                  <th className="px-5 py-3 text-right">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-500/10 font-mono text-xs">
                {usage.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-emerald-500/[0.04]">
                    <td className="px-5 py-3.5 font-sans font-medium capitalize text-[#ECFDF5]">
                      {row.role}
                    </td>
                    <td className="px-4 py-3.5 text-[#6EE7B7]">{row.model}</td>
                    <td className="px-4 py-3.5 text-right text-[#ECFDF5]">
                      {formatNumber(row.calls)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#8FA39B]">
                      {formatNumber(row.inputTokens)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#34D399]">
                      {formatNumber(row.cacheReadTokens)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#8FA39B]">
                      {formatNumber(row.outputTokens)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-[#ECFDF5]">
                      {formatNumber(row.totalTokens)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-[#34D399]">
                      ${row.costUsd.toFixed(2)}
                    </td>
                  </tr>
                ))}

                <tr className="bg-emerald-500/[0.06] font-semibold">
                  <td className="px-5 py-3.5 font-sans text-[#ECFDF5]">Total</td>
                  <td className="px-4 py-3.5 text-[#8FA39B]">All models</td>
                  <td className="px-4 py-3.5 text-right text-[#ECFDF5]">
                    {formatNumber(usage.totals.calls)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#ECFDF5]">
                    {formatNumber(usage.totals.inputTokens)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#34D399]">
                    {formatNumber(usage.totals.cacheReadTokens)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#ECFDF5]">
                    {formatNumber(usage.totals.outputTokens)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#6EE7B7]">
                    {formatNumber(usage.totals.totalTokens)}
                  </td>
                  <td className="px-5 py-3.5 text-right text-[#6EE7B7]">
                    ${usage.totals.costUsd.toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard delay={0.24} className="flex flex-col justify-between lg:col-span-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
                <Coins className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-[#ECFDF5]">
                  Per-Request Averages
                </h2>
                <p className="text-xs text-[#8FA39B]">Averaged across 500 requests</p>
              </div>
            </div>

            <dl className="mt-5 space-y-3.5">
              <div className="flex items-center justify-between rounded-xl border border-emerald-500/12 bg-emerald-500/[0.03] px-4 py-3">
                <dt className="text-xs text-[#8FA39B]">Calls / request</dt>
                <dd className="font-mono text-base font-semibold text-[#ECFDF5]">
                  {usage.callsPerRequest.toFixed(2)}
                </dd>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-emerald-500/12 bg-emerald-500/[0.03] px-4 py-3">
                <dt className="text-xs text-[#8FA39B]">Tokens / request</dt>
                <dd className="font-mono text-base font-semibold text-[#34D399]">
                  {formatNumber(usage.tokensPerRequest)}
                </dd>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-emerald-500/12 bg-emerald-500/[0.03] px-4 py-3">
                <dt className="text-xs text-[#8FA39B]">Est. cost / request</dt>
                <dd className="font-mono text-base font-semibold text-[#6EE7B7]">
                  ${usage.costPerRequestUsd.toFixed(4)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-3 text-xs text-[#8FA39B]">
            <Sparkles className="mt-0.5 size-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span>
              Implicit prompt caching served{" "}
              <span className="font-mono text-[#6EE7B7]">
                {Math.round(
                  (usage.totals.cacheReadTokens / usage.totals.totalTokens) * 100
                )}
                %
              </span>{" "}
              of total tokens, keeping latency and token overhead low.
            </span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
