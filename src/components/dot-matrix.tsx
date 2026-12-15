"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { formatIsoDate, formatUsd } from "@/lib/format";
import type { DotGridItem } from "@/lib/types";

interface DotMatrixProps {
  items: DotGridItem[];
}

function getDotStyle(ratio: number, idx: number): React.CSSProperties {
  let backgroundColor = "rgba(16, 185, 129, 0.12)";
  let boxShadow = "none";
  let baseOpacity = 0.45;

  if (ratio >= 0.98) {
    backgroundColor = "#34D399";
    boxShadow = "0 0 8px rgba(52, 211, 153, 0.55)";
    baseOpacity = 0.88;
  } else if (ratio >= 0.75) {
    backgroundColor = "#10B981";
    boxShadow = "0 0 5px rgba(16, 185, 129, 0.4)";
    baseOpacity = 0.78;
  } else if (ratio >= 0.4) {
    backgroundColor = "#059669";
    baseOpacity = 0.68;
  } else if (ratio > 0) {
    backgroundColor = "#065F46";
    baseOpacity = 0.62;
  } else {
    backgroundColor = "rgba(16, 185, 129, 0.14)";
    baseOpacity = 0.38;
  }

  // Deterministic pseudo-random shimmer timing to avoid SSR hydration mismatch
  const delaySec = ((idx * 37) % 50) / 10;
  const durSec = 3.6 + (((idx * 17) % 24) / 10);

  return {
    backgroundColor,
    boxShadow,
    ["--dot-base-opacity" as string]: baseOpacity,
    ["--dot-delay" as string]: `${delaySec.toFixed(1)}s`,
    ["--dot-dur" as string]: `${durSec.toFixed(1)}s`,
  };
}

const AXIS_LABELS = ["Jan", "Mar", "May", "Jul", "Sep", "Nov", "Dec"];

export function DotMatrix({ items }: DotMatrixProps) {
  const router = useRouter();
  const [hovered, setHovered] = React.useState<DotGridItem | null>(null);

  return (
    <div className="flex flex-col gap-3">
      {/* Live hover readout bar (fixed height to prevent layout jump) */}
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-2 text-xs">
        {hovered ? (
          <div className="flex flex-wrap items-center gap-2 text-[#ECFDF5]">
            <span className="font-mono font-semibold text-[#34D399]">{hovered.id}</span>
            <span className="text-[#8FA39B]">·</span>
            <span className="font-medium">{hovered.brand}</span>
            <span className="text-[#8FA39B]">·</span>
            <span className="text-[#8FA39B]">{formatIsoDate(hovered.asOf)}</span>
            <span className="text-[#8FA39B]">·</span>
            <span className="font-mono text-[#6EE7B7]">
              {formatUsd(hovered.allocated)} / {formatUsd(hovered.budget)} (
              {Math.round(hovered.ratio * 100)}%)
            </span>
          </div>
        ) : (
          <span className="text-[#8FA39B]">
            500 requests ordered by cutoff date — hover any cell to inspect or click to open
          </span>
        )}

        <div className="flex items-center gap-2 text-[11px] text-[#8FA39B]">
          <span>0%</span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-emerald-500/15" />
            <span className="size-2 rounded-[2px] bg-[#065F46]" />
            <span className="size-2 rounded-[2px] bg-[#059669]" />
            <span className="size-2 rounded-[2px] bg-[#10B981]" />
            <span className="size-2 rounded-[2px] bg-[#34D399]" />
          </span>
          <span>100%</span>
        </div>
      </div>

      {/* 25 cols x 20 rows = 500 cells on desktop */}
      <div
        role="grid"
        aria-label="500 campaign budget allocation matrix"
        className="grid grid-cols-10 gap-[5px] sm:grid-cols-20 lg:grid-cols-25"
        onMouseLeave={() => setHovered(null)}
      >
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => router.push(`/cases/${item.id}`)}
            onMouseEnter={() => setHovered(item)}
            onFocus={() => setHovered(item)}
            aria-label={`${item.id}, ${item.brand}, allocated ${Math.round(item.ratio * 100)}%`}
            style={getDotStyle(item.ratio, idx)}
            className="dot-cell-shimmer aspect-square w-full max-h-3.5 rounded-[3px] transition-transform duration-150 hover:scale-125 hover:z-10 focus-visible:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6EE7B7]"
          />
        ))}
      </div>

      {/* Chronological axis */}
      <div className="flex items-center justify-between pt-1 text-[11px] font-mono text-[#8FA39B]">
        {AXIS_LABELS.map((m) => (
          <span key={m}>{m} 2026</span>
        ))}
      </div>
    </div>
  );
}
