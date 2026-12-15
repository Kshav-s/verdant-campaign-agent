import type { Metadata } from "next";
import { FileSpreadsheet } from "lucide-react";
import { CasesTable } from "@/components/cases-table";
import { DeltaPill } from "@/components/stat-number";
import { campaigns, casesIndex, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Cases",
  description:
    "Search, sort, and filter all 500 campaign budget decisions made by Verdant.",
};

export default function CasesPage() {
  const brands = campaigns.map((c) => c.brand);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34D399]">
            <FileSpreadsheet className="size-3.5" aria-hidden="true" />
            <span>Decision explorer</span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
            500 Budget Decisions
          </h1>
          <p className="mt-1 text-sm text-[#8FA39B]">
            Inspect allocations, supporting metrics, creative notes, A/B comparisons,
            and rationale for every scored request.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DeltaPill>500/500 Hard checks ✓</DeltaPill>
          <DeltaPill tone="muted">{stats.aiPlanned} AI-planned</DeltaPill>
        </div>
      </div>

      <CasesTable cases={casesIndex} brands={brands} />
    </div>
  );
}
