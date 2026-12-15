import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { GlassCard } from "@/components/glass-card";
import { VerdantLogo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-12">
      <GlassCard className="max-w-md w-full text-center p-8" hover={false}>
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10">
          <VerdantLogo size={34} />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#34D399]">
          404 · Not found
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#ECFDF5]">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[#8FA39B]">
          The requested campaign or case does not exist in the 500-request archive.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="emerald-pill-active inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Overview
          </Link>
          <Link
            href="/cases"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-[#ECFDF5] hover:border-emerald-400/50"
          >
            <Search className="size-3.5 text-[#34D399]" aria-hidden="true" />
            Browse 500 cases
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
