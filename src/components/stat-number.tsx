"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: string;
  mutedDecimals?: boolean;
  className?: string;
  format?: "integer" | "compact" | "raw";
}

export function StatNumber({
  value,
  prefix = "",
  suffix = "",
  decimals,
  mutedDecimals = true,
  className,
  format = "integer",
}: StatNumberProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (reduced) {
      return;
    }
    let raf = 0;
    const duration = 680;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduced]);

  const current = reduced ? value : display;

  const formatted = React.useMemo(() => {
    if (format === "compact") {
      return current.toFixed(1);
    }
    if (format === "raw") {
      return String(Math.round(current));
    }
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
      Math.round(current)
    );
  }, [current, format]);

  return (
    <span className={cn("font-mono tracking-tight tabular-nums text-[#ECFDF5]", className)}>
      {prefix}
      {formatted}
      {decimals ? (
        <span className={cn(mutedDecimals ? "text-[0.58em] text-[#8FA39B] font-normal" : "")}>
          {decimals}
        </span>
      ) : null}
      {suffix ? (
        <span className="text-[0.68em] font-medium text-[#34D399] ml-0.5">{suffix}</span>
      ) : null}
    </span>
  );
}

interface DeltaPillProps {
  children: React.ReactNode;
  tone?: "emerald" | "negative" | "muted";
  className?: string;
}

export function DeltaPill({
  children,
  tone = "emerald",
  className,
}: DeltaPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium border whitespace-nowrap",
        tone === "emerald" &&
          "bg-emerald-500/12 text-[#34D399] border-emerald-500/25",
        tone === "negative" &&
          "bg-red-500/12 text-[#F87171] border-red-500/25",
        tone === "muted" &&
          "bg-emerald-950/50 text-[#8FA39B] border-emerald-500/15",
        className
      )}
    >
      {children}
    </span>
  );
}
