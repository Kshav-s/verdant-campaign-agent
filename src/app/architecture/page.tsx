import type { Metadata } from "next";
import { CheckCircle2, Cpu, Lock, ShieldCheck, Wrench } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { GlassCard } from "@/components/glass-card";
import { DeltaPill } from "@/components/stat-number";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "How Verdant combines Directive → Orchestration → Execution with the PTMRO loop, deterministic tools, row-level security, and independent evaluation.",
};

const TOOLS = [
  {
    name: "get_case_overview",
    desc: "Loads the campaign brief, eligible scopes, pooled metrics per ad/scope pair, and the deterministic engine's baseline proposal.",
  },
  {
    name: "get_records",
    desc: "Retrieves raw delivery, outcome, secondary, or ad-limit records by exact ID within the client's cutoff view.",
  },
  {
    name: "get_ab_tests",
    desc: "Returns completed A/B comparisons visible at cutoff with pooled arm-level performance and guardrail compliance.",
  },
  {
    name: "inspect_creative",
    desc: "Provides ad copy alongside visual image/video frames at segment timestamps and segment-level engagement counts.",
  },
  {
    name: "list_peer_evidence",
    desc: "Surfaces anonymized peer benchmark records for comparability checks when a request asks about peer context.",
  },
  {
    name: "compute",
    desc: "Runs deterministic arithmetic for budget headroom, test-cost feasibility, and contribution margins without mental math.",
  },
  {
    name: "adjust_allocation",
    desc: "Applies question-specific constraints—creative exclusions, minimum outcomes, shared caps, or per-unit contributions—through the exact solver.",
  },
  {
    name: "submit_plan",
    desc: "Submits the structured plan to the validation gate for hard-constraint checking and final serialization.",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34D399]">
            <Cpu className="size-3.5" aria-hidden="true" />
            <span>System Design</span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#ECFDF5] sm:text-3xl">
            DOE + PTMRO Architecture
          </h1>
          <p className="mt-1 text-sm text-[#8FA39B]">
            LLM reasoning handles planning, creative interpretation, and judgment while
            deterministic tools own every lookup, calculation, and hard constraint.
          </p>
        </div>

        <DeltaPill>Deterministic tools · Zero leaked secrets</DeltaPill>
      </div>

      {/* Interactive Clickable Diagram */}
      <ArchitectureDiagram />

      {/* Tool Suite */}
      <GlassCard className="p-5 sm:p-6" hover={false}>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
            <Wrench className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#ECFDF5]">
              Deterministic Tool Suite (8 tools)
            </h2>
            <p className="text-xs text-[#8FA39B]">
              Every number and citation in a plan traces back to one of these scoped tools
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="rounded-xl border border-emerald-500/14 bg-[#060e0b]/80 p-3.5"
            >
              <p className="font-mono text-xs font-semibold text-[#6EE7B7]">
                {tool.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#8FA39B]">
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Security & Evaluator Short Sections */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GlassCard className="p-5 sm:p-6" hover={false}>
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
              <Lock className="size-4" aria-hidden="true" />
            </span>
            <h2 className="text-base font-semibold text-[#ECFDF5]">Security Model</h2>
          </div>

          <ul className="mt-4 space-y-3 text-sm text-[#8FA39B]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">Row-level security:</strong> Every
                database query runs through a scoped <code className="font-mono text-xs text-[#6EE7B7]">CaseView</code> bound
                to one client request, campaign, and reporting cutoff—denying cross-tenant
                or future records by default.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">Secrets isolation:</strong> API keys
                stay strictly in local environment files, excluded from version control,
                traces, and static web bundles.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">Dependency audit:</strong> Automated
                checks verify every pinned requirement exists at its exact version and no
                unaudited packages are imported.
              </span>
            </li>
          </ul>
        </GlassCard>

        <GlassCard className="p-5 sm:p-6" hover={false}>
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-[#34D399]">
              <ShieldCheck className="size-4" aria-hidden="true" />
            </span>
            <h2 className="text-base font-semibold text-[#ECFDF5]">
              Independent Evaluator
            </h2>
          </div>

          <ul className="mt-4 space-y-3 text-sm text-[#8FA39B]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">Hard checks:</strong> Independently
                re-derived from raw tables—verifying schema, budget reconciliation,
                eligibility, scope caps, ad limits, confirmed primaries, passing secondary
                guardrails, and cutoff-valid citations.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">Trace audit:</strong> Audits tool
                coverage, ensures creative claims follow inspection, checks numeric
                grounding against tool outputs, and compares allocations to an independent
                optimum solver.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#ECFDF5]">LLM judge:</strong> Scores evidence
                retrieval, reasoning quality, and decision alignment on a 0–2 rubric,
                validated against the 37 worked sample plans.
              </span>
            </li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
