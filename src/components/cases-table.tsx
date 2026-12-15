"use client";

import * as React from "react";
import Link from "next/link";
import { flexRender } from "@tanstack/react-table";
import {
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useLegacyTable,
  type LegacyColumnDef,
} from "@tanstack/react-table/legacy";
import type { SortingState } from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  formatIsoDate,
  formatObjectiveLabel,
  formatUsd,
  matchesSearch,
} from "@/lib/format";
import type { CaseIndexItem } from "@/lib/types";

interface CasesTableProps {
  cases: CaseIndexItem[];
  brands: string[];
}

export function CasesTable({ cases, brands }: CasesTableProps) {
  const [search, setSearch] = React.useState("");
  const [brandFilter, setBrandFilter] = React.useState("all");
  const [objectiveFilter, setObjectiveFilter] = React.useState("all");
  const [planFilter, setPlanFilter] = React.useState("all");
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const filteredData = React.useMemo(() => {
    return cases.filter((c) => {
      if (brandFilter !== "all" && c.brand !== brandFilter) return false;
      if (objectiveFilter !== "all" && c.objective !== objectiveFilter) return false;
      if (planFilter === "ai" && !c.aiPlanned) return false;
      if (planFilter === "deterministic" && c.aiPlanned) return false;
      if (search.trim()) {
        if (!matchesSearch([c.id, c.brand, c.questionExcerpt], search)) {
          return false;
        }
      }
      return true;
    });
  }, [cases, search, brandFilter, objectiveFilter, planFilter]);

  const columns = React.useMemo<LegacyColumnDef<CaseIndexItem>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Case",
        cell: ({ row }) => (
          <Link
            href={`/cases/${row.original.id}`}
            className="font-mono text-xs font-semibold text-[#34D399] hover:text-[#6EE7B7] hover:underline"
          >
            {row.original.id}
          </Link>
        ),
      },
      {
        accessorKey: "brand",
        header: "Brand",
        cell: ({ row }) => (
          <div className="min-w-[140px]">
            <Link
              href={`/campaigns/${row.original.campaignId}`}
              className="text-xs font-medium text-[#ECFDF5] hover:text-[#34D399]"
            >
              {row.original.brand}
            </Link>
            <p className="mt-0.5 max-w-[260px] truncate text-[11px] text-[#8FA39B]">
              {row.original.questionExcerpt}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "objective",
        header: "Objective",
        cell: ({ row }) => (
          <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-[#ECFDF5] whitespace-nowrap">
            {formatObjectiveLabel(row.original.objective)}
          </span>
        ),
      },
      {
        accessorKey: "asOf",
        header: "As of",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-[#8FA39B] whitespace-nowrap">
            {formatIsoDate(row.original.asOf)}
          </span>
        ),
      },
      {
        accessorKey: "budget",
        header: "Budget",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-[#ECFDF5]">
            {formatUsd(row.original.budget)}
          </span>
        ),
      },
      {
        accessorKey: "allocated",
        header: "Allocated",
        cell: ({ row }) => (
          <span className="font-mono text-xs font-semibold text-[#34D399]">
            {formatUsd(row.original.allocated)}
          </span>
        ),
      },
      {
        accessorKey: "unallocated",
        header: "Unallocated",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-[#8FA39B]">
            {formatUsd(row.original.unallocated)}
          </span>
        ),
      },
      {
        accessorKey: "aiPlanned",
        header: "Plan",
        cell: ({ row }) =>
          row.original.aiPlanned ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6EE7B7] whitespace-nowrap">
              <Sparkles className="size-3" aria-hidden="true" />
              AI-planned
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/15 bg-emerald-950/60 px-2.5 py-0.5 text-[11px] text-[#8FA39B] whitespace-nowrap">
              <CheckCircle2 className="size-3" aria-hidden="true" />
              Deterministic
            </span>
          ),
      },
    ],
    []
  );

  const table = useLegacyTable({
    data: filteredData,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 25,
      },
    },
  });

  // Reset to page 0 when filters change
  React.useEffect(() => {
    table.setPageIndex(0);
  }, [search, brandFilter, objectiveFilter, planFilter, table]);

  const hasFilters =
    search !== "" ||
    brandFilter !== "all" ||
    objectiveFilter !== "all" ||
    planFilter !== "all";

  const rows = table.getRowModel().rows;
  const pageIndex = table.getState().pagination.pageIndex;
  const pageCount = Math.max(1, table.getPageCount());

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <GlassCard className="p-4" hover={false}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8FA39B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by case ID, brand, or question..."
              aria-label="Search cases"
              className="h-9 w-full rounded-xl border border-emerald-500/20 bg-[#050a08]/90 pl-9 pr-3 text-sm text-[#ECFDF5] placeholder:text-[#8FA39B] focus:border-emerald-400/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
            />
          </div>

          <div className="md:col-span-3">
            <Select
              value={brandFilter}
              onValueChange={(v) => setBrandFilter(v ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by campaign brand"
                className="h-9! w-full rounded-xl border border-emerald-500/25 bg-[#06100c]/95 px-3 text-sm text-[#ECFDF5] hover:border-emerald-400/45 hover:bg-emerald-500/[0.08] focus-visible:border-emerald-400/60 focus-visible:ring-emerald-500/30"
              >
                <SelectValue>
                  {brandFilter === "all" ? "All 30 campaigns" : brandFilter}
                </SelectValue>
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="max-h-72 rounded-xl border border-emerald-500/30 bg-[#07130e]/98 p-1 text-[#ECFDF5] shadow-[0_18px_42px_-10px_rgba(0,0,0,0.92)] backdrop-blur-xl"
              >
                <SelectItem
                  value="all"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  All 30 campaigns
                </SelectItem>
                {brands.map((b) => (
                  <SelectItem
                    key={b}
                    value={b}
                    className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                  >
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select
              value={objectiveFilter}
              onValueChange={(v) => setObjectiveFilter(v ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by objective"
                className="h-9! w-full rounded-xl border border-emerald-500/25 bg-[#06100c]/95 px-3 text-sm text-[#ECFDF5] hover:border-emerald-400/45 hover:bg-emerald-500/[0.08] focus-visible:border-emerald-400/60 focus-visible:ring-emerald-500/30"
              >
                <SelectValue>
                  {objectiveFilter === "all"
                    ? "All objectives"
                    : formatObjectiveLabel(objectiveFilter)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="rounded-xl border border-emerald-500/30 bg-[#07130e]/98 p-1 text-[#ECFDF5] shadow-[0_18px_42px_-10px_rgba(0,0,0,0.92)] backdrop-blur-xl"
              >
                <SelectItem
                  value="all"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  All objectives
                </SelectItem>
                <SelectItem
                  value="cost_per_outcome"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  Cost per outcome
                </SelectItem>
                <SelectItem
                  value="net_value"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  Net value
                </SelectItem>
                <SelectItem
                  value="max_confirmed_outcomes"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  Max confirmed outcomes
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select
              value={planFilter}
              onValueChange={(v) => setPlanFilter(v ?? "all")}
            >
              <SelectTrigger
                aria-label="Filter by plan type"
                className="h-9! w-full rounded-xl border border-emerald-500/25 bg-[#06100c]/95 px-3 text-sm text-[#ECFDF5] hover:border-emerald-400/45 hover:bg-emerald-500/[0.08] focus-visible:border-emerald-400/60 focus-visible:ring-emerald-500/30"
              >
                <SelectValue>
                  {planFilter === "all"
                    ? "All plan types"
                    : planFilter === "ai"
                      ? "AI-planned (82)"
                      : "Deterministic (418)"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent
                align="start"
                alignItemWithTrigger={false}
                className="rounded-xl border border-emerald-500/30 bg-[#07130e]/98 p-1 text-[#ECFDF5] shadow-[0_18px_42px_-10px_rgba(0,0,0,0.92)] backdrop-blur-xl"
              >
                <SelectItem
                  value="all"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  All plan types
                </SelectItem>
                <SelectItem
                  value="ai"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  AI-planned (82)
                </SelectItem>
                <SelectItem
                  value="deterministic"
                  className="rounded-lg text-[#ECFDF5] focus:bg-emerald-500/20 focus:text-[#6EE7B7]"
                >
                  Deterministic (418)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8FA39B]">
          <span>
            Showing{" "}
            <span className="font-mono font-medium text-[#ECFDF5]">
              {filteredData.length}
            </span>{" "}
            of {cases.length} cases · All pass hard checks and optimum match
          </span>

          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setBrandFilter("all");
                setObjectiveFilter("all");
                setPlanFilter("all");
              }}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-xs text-[#6EE7B7] hover:bg-emerald-500/20"
            >
              <X className="size-3" aria-hidden="true" />
              Clear filters
            </button>
          ) : null}
        </div>
      </GlassCard>

      {/* Desktop Table (md and up) */}
      <GlassCard className="hidden p-0 overflow-hidden md:block" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr
                  key={headerGroup.id}
                  className="border-b border-emerald-500/15 bg-emerald-500/[0.04] text-xs font-medium text-[#8FA39B]"
                >
                  {headerGroup.headers.map((header) => {
                    const sorted = header.column.getIsSorted();
                    return (
                      <th key={header.id} className="px-4 py-3 first:pl-5 last:pr-5">
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex items-center gap-1.5 hover:text-[#ECFDF5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {sorted === "asc" ? (
                            <ArrowUp className="size-3 text-[#34D399]" aria-hidden="true" />
                          ) : sorted === "desc" ? (
                            <ArrowDown className="size-3 text-[#34D399]" aria-hidden="true" />
                          ) : (
                            <ArrowUpDown className="size-3 opacity-45" aria-hidden="true" />
                          )}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-emerald-500/10">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-5 py-10 text-center text-sm text-[#8FA39B]"
                  >
                    No cases match your current filters.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-emerald-500/[0.05]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 first:pl-5 last:pr-5">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Mobile Card List (below md) */}
      <div className="space-y-3 md:hidden">
        {rows.length === 0 ? (
          <GlassCard className="p-6 text-center text-sm text-[#8FA39B]" hover={false}>
            No cases match your current filters.
          </GlassCard>
        ) : (
          rows.map((row) => {
            const c = row.original;
            return (
              <Link key={c.id} href={`/cases/${c.id}`} className="block">
                <GlassCard className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#34D399]">
                        {c.id}
                      </span>
                      <h3 className="text-sm font-semibold text-[#ECFDF5]">
                        {c.brand}
                      </h3>
                    </div>
                    {c.aiPlanned ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-[#6EE7B7]">
                        <Sparkles className="size-3" aria-hidden="true" />
                        AI-planned
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/15 bg-emerald-950/60 px-2 py-0.5 text-[11px] text-[#8FA39B]">
                        Deterministic
                      </span>
                    )}
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs text-[#8FA39B]">
                    {c.questionExcerpt}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/12 pt-2.5 text-xs">
                    <span className="font-mono text-[#8FA39B]">
                      {formatIsoDate(c.asOf)}
                    </span>
                    <span className="font-mono text-[#34D399]">
                      {formatUsd(c.allocated)}{" "}
                      <span className="text-[#8FA39B]">/ {formatUsd(c.budget)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#6EE7B7]">
                      Open
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            );
          })
        )}
      </div>

      {/* Pagination Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="font-mono text-xs text-[#8FA39B]">
          Page <span className="text-[#ECFDF5]">{pageIndex + 1}</span> of{" "}
          <span className="text-[#ECFDF5]">{pageCount}</span> (25 per page)
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#ECFDF5] transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/15 disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
            Previous
          </button>
          <button
            type="button"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#ECFDF5] transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/15 disabled:pointer-events-none disabled:opacity-40"
          >
            Next
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
