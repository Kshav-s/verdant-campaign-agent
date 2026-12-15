import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { DeltaPill } from "@/components/stat-number";
import { campaigns, stats } from "@/lib/data";
import { formatUsd } from "@/lib/format";

export const metadata: Metadata = {
  title: "Campaigns",
  description:
    "Browse all 30 client campaigns evaluated by Verdant across 500 budget allocation requests.",
};

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34D399]">
            <FolderKanban className="size-3.5" aria-hidden="true" />
            <span>Client archive</span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
            30 Client Campaigns
          </h1>
          <p className="mt-1 text-sm text-[#8FA39B]">
            Shared campaign briefs, success criteria, and budget utilization across{" "}
            {stats.totals.requests} scored requests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DeltaPill>
            {formatUsd(stats.totals.totalAllocated)} allocated
          </DeltaPill>
          <DeltaPill tone="muted">
            {formatUsd(stats.totals.totalBudget)} total budget
          </DeltaPill>
        </div>
      </div>

      {/* 30 Glass Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {campaigns.map((camp, idx) => {
          const pct =
            camp.totalBudget > 0
              ? Math.round((camp.totalAllocated / camp.totalBudget) * 100)
              : 0;
          return (
            <Link
              key={camp.id}
              href={`/campaigns/${camp.id}`}
              className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <GlassCard
                delay={Math.min(idx * 0.015, 0.3)}
                className="flex h-full flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/20 to-emerald-950/60 font-mono text-base font-semibold text-[#6EE7B7] shadow-[inset_0_1px_0_rgba(110,231,183,0.25)]">
                        {camp.brand.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-[#ECFDF5] group-hover:text-[#6EE7B7] transition-colors">
                          {camp.brand}
                        </h2>
                        <span className="font-mono text-[11px] text-[#8FA39B]">
                          {camp.id}
                        </span>
                      </div>
                    </div>

                    <DeltaPill tone="muted" className="shrink-0">
                      {camp.caseCount} {camp.caseCount === 1 ? "case" : "cases"}
                    </DeltaPill>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#8FA39B]">
                    {camp.title}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-emerald-500/12 pt-3.5">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-[#8FA39B]">Allocated</span>
                    <span className="font-mono text-[#ECFDF5]">
                      <span className="font-semibold text-[#34D399]">
                        {formatUsd(camp.totalAllocated)}
                      </span>{" "}
                      <span className="text-[#8FA39B]">
                        / {formatUsd(camp.totalBudget)}
                      </span>
                    </span>
                  </div>

                  {/* Allocated % bar */}
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-500/12">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#6EE7B7]"
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-0.5 text-[11px] text-[#8FA39B]">
                    <span className="font-mono">{pct}% deployed</span>
                    <span className="inline-flex items-center gap-1 text-[#34D399] group-hover:translate-x-0.5 transition-transform">
                      Brief & cases
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
