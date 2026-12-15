"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Database,
  FileText,
  Layers,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  group: "DOE Layer" | "PTMRO Stage";
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
}

const DOE_NODES: ArchNode[] = [
  {
    id: "directive",
    group: "DOE Layer",
    title: "Directive",
    subtitle: "Markdown rules · SOP · System prompt · Learnings",
    summary:
      "Plain-text markdown directives define the agent's operating policy, campaign domain rules, input/output contracts, and accumulated learnings. The system prompt is loaded directly from this layer at runtime so policy updates never require rewriting orchestration code.",
    highlights: [
      "Domain rules injected directly into the runtime prompt",
      "Strict cutoff & test-pricing accounting rules",
      "Reviewer and documenter operating guidelines",
    ],
  },
  {
    id: "orchestration",
    group: "DOE Layer",
    title: "Orchestration",
    subtitle: "Runner loop · Gemini client · Pacing & traces",
    summary:
      "The orchestration layer drives the per-case agent loop using the Google GenAI SDK with free-tier rate pacing, retries, and implicit prompt caching. It tracks token consumption per call and writes structured traces and resumable checkpoints for every case.",
    highlights: [
      "Gemini 3.5 Flash-Lite with multimodal vision support",
      "RPM/TPM/RPD rate pacing and automatic backoff",
      "Resumable checkpointing and deterministic fallback under quota limits",
    ],
  },
  {
    id: "execution",
    group: "DOE Layer",
    title: "Execution",
    subtitle: "RLS data loader · Metrics engine · Tools · Validation gate",
    summary:
      "All table lookups, metric calculations, spend caps, and schema checks happen in deterministic Python code. A row-level security view scopes every read to a single client request and reporting cutoff, while the validation gate blocks any invalid plan before it can be finalized.",
    highlights: [
      "CaseView enforces tenant and cutoff isolation by default",
      "Independent allocation solver guarantees budget & guardrail compliance",
      "Deterministic validation rejects hard-constraint violations",
    ],
  },
];

const PTMRO_NODES: ArchNode[] = [
  {
    id: "plan",
    group: "PTMRO Stage",
    title: "Plan",
    subtitle: "Restate objective & traps",
    summary:
      "Before issuing tool calls, the agent identifies the client's primary objective, secondary guardrail limit, reporting cutoff, and potential pitfalls such as pending results, indivisible bookings, or placement exclusions.",
    highlights: ["Identifies objective & secondary limit", "Flags cutoff and booking constraints"],
  },
  {
    id: "tools",
    group: "PTMRO Stage",
    title: "Tools",
    subtitle: "Deterministic evidence & math",
    summary:
      "The model calls typed deterministic tools to fetch the campaign brief, pooled metrics, raw records, completed A/B comparisons, peer benchmarks, and creative frames. Every number comes from tool outputs rather than mental arithmetic.",
    highlights: ["8 scoped deterministic tools", "Vision inspection of creatives on demand"],
  },
  {
    id: "memory",
    group: "PTMRO Stage",
    title: "Memory",
    subtitle: "Working, persistent & episodic",
    summary:
      "Working memory tracks the active conversation and every source ID returned by tools in the session. Persistent domain rules anchor every run, while episodic traces preserve decisions and token accounting across all 500 cases.",
    highlights: ["Tracks verified source IDs per session", "Prevents uncited or leaked references"],
  },
  {
    id: "reflection",
    group: "PTMRO Stage",
    title: "Reflection",
    subtitle: "Validation gate & self-check",
    summary:
      "Submitted plans pass through a hard-constraint validation gate that checks budget reconciliation, eligibility, spend caps, and secondary limits. Hard errors are returned immediately for correction, followed by a soft-warning reflection pass.",
    highlights: ["Blocks invalid allocations before submission", "Re-verifies constraints and test pricing"],
  },
  {
    id: "output",
    group: "PTMRO Stage",
    title: "Output",
    subtitle: "Verified plan & audit trace",
    summary:
      "Once validated, the writer emits the final structured plan—allocations, decision metrics, creative recommendations, A/B comparisons, citations, and rationale—alongside a compact trace summary for independent evaluation.",
    highlights: ["Strict JSON-array CSV contract", "100% hard-check and optimum agreement"],
  },
];

const ALL_NODES = [...DOE_NODES, ...PTMRO_NODES];

export function ArchitectureDiagram() {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = React.useState<string>("orchestration");

  const active = ALL_NODES.find((n) => n.id === selectedId) ?? DOE_NODES[1];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left Interactive Diagram (8/12) */}
      <GlassCard className="space-y-6 p-5 sm:p-6 lg:col-span-8" hover={false}>
        {/* Layer 1: DOE Architecture */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#34D399]">
              <Layers className="size-3.5" aria-hidden="true" />
              <span>DOE Architecture (click a layer)</span>
            </div>
            <span className="text-[11px] text-[#8FA39B]">Directive → Orchestration → Execution</span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {DOE_NODES.map((node, idx) => {
              const isSelected = selectedId === node.id;
              const Icon = idx === 0 ? FileText : idx === 1 ? Brain : Database;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                    isSelected
                      ? "border-emerald-400/60 bg-emerald-500/14 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]"
                      : "border-emerald-500/18 bg-[#060e0b]/85 hover:border-emerald-500/40 hover:bg-emerald-500/[0.08]"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "flex size-8 items-center justify-center rounded-lg border",
                        isSelected
                          ? "border-emerald-300/40 bg-emerald-500/25 text-[#6EE7B7]"
                          : "border-emerald-500/20 bg-emerald-500/10 text-[#34D399]"
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#8FA39B]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#ECFDF5]">
                    {node.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#8FA39B]">
                    {node.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Connector Divider */}
        <div className="flex items-center gap-3 text-xs text-[#8FA39B]">
          <div className="h-px flex-1 bg-emerald-500/15" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.05] px-3 py-0.5 font-mono text-[11px] text-[#6EE7B7]">
            <RefreshCw className="size-3" aria-hidden="true" />
            Per-case PTMRO execution loop
          </span>
          <div className="h-px flex-1 bg-emerald-500/15" />
        </div>

        {/* Layer 2: PTMRO Loop */}
        <div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {PTMRO_NODES.map((node, idx) => {
              const isSelected = selectedId === node.id;
              return (
                <div key={node.id} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "flex h-full w-full flex-col justify-between rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      isSelected
                        ? "border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]"
                        : "border-emerald-500/15 bg-[#060e0b]/85 hover:border-emerald-500/35 hover:bg-emerald-500/[0.07]"
                    )}
                  >
                    <span className="font-mono text-[10px] font-semibold uppercase text-[#34D399]">
                      Step {idx + 1}
                    </span>
                    <div className="mt-2">
                      <p className="text-xs font-semibold text-[#ECFDF5]">{node.title}</p>
                      <p className="mt-0.5 text-[11px] leading-tight text-[#8FA39B]">
                        {node.subtitle}
                      </p>
                    </div>
                  </button>
                  {idx < PTMRO_NODES.length - 1 ? (
                    <ArrowRight
                      className="hidden size-3.5 shrink-0 text-emerald-500/50 sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* Right Interactive Inspector Panel (4/12) */}
      <GlassCard className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-4" hover={false}>
        <motion.div
          key={active.id}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-[#6EE7B7]">
              {active.group}
            </span>
            <span className="text-[11px] text-[#8FA39B]">Selected node</span>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#ECFDF5]">{active.title}</h2>
            <p className="mt-0.5 text-xs text-[#34D399]">{active.subtitle}</p>
          </div>

          <p className="text-sm leading-relaxed text-[#D1FAE5]/85">{active.summary}</p>

          <ul className="space-y-2 border-t border-emerald-500/15 pt-4">
            {active.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-[#8FA39B]">
                <CheckCircle2
                  className="mt-0.5 size-3.5 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] px-3.5 py-2.5 text-xs text-[#8FA39B]">
          <Wrench className="size-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
          <span>Select any DOE layer or PTMRO step on the left to inspect its role.</span>
        </div>
      </GlassCard>
    </div>
  );
}

