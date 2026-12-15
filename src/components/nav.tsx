"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Cpu,
  FileSpreadsheet,
  FolderKanban,
  Home,
  Search,
} from "lucide-react";
import { VerdantLogo } from "@/components/logo";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { matchesSearch } from "@/lib/format";
import type { SearchIndexCampaign } from "@/lib/types";

export interface SearchCaseSlice {
  id: string;
  brand: string;
  questionExcerpt: string;
}

interface NavProps {
  campaigns: SearchIndexCampaign[];
  cases: SearchCaseSlice[];
}

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/campaigns", label: "Campaigns", icon: FolderKanban },
  { href: "/cases", label: "Cases", icon: FileSpreadsheet },
  { href: "/evaluation", label: "Evaluation", icon: Activity },
  { href: "/architecture", label: "Architecture", icon: Cpu },
];

export function Nav({ campaigns, cases }: NavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const matchedCampaigns = React.useMemo(() => {
    if (!normalizedQuery) return campaigns.slice(0, 6);
    return campaigns
      .filter((c) => matchesSearch([c.brand, c.title, c.id], normalizedQuery))
      .slice(0, 10);
  }, [campaigns, normalizedQuery]);

  const matchedCases = React.useMemo(() => {
    if (!normalizedQuery) return cases.slice(0, 10);
    return cases
      .filter((c) => matchesSearch([c.id, c.brand, c.questionExcerpt], normalizedQuery))
      .slice(0, 24);
  }, [cases, normalizedQuery]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      <header className="w-full border-b border-emerald-500/15 bg-[#060c0a]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Left: Brand mark + divider + Nav pills */}
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Verdant home"
            >
              <VerdantLogo size={28} />
              <span className="text-lg font-semibold tracking-tight text-[#ECFDF5]">
                Verdant
              </span>
            </Link>

            <span
              className="hidden h-5 w-px bg-emerald-500/20 sm:block"
              aria-hidden="true"
            />

            <nav
              aria-label="Primary navigation"
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5"
            >
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const isActive =
                  href === "/"
                    ? pathname === "/"
                    : pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-[13px]",
                      isActive
                        ? "emerald-pill-active font-semibold"
                        : "border border-emerald-500/12 bg-emerald-500/[0.04] text-[#8FA39B] hover:border-emerald-500/30 hover:bg-emerald-500/[0.09] hover:text-[#ECFDF5]"
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: ⌘K Search + View evaluation pill */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Search cases and campaigns"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.05] px-3 py-1.5 text-xs text-[#8FA39B] transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/[0.1] hover:text-[#ECFDF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Search className="size-3.5 text-[#34D399]" aria-hidden="true" />
              <span className="hidden sm:inline">Search cases</span>
              <kbd className="rounded bg-emerald-950/90 px-1.5 py-0.5 font-mono text-[10px] text-[#6EE7B7] border border-emerald-500/20">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/evaluation"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-[#ECFDF5] transition-all hover:border-emerald-400/55 hover:bg-emerald-500/[0.16] hover:shadow-[0_0_18px_-4px_rgba(16,185,129,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span className="hidden md:inline">View evaluation</span>
              <span className="md:hidden">Eval</span>
              <ArrowRight className="size-3.5 text-[#34D399]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search Verdant"
        description="Jump to any of the 500 cases or 30 campaigns"
        className="border border-emerald-500/25 bg-[#070f0c] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)]"
      >
        <Command shouldFilter={false} className="bg-[#070f0c]">
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search case ID, brand, or question..."
          />
          <CommandList className="max-h-96">
            {matchedCampaigns.length === 0 && matchedCases.length === 0 ? (
              <CommandEmpty className="text-[#8FA39B]">
                No matching campaigns or cases found.
              </CommandEmpty>
            ) : null}

            {matchedCampaigns.length > 0 ? (
              <CommandGroup heading={`Campaigns (${matchedCampaigns.length})`}>
                {matchedCampaigns.map((camp) => (
                  <CommandItem
                    key={camp.id}
                    value={camp.id}
                    onSelect={() => navigate(`/campaigns/${camp.id}`)}
                    className="flex w-full items-center justify-between gap-4 py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 font-mono text-xs font-semibold text-[#34D399] border border-emerald-500/25">
                        {camp.brand.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#ECFDF5]">
                          {camp.brand}
                        </p>
                        <p className="truncate text-xs text-[#8FA39B]">{camp.title}</p>
                      </div>
                    </div>
                    <span className="ml-auto shrink-0 font-mono text-[11px] text-[#6EE7B7]">
                      {camp.id}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}

            {matchedCases.length > 0 ? (
              <CommandGroup heading={`Cases (${normalizedQuery ? matchedCases.length : "showing 10 of 500"})`}>
                {matchedCases.map((c) => (
                  <CommandItem
                    key={c.id}
                    value={c.id}
                    onSelect={() => navigate(`/cases/${c.id}`)}
                    className="flex items-start justify-between gap-3 py-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#34D399]">
                          {c.id}
                        </span>
                        <span className="text-xs font-medium text-[#ECFDF5]">
                          {c.brand}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#8FA39B]">
                        {c.questionExcerpt}
                      </p>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : null}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
