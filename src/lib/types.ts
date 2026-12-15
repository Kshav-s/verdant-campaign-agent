export interface BriefBullet {
  label: string;
  text: string;
}

export interface Campaign {
  id: string;
  brand: string;
  title: string;
  about: string;
  criteria: BriefBullet[];
  budget: BriefBullet[];
  caseCount: number;
  totalBudget: number;
  totalAllocated: number;
  aiPlannedCount: number;
}

export interface AllocationItem {
  adId: string;
  scopeId: string;
  amount: number;
  scopeLabel: string;
}

export interface MetricBlock {
  name?: string;
  value?: number | string | null;
  unit?: string | null;
  status?: string | null;
  numerator?: number | null;
  denominator?: number | null;
  operator?: string | null;
  limit?: number | null;
  meets_limit?: boolean | null;
}

export interface DecisionMetric {
  ad_variant_id?: string | null;
  scope?: { scope_id?: string } | string | null;
  spend_usd?: number | null;
  qualifying_outcomes?: number | null;
  primary?: MetricBlock | null;
  secondary?: MetricBlock | null;
}

export interface CreativeRecommendation {
  ad_variant_id?: string | null;
  element?: string | null;
  proposed_change?: string | null;
  reason?: string | null;
  reference?: string | null;
  source_id?: string | null;
}

export interface ComparisonItem {
  status?: string | null;
  comparison_id?: string | null;
  arms?: string[] | null;
  varied?: string[] | null;
  held_fixed?: string[] | null;
  finding?: string | null;
  decision_rule?: string | null;
  estimated_cost_usd?: number | null;
  available_for_test_usd?: number | null;
  fits_budget?: boolean | null;
}

export interface EvidenceRef {
  source_id?: string | null;
  detail?: string | null;
}

export interface TraceSummary {
  turns: number;
  toolCalls: number;
  uniqueTools: string[];
  tokens: number;
  seconds: number;
  model: string;
}

export interface CaseRecord {
  id: string;
  campaignId: string;
  brand: string;
  question: string;
  asOf: string;
  deadline: string;
  budget: number;
  objective: "cost_per_outcome" | "net_value" | "max_confirmed_outcomes" | string;
  successEvent: string;
  secondaryMetric: string;
  secondaryOperator: string;
  secondaryLimit: number | null;
  allocated: number;
  unallocated: number;
  aiPlanned: boolean;
  allocations: AllocationItem[];
  metrics: DecisionMetric[];
  creative: CreativeRecommendation[];
  comparisons: ComparisonItem[];
  evidence: EvidenceRef[];
  rationale: string;
  trace: TraceSummary;
}

export interface CaseIndexItem {
  id: string;
  campaignId: string;
  brand: string;
  questionExcerpt: string;
  asOf: string;
  budget: number;
  allocated: number;
  unallocated: number;
  objective: string;
  aiPlanned: boolean;
}

export interface UsageRow {
  role: string;
  model: string;
  calls: number;
  inputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  outputTokens: number;
  totalTokens: number;
  costUsd: number;
}

export interface TimelinePoint {
  month: string;
  label: string;
  budget: number;
  allocated: number;
  cases: number;
  cumulativeCases: number;
  allocationRate: number;
  aiTokensAvg: number;
  aiCases: number;
}

export interface DotGridItem {
  id: string;
  brand: string;
  asOf: string;
  budget: number;
  allocated: number;
  ratio: number;
}

export interface ChannelSpend {
  name: string;
  spend: number;
  count: number;
}

export interface RecentDecision {
  id: string;
  campaignId: string;
  brand: string;
  asOf: string;
  allocated: number;
  budget: number;
  aiPlanned: boolean;
}

export interface SiteStats {
  totals: {
    requests: number;
    campaigns: number;
    totalBudget: number;
    totalAllocated: number;
    totalUnallocated: number;
    allocationRate: number;
  };
  aiPlanned: number;
  deterministic: number;
  objectives: {
    cost_per_outcome: number;
    net_value: number;
    max_confirmed_outcomes: number;
  };
  evaluation: {
    pass: number;
    warn: number;
    fail: number;
    hardChecksPass: number;
    hardChecksRate: number;
    optimumMatch: number;
    optimumRate: number;
    llmPlanned: number;
  };
  usage: {
    provider: string;
    billing: string;
    rows: UsageRow[];
    totals: UsageRow;
    callsPerRequest: number;
    tokensPerRequest: number;
    costPerRequestUsd: number;
  };
  tokensPerRequest: number;
  timeline: TimelinePoint[];
  dotGrid: DotGridItem[];
  spendByChannel: ChannelSpend[];
  spendByRegion: ChannelSpend[];
  recent: RecentDecision[];
  hardChecksPass: number;
  optimumMatch: number;
}

export interface SearchIndexCampaign {
  id: string;
  brand: string;
  title: string;
}
