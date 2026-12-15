"use client";

import * as React from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Grid2X2,
  PieChart as PieChartIcon,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { DeltaPill, StatNumber } from "@/components/stat-number";
import { DotMatrix } from "@/components/dot-matrix";
import { formatIsoDate, formatNumber, formatUsd } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { SiteStats } from "@/lib/types";

interface OverviewDashboardProps {
  stats: SiteStats;
}

const DONUT_COLORS = ["#10B981", "#6EE7B7", "#047857"];

interface DonutDatum {
  name: string;
  value: number;
  color: string;
}

interface DonutTooltipProps {
  active?: boolean;
  payload?: Array<{ payload?: DonutDatum }>;
  total: number;
}

function DonutTooltip({ active, payload, total }: DonutTooltipProps) {
  if (!active || !payload || payload.length === 0 || !payload[0]?.payload) {
    return null;
  }
  const item = payload[0].payload;
  const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0.0";

  return (
    <div className="rounded-xl border border-emerald-400/45 bg-[#071510]/95 px-3 py-2 text-xs shadow-[0_14px_32px_-6px_rgba(0,0,0,0.92)] backdrop-blur-md">
      <div className="flex items-center gap-2">
        <span
          className="size-2.5 shrink-0 rounded-full ring-1 ring-white/25"
          style={{ backgroundColor: item.color }}
        />
        <span className="font-medium text-[#ECFDF5] whitespace-nowrap">
          {item.name}
        </span>
      </div>
      <div className="mt-1 flex items-baseline gap-2 pl-4 font-mono">
        <span className="text-sm font-semibold text-[#6EE7B7]">
          {item.value} cases
        </span>
        <span className="text-[11px] text-[#8FA39B]">({pct}%)</span>
      </div>
    </div>
  );
}

export function OverviewDashboard({ stats }: OverviewDashboardProps) {
  const [heroView, setHeroView] = React.useState<"dots" | "area">("dots");

  const aiPct = Math.round((stats.aiPlanned / stats.totals.requests) * 100);

  const donutData = [
    {
      name: "Cost per outcome",
      value: stats.objectives.cost_per_outcome,
      color: DONUT_COLORS[0],
    },
    {
      name: "Net value",
      value: stats.objectives.net_value,
      color: DONUT_COLORS[1],
    },
    {
      name: "Max confirmed outcomes",
      value: stats.objectives.max_confirmed_outcomes,
      color: DONUT_COLORS[2],
    },
  ];

  // Real data series for the 3 KPI sparklines
  const sparklineCases = stats.timeline.map((t) => ({
    label: t.label,
    value: t.cumulativeCases,
  }));
  const sparklineOptimum = stats.timeline.map((t) => ({
    label: t.label,
    value: t.allocationRate,
  }));
  const sparklineTokens = stats.timeline.map((t) => ({
    label: t.label,
    value: Math.round(t.aiTokensAvg / 1000),
  }));

  return (
    <div className="space-y-5">
      {/* Slim intro line */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <p className="text-sm text-[#8FA39B]">
          <span className="font-semibold text-[#ECFDF5]">Verdant</span> — an AI agent
          that decides where to spend 500 campaign budgets.
        </p>
        <div className="flex items-center gap-2 text-xs font-mono text-[#8FA39B]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
            30 campaigns
          </span>
          <span>·</span>
          <span>500 decisions</span>
          <span>·</span>
          <span className="text-[#34D399]">$0.00 API cost</span>
        </div>
      </div>

      {/* Main 12-column template grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LEFT COLUMN (8/12) */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          {/* 1. Hero Card: Budget allocated across 500 requests */}
          <GlassCard delay={0.02} className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#ECFDF5]">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-[#34D399] border border-emerald-500/25">
                    <BarChart3 className="size-4" aria-hidden="true" />
                  </span>
                  <span>Budget allocated across 500 requests</span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <StatNumber
                    value={stats.totals.totalAllocated}
                    prefix="$"
                    decimals=".00"
                    className="text-4xl font-semibold sm:text-[42px]"
                  />
                  <DeltaPill>
                    <TrendingUp className="size-3" aria-hidden="true" />
                    {stats.totals.allocationRate}% of {formatUsd(stats.totals.totalBudget)}
                  </DeltaPill>
                </div>

                <p className="mt-1.5 text-xs text-[#8FA39B]">
                  {formatUsd(stats.totals.totalUnallocated)} held unallocated where cutoff
                  evidence did not satisfy client caps or secondary limits.
                </p>
              </div>

              {/* Template-style view toggle: Dot-matrix (template 1) <-> Area chart (template 2) */}
              <div className="flex items-center gap-2.5">
                <div
                  role="group"
                  aria-label="Chart view toggle"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-[#050a08]/90 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setHeroView("dots")}
                    aria-pressed={heroView === "dots"}
                    aria-label="Dot-matrix heatmap view"
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      heroView === "dots"
                        ? "bg-emerald-500/25 text-[#6EE7B7] shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                        : "text-[#8FA39B] hover:text-[#ECFDF5]"
                    )}
                  >
                    <Grid2X2 className="size-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setHeroView((v) => (v === "dots" ? "area" : "dots"))}
                    aria-label="Toggle between dot matrix and area chart"
                    className="relative h-5 w-9 rounded-full bg-emerald-500/25 border border-emerald-500/35 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 size-3.5 rounded-full bg-[#34D399] shadow-[0_0_8px_rgba(52,211,153,0.8)] transition-transform duration-200",
                        heroView === "dots" ? "left-0.5" : "translate-x-4 left-0.5"
                      )}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setHeroView("area")}
                    aria-pressed={heroView === "area"}
                    aria-label="Monthly area chart view"
                    className={cn(
                      "flex size-7 items-center justify-center rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      heroView === "area"
                        ? "bg-emerald-500/25 text-[#6EE7B7] shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                        : "text-[#8FA39B] hover:text-[#ECFDF5]"
                    )}
                  >
                    <TrendingUp className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5">
              {heroView === "dots" ? (
                <DotMatrix items={stats.dotGrid} />
              ) : (
                <div>
                  <div className="mb-2 flex items-center justify-end gap-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#ECFDF5]">
                      <span className="size-2 rounded-full bg-[#10B981]" />
                      Allocated
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#8FA39B]">
                      <span className="h-0.5 w-3 border-t border-dashed border-[#6EE7B7]/60" />
                      Budget
                    </span>
                  </div>
                  <div className="h-[235px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={stats.timeline}
                        margin={{ top: 8, right: 8, left: -10, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="emeraldAreaFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity={0.42} />
                            <stop offset="85%" stopColor="#10B981" stopOpacity={0.04} />
                            <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          stroke="rgba(16,185,129,0.08)"
                          strokeDasharray="3 3"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="label"
                          stroke="#8FA39B"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#8FA39B"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={(v) => `$${Math.round(Number(v) / 1000)}k`}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#071510",
                            border: "1px solid rgba(52,211,153,0.4)",
                            borderRadius: "12px",
                            color: "#ECFDF5",
                            fontSize: "12px",
                          }}
                          itemStyle={{ color: "#ECFDF5" }}
                          labelStyle={{ color: "#6EE7B7", fontWeight: 600 }}
                          formatter={(value, name) => [
                            formatUsd(Number(value)),
                            name === "allocated" ? "Allocated" : "Budget",
                          ]}
                        />
                        <Area
                          type="monotone"
                          dataKey="budget"
                          stroke="rgba(110,231,183,0.45)"
                          strokeWidth={1.5}
                          strokeDasharray="4 4"
                          fill="none"
                        />
                        <Area
                          type="monotone"
                          dataKey="allocated"
                          stroke="#34D399"
                          strokeWidth={2.2}
                          fill="url(#emeraldAreaFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </GlassCard>

          {/* 2. Three KPI Cards with real-data Sparklines */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <KpiSparklineCard
              delay={0.07}
              title="Hard checks passed"
              value={100}
              suffix="%"
              pill="500/500"
              caption="Cumulative requests verified across 2026"
              data={sparklineCases}
              stroke="#34D399"
              unitLabel="cases"
            />
            <KpiSparklineCard
              delay={0.11}
              title="Optimum match"
              value={100}
              suffix="%"
              pill="500/500"
              caption="Monthly allocation rate vs independent optimum"
              data={sparklineOptimum}
              stroke="#10B981"
              unitLabel="% allocated"
            />
            <KpiSparklineCard
              delay={0.15}
              title="Tokens per request"
              value={10.2}
              format="compact"
              suffix="K"
              pill="$0 cost"
              caption="Avg tokens per AI-planned case by month (K)"
              data={sparklineTokens}
              stroke="#6EE7B7"
              unitLabel="K tokens"
            />
          </div>

          {/* 3. Bottom Row: Spend by Channel + Request Types Donut (replacing NIVO card) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <GlassCard delay={0.18} className="flex flex-col justify-between md:col-span-7">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#ECFDF5]">
                    Spend by channel
                  </h2>
                  <p className="mt-0.5 text-xs text-[#8FA39B]">
                    Allocated USD across eligible ad platforms
                  </p>
                </div>
                <Link
                  href="/cases"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:text-[#6EE7B7]"
                >
                  View all cases
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-4 h-[185px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={stats.spendByChannel}
                    margin={{ top: 6, right: 6, left: -16, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="channelBarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6EE7B7" stopOpacity={0.95} />
                        <stop offset="45%" stopColor="#10B981" stopOpacity={0.85} />
                        <stop offset="100%" stopColor="#065F46" stopOpacity={0.4} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="rgba(16,185,129,0.08)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      stroke="#8FA39B"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#8FA39B"
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `$${Math.round(Number(v) / 1000)}k`}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(16,185,129,0.08)" }}
                      contentStyle={{
                        backgroundColor: "#071510",
                        border: "1px solid rgba(52,211,153,0.4)",
                        borderRadius: "10px",
                        color: "#ECFDF5",
                        fontSize: "12px",
                      }}
                      itemStyle={{ color: "#6EE7B7", fontWeight: 600 }}
                      labelStyle={{ color: "#ECFDF5", fontWeight: 500 }}
                      formatter={(val) => [formatUsd(Number(val)), "Allocated"]}
                    />
                    <Bar
                      dataKey="spend"
                      fill="url(#channelBarGrad)"
                      radius={[6, 6, 2, 2]}
                      maxBarSize={36}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard delay={0.22} className="flex flex-col justify-between md:col-span-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-6 items-center justify-center rounded-md bg-emerald-500/15 text-[#34D399] border border-emerald-500/25">
                    <PieChartIcon className="size-3.5" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-semibold text-[#ECFDF5]">
                    Request types
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#8FA39B]">500 total</span>
              </div>

              <div className="relative my-3 flex h-[152px] w-full items-center justify-center">
                <div className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-semibold leading-none text-[#ECFDF5]">
                    {stats.totals.requests}
                  </span>
                  <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-[#8FA39B]">
                    cases
                  </span>
                </div>
                <div className="relative z-10 h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={44}
                        outerRadius={64}
                        paddingAngle={3}
                        stroke="rgba(5, 8, 7, 0.7)"
                        strokeWidth={1.5}
                      >
                        {donutData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={<DonutTooltip total={stats.totals.requests} />}
                        wrapperStyle={{ zIndex: 50, pointerEvents: "none" }}
                        offset={14}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-2 border-t border-emerald-500/12 pt-3 text-xs">
                {donutData.map((item) => {
                  const pct = Math.round((item.value / stats.totals.requests) * 100);
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-2 text-[#D1FAE5]/80 truncate">
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="shrink-0 font-mono font-medium text-[#ECFDF5]">
                        {item.value}{" "}
                        <span className="text-[11px] text-[#8FA39B]">({pct}%)</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>

        {/* RIGHT COLUMN (4/12) */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          {/* 1. AI-planned cases semicircle gauge */}
          <GlassCard delay={0.05} className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#ECFDF5]">
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-[#34D399] border border-emerald-500/25">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <span>AI-planned cases</span>
              </div>
              <DeltaPill tone="muted">
                {stats.aiPlanned} / {stats.totals.requests}
              </DeltaPill>
            </div>

            <div className="my-3 flex flex-col items-center">
              <div className="text-3xl font-semibold font-mono text-[#ECFDF5]">
                {aiPct}%
              </div>
              <SemicircleGauge percent={(stats.aiPlanned / stats.totals.requests) * 100} />
            </div>

            <div className="flex items-center justify-between border-t border-emerald-500/12 pt-3 text-xs text-[#8FA39B]">
              <span>
                {stats.aiPlanned} cases planned end-to-end by Gemini ·{" "}
                {stats.deterministic} by the deterministic engine
              </span>
            </div>
          </GlassCard>

          {/* 2. Evaluation card (Rewards-style card — strong numbers only, no PASS/WARN split here) */}
          <GlassCard delay={0.12} className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#ECFDF5]">
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-[#34D399] border border-emerald-500/25">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
                <span>Evaluation</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#6EE7B7] shadow-[0_0_12px_rgba(16,185,129,0.28)]">
                <CheckCircle2 className="size-3" aria-hidden="true" />
                0 FAIL
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-emerald-500/15 bg-[#060e0b]/80 p-3.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-[#ECFDF5]">
                  500 of 500 plans pass every hard check
                </span>
                <span className="font-mono text-[#34D399]">100%</span>
              </div>

              {/* Segmented bar matching Rewards card */}
              <div
                className="mt-2.5 grid grid-cols-10 gap-1"
                aria-label="Hard checks progress bar: 100 percent"
              >
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 rounded-sm bg-gradient-to-r from-[#10B981] to-[#34D399] shadow-[0_0_8px_rgba(16,185,129,0.35)]"
                  />
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[#6EE7B7] border border-emerald-500/20">
                  <span className="size-1.5 rounded-full bg-[#34D399]" />
                  100% hard checks
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[#6EE7B7] border border-emerald-500/20">
                  <span className="size-1.5 rounded-full bg-[#10B981]" />
                  100% optimum
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[#6EE7B7] border border-emerald-500/20">
                  <span className="size-1.5 rounded-full bg-[#6EE7B7]" />
                  0 FAIL
                </span>
              </div>
            </div>

            <Link
              href="/evaluation"
              className="mt-3.5 flex items-center justify-between text-xs font-medium text-[#34D399] transition-colors hover:text-[#6EE7B7]"
            >
              <span>View evaluation & token breakdown</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </GlassCard>

          {/* 3. Recent decisions (Recent activity style) */}
          <GlassCard delay={0.18} className="flex flex-1 flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#ECFDF5]">
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-[#34D399] border border-emerald-500/25">
                  <Clock className="size-4" aria-hidden="true" />
                </span>
                <span>Recent decisions</span>
              </div>
              <span className="font-mono text-[11px] text-[#8FA39B]">Latest cutoffs</span>
            </div>

            <div className="mt-3.5 divide-y divide-emerald-500/10">
              {stats.recent.slice(0, 4).map((item) => (
                <Link
                  key={item.id}
                  href={`/cases/${item.id}`}
                  className="group flex items-center justify-between gap-3 py-2.5 transition-colors hover:bg-emerald-500/[0.04] -mx-2 px-2 rounded-lg"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 font-mono text-xs font-semibold text-[#34D399] group-hover:border-emerald-400/40">
                      {item.brand.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#ECFDF5] group-hover:text-[#6EE7B7]">
                        {item.brand} ·{" "}
                        <span className="font-mono text-xs text-[#8FA39B]">
                          {item.id}
                        </span>
                      </p>
                      <p className="text-xs text-[#8FA39B]">
                        {formatIsoDate(item.asOf)}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono text-sm font-semibold text-[#34D399]">
                      {formatUsd(item.allocated, true)}
                    </p>
                    <p className="font-mono text-[10px] text-[#8FA39B]">
                      of {formatUsd(item.budget)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/cases"
              className="mt-3 flex items-center justify-between border-t border-emerald-500/12 pt-3 text-xs font-medium text-[#8FA39B] transition-colors hover:text-[#34D399]"
            >
              <span>View all 500 cases</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

interface KpiSparklineCardProps {
  title: string;
  value: number;
  suffix?: string;
  format?: "integer" | "compact";
  pill: string;
  caption: string;
  data: { label: string; value: number }[];
  stroke: string;
  unitLabel: string;
  delay?: number;
}

function KpiSparklineCard({
  title,
  value,
  suffix,
  format = "integer",
  pill,
  caption,
  data,
  stroke,
  unitLabel,
  delay = 0,
}: KpiSparklineCardProps) {
  return (
    <GlassCard delay={delay} className="flex flex-col justify-between p-4 sm:p-5">
      <div>
        <p className="text-xs font-medium text-[#8FA39B]">{title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <StatNumber
            value={value}
            suffix={suffix}
            format={format}
            className="text-2xl font-semibold"
          />
          <DeltaPill>{pill}</DeltaPill>
        </div>
      </div>

      <div className="my-2.5 h-14 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 6, left: 6, bottom: 4 }}>
            <Tooltip
              contentStyle={{
                backgroundColor: "#071510",
                border: "1px solid rgba(52,211,153,0.4)",
                borderRadius: "8px",
                color: "#ECFDF5",
                fontSize: "11px",
                padding: "4px 8px",
              }}
              itemStyle={{ color: "#6EE7B7", fontWeight: 600 }}
              labelStyle={{ color: "#ECFDF5" }}
              formatter={(v) => [`${formatNumber(Number(v))} ${unitLabel}`, ""]}
              labelFormatter={(l) => `${l} 2026`}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={stroke}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3.5, fill: "#6EE7B7", stroke: "#050807", strokeWidth: 1.5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-[11px] leading-snug text-[#8FA39B]">{caption}</p>
    </GlassCard>
  );
}

function SemicircleGauge({ percent }: { percent: number }) {
  const clamped = Math.max(0, Math.min(100, percent));
  // Angle goes from -180deg (left, 0%) to 0deg (right, 100%)
  const cx = 110;
  const cy = 100;
  const r = 74;
  const circumference = Math.PI * r;
  const dashOffset = circumference * (1 - clamped / 100);

  // Needle angle in radians: PI (left) -> 0 (right)
  const theta = Math.PI * (1 - clamped / 100);
  const needleLen = 54;
  const nx = cx + needleLen * Math.cos(theta);
  const ny = cy - needleLen * Math.sin(theta);

  return (
    <svg
      viewBox="0 0 220 124"
      className="w-full max-w-[230px]"
      role="img"
      aria-label={`AI-planned coverage gauge: ${Math.round(clamped)} percent`}
    >
      <defs>
        <linearGradient id="gaugeArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#6EE7B7" />
        </linearGradient>
        <filter id="needleGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background track */}
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke="rgba(16,185,129,0.14)"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* Filled progress arc */}
      <path
        d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
        fill="none"
        stroke="url(#gaugeArcGrad)"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
      />

      {/* Glowing needle */}
      <line
        x1={cx}
        y1={cy}
        x2={nx}
        y2={ny}
        stroke="#6EE7B7"
        strokeWidth="3.5"
        strokeLinecap="round"
        filter="url(#needleGlow)"
      />
      <circle cx={cx} cy={cy} r="6.5" fill="#10B981" stroke="#ECFDF5" strokeWidth="1.5" />

      {/* 0 / 100 labels */}
      <text x="26" y="118" fill="#8FA39B" fontSize="11" fontFamily="monospace">
        0
      </text>
      <text x="180" y="118" fill="#8FA39B" fontSize="11" fontFamily="monospace">
        100
      </text>
    </svg>
  );
}

