import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Target, Wallet } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { DeltaPill } from "@/components/stat-number";
import {
  getAllCampaignIds,
  getCampaignById,
  getCasesForCampaign,
} from "@/lib/data";
import {
  formatIsoDate,
  formatObjectiveLabel,
  formatUsd,
} from "@/lib/format";

export async function generateStaticParams() {
  return getAllCampaignIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const camp = getCampaignById(id);
  if (!camp) return { title: "Campaign not found" };
  return {
    title: `${camp.brand} (${camp.id})`,
    description: `${camp.brand}: ${camp.title}`,
  };
}

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const camp = getCampaignById(id);
  if (!camp) notFound();

  const campCases = getCasesForCampaign(camp.id);
  const pct =
    camp.totalBudget > 0
      ? Math.round((camp.totalAllocated / camp.totalBudget) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8FA39B] hover:text-[#34D399] transition-colors"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Back to all 30 campaigns
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 to-emerald-950/60 font-mono text-xl font-semibold text-[#6EE7B7]">
            {camp.brand.charAt(0).toUpperCase()}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
                {camp.brand}
              </h1>
              <span className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-[#6EE7B7]">
                {camp.id}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#8FA39B]">{camp.title}</p>
          </div>
        </div>

        <DeltaPill>{pct}% budget allocated</DeltaPill>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="p-4">
          <p className="text-xs text-[#8FA39B]">Scored requests</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#ECFDF5]">
            {camp.caseCount}
          </p>
          <p className="mt-1 text-xs text-[#8FA39B]">
            {camp.aiPlannedCount} AI-planned · {camp.caseCount - camp.aiPlannedCount}{" "}
            deterministic
          </p>
        </GlassCard>

        <GlassCard className="p-4">
          <p className="text-xs text-[#8FA39B]">Total request budget</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#ECFDF5]">
            {formatUsd(camp.totalBudget)}
          </p>
          <p className="mt-1 text-xs text-[#8FA39B]">Across all {camp.caseCount} cutoffs</p>
        </GlassCard>

        <GlassCard className="p-4">
          <p className="text-xs text-[#8FA39B]">Total allocated</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-[#34D399]">
            {formatUsd(camp.totalAllocated)}
          </p>
          <p className="mt-1 text-xs text-[#8FA39B]">
            {formatUsd(Math.max(0, camp.totalBudget - camp.totalAllocated))} unallocated
          </p>
        </GlassCard>
      </div>

      {/* Brief Sections */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <h2 className="text-sm font-semibold text-[#ECFDF5]">
            What the campaign is about
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#8FA39B]">
            {camp.about || "No overview provided in campaign brief."}
          </p>
        </GlassCard>

        <GlassCard className="lg:col-span-1">
          <div className="flex items-center gap-2">
            <Target className="size-4 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#ECFDF5]">Success criteria</h2>
          </div>
          <dl className="mt-3 space-y-2.5 text-sm">
            {camp.criteria.map((item, i) => (
              <div key={i}>
                <dt className="text-xs font-medium uppercase tracking-wider text-[#6EE7B7]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-[#8FA39B] leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>

        <GlassCard className="lg:col-span-1">
          <div className="flex items-center gap-2">
            <Wallet className="size-4 text-[#34D399]" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-[#ECFDF5]">Budget & deadline</h2>
          </div>
          <dl className="mt-3 space-y-2.5 text-sm">
            {camp.budget.map((item, i) => (
              <div key={i}>
                <dt className="text-xs font-medium uppercase tracking-wider text-[#6EE7B7]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-[#8FA39B] leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>

      {/* Campaign Cases Table */}
      <GlassCard className="p-0 overflow-hidden" hover={false}>
        <div className="flex items-center justify-between border-b border-emerald-500/15 px-5 py-4">
          <h2 className="text-sm font-semibold text-[#ECFDF5]">
            Campaign decisions ({campCases.length})
          </h2>
          <span className="text-xs text-[#8FA39B]">
            100% hard checks · 100% optimum match
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-emerald-500/12 bg-emerald-500/[0.03] text-xs font-medium text-[#8FA39B]">
                <th className="px-5 py-3">Case</th>
                <th className="px-4 py-3">Objective</th>
                <th className="px-4 py-3">As of</th>
                <th className="px-4 py-3 text-right">Budget</th>
                <th className="px-4 py-3 text-right">Allocated</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-5 py-3 text-right">Open</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-500/10">
              {campCases.map((c) => (
                <tr
                  key={c.id}
                  className="transition-colors hover:bg-emerald-500/[0.05]"
                >
                  <td className="px-5 py-3 font-mono text-xs font-semibold text-[#34D399]">
                    <Link href={`/cases/${c.id}`} className="hover:underline">
                      {c.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-[#ECFDF5]">
                      {formatObjectiveLabel(c.objective)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#8FA39B]">
                    {formatIsoDate(c.asOf)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-[#ECFDF5]">
                    {formatUsd(c.budget)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs font-medium text-[#34D399]">
                    {formatUsd(c.allocated)}
                  </td>
                  <td className="px-4 py-3">
                    {c.aiPlanned ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6EE7B7]">
                        <Sparkles className="size-3" aria-hidden="true" />
                        AI-planned
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/15 bg-emerald-950/60 px-2.5 py-0.5 text-[11px] text-[#8FA39B]">
                        <CheckCircle2 className="size-3" aria-hidden="true" />
                        Deterministic
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/cases/${c.id}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:text-[#6EE7B7]"
                    >
                      Inspect
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
