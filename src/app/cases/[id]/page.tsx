import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Lightbulb,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
  Wallet,
  XCircle,
} from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { getAllCaseIds, getCaseById } from "@/lib/data";
import {
  formatIsoDate,
  formatMetricName,
  formatMetricValue,
  formatNumber,
  formatObjectiveLabel,
  formatUsd,
} from "@/lib/format";

export async function generateStaticParams() {
  return getAllCaseIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getCaseById(id);
  if (!item) return { title: "Case not found" };
  return {
    title: `${item.id} · ${item.brand}`,
    description: item.question.slice(0, 155),
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getCaseById(id);
  if (!item) notFound();

  const allocPct =
    item.budget > 0 ? Math.min(100, Math.round((item.allocated / item.budget) * 100)) : 0;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/cases"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8FA39B] hover:text-[#34D399] transition-colors"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to all 500 cases
        </Link>
        <Link
          href={`/campaigns/${item.campaignId}`}
          className="text-xs font-medium text-[#34D399] hover:text-[#6EE7B7]"
        >
          View {item.brand} campaign brief →
        </Link>
      </div>

      {/* Header + Status Badges (NO PASS/WARN badges per plan) */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-mono text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
              {item.id}
            </h1>
            <Link
              href={`/campaigns/${item.campaignId}`}
              className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 text-sm font-medium text-[#6EE7B7] hover:bg-emerald-500/20 transition-colors"
            >
              {item.brand}
            </Link>
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-2.5 py-0.5 text-xs text-[#ECFDF5]">
              {formatObjectiveLabel(item.objective)}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8FA39B]">
            <span>
              Cutoff:{" "}
              <span className="font-mono text-[#ECFDF5]">{formatIsoDate(item.asOf)}</span>
            </span>
            <span>
              Deadline:{" "}
              <span className="font-mono text-[#ECFDF5]">
                {formatIsoDate(item.deadline)}
              </span>
            </span>
            <span>
              Budget:{" "}
              <span className="font-mono text-[#ECFDF5]">
                {formatUsd(item.budget, true)}
              </span>
            </span>
            {item.secondaryMetric ? (
              <span>
                Guardrail:{" "}
                <span className="font-mono text-[#6EE7B7]">
                  {formatMetricName(item.secondaryMetric)} {item.secondaryOperator}{" "}
                  {item.secondaryLimit !== null ? `${item.secondaryLimit}%` : "limit"}
                </span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-[#6EE7B7]">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Hard checks ✓
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-[#6EE7B7]">
            <CheckCircle2 className="size-3.5" aria-hidden="true" />
            Optimum ✓
          </span>
          {item.aiPlanned ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-[#ECFDF5]">
              <Sparkles className="size-3.5 text-[#34D399]" aria-hidden="true" />
              AI-planned
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-950/60 px-3 py-1 text-xs font-medium text-[#8FA39B]">
              Deterministic plan
            </span>
          )}
        </div>
      </div>

      {/* Client Request Question */}
      <GlassCard className="p-5" hover={false}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/12 text-[#34D399]">
            <Quote className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#34D399]">
              Client request
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#ECFDF5] sm:text-[15px]">
              {item.question}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Main Split: Allocations + Agent Run Summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Allocations */}
        <GlassCard className="lg:col-span-8" hover={false}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Wallet className="size-4 text-[#34D399]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#ECFDF5]">
                Recommended Allocations
              </h2>
            </div>
            <div className="font-mono text-xs">
              <span className="font-semibold text-[#34D399]">
                {formatUsd(item.allocated, true)}
              </span>{" "}
              <span className="text-[#8FA39B]">allocated · </span>
              <span className="text-[#ECFDF5]">
                {formatUsd(item.unallocated, true)}
              </span>{" "}
              <span className="text-[#8FA39B]">unallocated</span>
            </div>
          </div>

          {/* Allocated vs Unallocated Progress Bar */}
          <div className="mt-3">
            <div className="h-2.5 w-full overflow-hidden rounded-full border border-emerald-500/20 bg-[#050a08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7]"
                style={{ width: `${allocPct}%` }}
              />
            </div>
            <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-[#8FA39B]">
              <span>{allocPct}% deployed</span>
              <span>{100 - allocPct}% held unallocated</span>
            </div>
          </div>

          {item.allocations.length === 0 ? (
            <div className="mt-4 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.03] px-4 py-5 text-center text-sm text-[#8FA39B]">
              No ad placements funded for this request — full budget ({formatUsd(item.unallocated, true)}) kept unallocated.
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-xl border border-emerald-500/15">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-emerald-500/12 bg-emerald-500/[0.04] text-xs font-medium text-[#8FA39B]">
                    <th className="px-4 py-2.5">Ad Variant</th>
                    <th className="px-4 py-2.5">Scope</th>
                    <th className="px-4 py-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-500/10">
                  {item.allocations.map((a, idx) => (
                    <tr key={`${a.adId}-${a.scopeId}-${idx}`}>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-[#6EE7B7]">
                        {a.adId}
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-[#ECFDF5]">{a.scopeLabel}</p>
                        <p className="font-mono text-[11px] text-[#8FA39B]">{a.scopeId}</p>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-sm font-semibold text-[#34D399]">
                        {formatUsd(a.amount, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </GlassCard>

        {/* Agent Run Summary Card (NO step-by-step timeline) */}
        <GlassCard className="flex flex-col justify-between lg:col-span-4" hover={false}>
          <div>
            <div className="flex items-center gap-2">
              <Cpu className="size-4 text-[#34D399]" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-[#ECFDF5]">Agent Run Summary</h2>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
                <dt className="text-[#8FA39B]">Execution</dt>
                <dd className="font-mono text-[#ECFDF5]">{item.trace.model}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
                <dt className="text-[#8FA39B]">Turns</dt>
                <dd className="font-mono text-[#ECFDF5]">{item.trace.turns}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
                <dt className="text-[#8FA39B]">Tool calls</dt>
                <dd className="font-mono text-[#ECFDF5]">{item.trace.toolCalls}</dd>
              </div>
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
                <dt className="text-[#8FA39B]">Total tokens</dt>
                <dd className="font-mono text-[#34D399]">
                  {formatNumber(item.trace.tokens)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#8FA39B]">Duration</dt>
                <dd className="font-mono text-[#ECFDF5]">{item.trace.seconds}s</dd>
              </div>
            </dl>
          </div>

          <div className="mt-4 border-t border-emerald-500/12 pt-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#8FA39B]">
              Tools used
            </p>
            {item.trace.uniqueTools.length === 0 ? (
              <p className="mt-1.5 text-xs text-[#8FA39B]">
                Solved directly by deterministic engine.
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.trace.uniqueTools.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-[#6EE7B7]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Decision Metrics */}
      <GlassCard hover={false}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="size-4 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#ECFDF5]">
              Decision Metrics ({item.metrics.length})
            </h2>
          </div>
        </div>

        {item.metrics.length === 0 ? (
          <p className="mt-3 text-sm text-[#8FA39B]">None for this request.</p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {item.metrics.map((m, idx) => {
              const scopeId =
                typeof m.scope === "string"
                  ? m.scope
                  : m.scope?.scope_id ?? "—";
              const p = m.primary;
              const s = m.secondary;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-500/15 bg-[#060e0b]/85 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/10 pb-2">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="font-semibold text-[#6EE7B7]">
                        {m.ad_variant_id ?? "ad"}
                      </span>
                      <span className="text-[#8FA39B]">@</span>
                      <span className="text-[#ECFDF5]">{scopeId}</span>
                    </div>
                    {m.spend_usd !== undefined && m.spend_usd !== null ? (
                      <span className="font-mono text-[11px] text-[#8FA39B]">
                        Spend {formatUsd(m.spend_usd, true)}
                        {m.qualifying_outcomes !== undefined &&
                        m.qualifying_outcomes !== null
                          ? ` · ${formatNumber(m.qualifying_outcomes)} outcomes`
                          : ""}
                      </span>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {/* Primary */}
                    <div className="rounded-lg border border-emerald-500/12 bg-emerald-500/[0.03] p-2.5">
                      <p className="text-[11px] capitalize text-[#8FA39B]">
                        Primary · {formatMetricName(p?.name)}
                      </p>
                      <p className="mt-1 font-mono text-base font-semibold text-[#ECFDF5]">
                        {formatMetricValue(p?.value, p?.unit)}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase text-[#34D399]">
                        {p?.status ?? "—"}
                      </p>
                    </div>

                    {/* Secondary */}
                    <div className="rounded-lg border border-emerald-500/12 bg-emerald-500/[0.03] p-2.5">
                      <div className="flex items-center justify-between gap-1">
                        <p className="truncate text-[11px] capitalize text-[#8FA39B]">
                          {formatMetricName(s?.name)}
                        </p>
                        {s?.meets_limit === true ? (
                          <CheckCircle2
                            className="size-3.5 shrink-0 text-[#34D399]"
                            aria-label="Meets secondary limit"
                          />
                        ) : s?.meets_limit === false ? (
                          <XCircle
                            className="size-3.5 shrink-0 text-[#F87171]"
                            aria-label="Fails secondary limit"
                          />
                        ) : null}
                      </div>
                      <p className="mt-1 font-mono text-base font-semibold text-[#ECFDF5]">
                        {formatMetricValue(s?.value, s?.unit)}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#8FA39B]">
                        Limit {s?.operator ?? ""} {s?.limit !== null && s?.limit !== undefined ? `${s.limit}%` : "—"} ·{" "}
                        <span className="uppercase">{s?.status ?? "—"}</span>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      {/* Rationale */}
      <GlassCard hover={false}>
        <h2 className="text-sm font-semibold text-[#ECFDF5]">Rationale</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#D1FAE5]/90">
          {item.rationale || "No rationale provided."}
        </p>
      </GlassCard>

      {/* Creative Recommendations & Comparisons */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GlassCard hover={false}>
          <div className="flex items-center gap-2">
            <Lightbulb className="size-4 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#ECFDF5]">
              Creative Recommendations ({item.creative.length})
            </h2>
          </div>

          {item.creative.length === 0 ? (
            <p className="mt-3 text-sm text-[#8FA39B]">None for this request.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {item.creative.map((cr, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.03] p-3.5 text-xs space-y-1.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[#6EE7B7]">
                      {cr.ad_variant_id ?? "New concept"}
                    </span>
                    {cr.element ? (
                      <span className="font-medium text-[#ECFDF5]">{cr.element}</span>
                    ) : null}
                    {cr.reference ? (
                      <span className="font-mono text-[#8FA39B]">
                        ref: {cr.reference}
                      </span>
                    ) : null}
                  </div>
                  {cr.proposed_change ? (
                    <p className="text-sm leading-relaxed text-[#ECFDF5]/90">
                      {cr.proposed_change}
                    </p>
                  ) : null}
                  {cr.reason ? (
                    <p className="text-[#8FA39B] leading-relaxed">{cr.reason}</p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center gap-2">
            <FlaskConical className="size-4 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#ECFDF5]">
              A/B Comparisons ({item.comparisons.length})
            </h2>
          </div>

          {item.comparisons.length === 0 ? (
            <p className="mt-3 text-sm text-[#8FA39B]">None for this request.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {item.comparisons.map((cmp, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.03] p-3.5 text-xs space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono uppercase text-[10px] font-semibold text-[#6EE7B7]">
                      {cmp.status ?? "comparison"}
                    </span>
                    {cmp.comparison_id ? (
                      <span className="font-mono text-[#8FA39B]">
                        {cmp.comparison_id}
                      </span>
                    ) : null}
                  </div>

                  {cmp.arms && cmp.arms.length > 0 ? (
                    <p className="text-[#8FA39B]">
                      <span className="font-medium text-[#ECFDF5]">Arms:</span>{" "}
                      {cmp.arms.join(" vs ")}
                    </p>
                  ) : null}

                  {cmp.varied && cmp.varied.length > 0 ? (
                    <p className="text-[#8FA39B]">
                      <span className="font-medium text-[#ECFDF5]">Varied:</span>{" "}
                      {cmp.varied.join("; ")}
                    </p>
                  ) : null}

                  {cmp.held_fixed && cmp.held_fixed.length > 0 ? (
                    <p className="text-[#8FA39B]">
                      <span className="font-medium text-[#ECFDF5]">Held fixed:</span>{" "}
                      {cmp.held_fixed.join("; ")}
                    </p>
                  ) : null}

                  {cmp.finding ? (
                    <p className="leading-relaxed text-[#ECFDF5]/90">
                      <span className="font-medium text-[#34D399]">Finding:</span>{" "}
                      {cmp.finding}
                    </p>
                  ) : null}

                  {cmp.decision_rule ? (
                    <p className="leading-relaxed text-[#ECFDF5]/90">
                      <span className="font-medium text-[#34D399]">Decision rule:</span>{" "}
                      {cmp.decision_rule}
                    </p>
                  ) : null}

                  {cmp.estimated_cost_usd !== undefined &&
                  cmp.estimated_cost_usd !== null ? (
                    <p className="font-mono text-[11px] text-[#6EE7B7]">
                      Est. test cost: {formatUsd(cmp.estimated_cost_usd, true)}
                      {cmp.available_for_test_usd !== undefined &&
                      cmp.available_for_test_usd !== null
                        ? ` / ${formatUsd(cmp.available_for_test_usd, true)} available`
                        : ""}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Evidence References */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-2">
          <BookOpen className="size-4 text-[#34D399]" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[#ECFDF5]">
            Evidence References ({item.evidence.length})
          </h2>
        </div>

        {item.evidence.length === 0 ? (
          <p className="mt-3 text-sm text-[#8FA39B]">None for this request.</p>
        ) : (
          <ul className="mt-3 divide-y divide-emerald-500/10">
            {item.evidence.map((ev, idx) => (
              <li
                key={idx}
                className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="shrink-0 font-mono text-xs font-semibold text-[#34D399] sm:w-44">
                  {ev.source_id ?? "source"}
                </span>
                <span className="text-xs leading-relaxed text-[#8FA39B]">
                  {ev.detail ?? "—"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
