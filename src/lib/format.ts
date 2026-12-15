const usdInt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const usdDec = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const intFmt = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatUsd(amount: number, decimals = false): string {
  return decimals ? usdDec.format(amount) : usdInt.format(amount);
}

export function formatNumber(value: number): string {
  return intFmt.format(value);
}

export function formatCompactTokens(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}K`;
  }
  return intFmt.format(value);
}

/**
 * Pure string date parser (YYYY-MM-DD -> "Dec 20, 2026") to avoid timezone hydration mismatches.
 */
export function formatIsoDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const [y, m, d] = parts;
  const monthIdx = Number.parseInt(m, 10) - 1;
  const dayNum = Number.parseInt(d, 10);
  if (Number.isNaN(monthIdx) || Number.isNaN(dayNum) || monthIdx < 0 || monthIdx > 11) {
    return iso;
  }
  return `${MONTH_NAMES[monthIdx]} ${dayNum}, ${y}`;
}

export function formatObjectiveLabel(obj: string): string {
  switch (obj) {
    case "cost_per_outcome":
      return "Cost per outcome";
    case "net_value":
      return "Net value";
    case "max_confirmed_outcomes":
      return "Max confirmed outcomes";
    default:
      return obj.replace(/_/g, " ");
  }
}

export function formatMetricName(name?: string | null): string {
  if (!name) return "Metric";
  return name.replace(/_/g, " ");
}

export function formatMetricValue(
  value: number | string | null | undefined,
  unit?: string | null
): string {
  if (value === null || value === undefined) return "Pending";
  if (typeof value === "string") return value;
  const u = (unit || "").toLowerCase();
  if (u === "usd" || u === "currency") {
    return usdDec.format(value);
  }
  if (u === "percent" || u === "%") {
    return `${Number(value).toFixed(2).replace(/\.00$/, "")}%`;
  }
  if (Number.isInteger(value)) {
    return intFmt.format(value);
  }
  return Number(value).toFixed(2);
}

/**
 * Space- and punctuation-insensitive multi-token search matcher.
 * Matches e.g. "redbull" -> "Red Bull", "case36" -> "case_36", "att" -> "AT&T".
 */
export function matchesSearch(fields: string[], rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const combined = fields.join(" ").toLowerCase();
  if (combined.includes(q)) return true;

  const compactCombined = combined.replace(/[^a-z0-9]/g, "");
  const compactQuery = q.replace(/[^a-z0-9]/g, "");
  if (compactQuery && compactCombined.includes(compactQuery)) return true;

  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every((tok) => {
    if (combined.includes(tok)) return true;
    const compactTok = tok.replace(/[^a-z0-9]/g, "");
    return compactTok ? compactCombined.includes(compactTok) : false;
  });
}

