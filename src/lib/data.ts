import campaignsData from "@/data/campaigns.json";
import casesIndexData from "@/data/cases-index.json";
import casesData from "@/data/cases.json";
import statsData from "@/data/stats.json";
import type {
  Campaign,
  CaseIndexItem,
  CaseRecord,
  SearchIndexCampaign,
  SiteStats,
} from "@/lib/types";

export const stats: SiteStats = statsData as SiteStats;
export const campaigns: Campaign[] = campaignsData as Campaign[];
export const casesIndex: CaseIndexItem[] = casesIndexData as CaseIndexItem[];
const allCases: CaseRecord[] = casesData as CaseRecord[];

const caseByIdMap = new Map<string, CaseRecord>(allCases.map((c) => [c.id, c]));
const campaignByIdMap = new Map<string, Campaign>(campaigns.map((c) => [c.id, c]));

export function getCaseById(id: string): CaseRecord | undefined {
  return caseByIdMap.get(id);
}

export function getCampaignById(id: string): Campaign | undefined {
  return campaignByIdMap.get(id);
}

export function getCasesForCampaign(campaignId: string): CaseIndexItem[] {
  return casesIndex.filter((c) => c.campaignId === campaignId);
}

export function getAllCaseIds(): string[] {
  return casesIndex.map((c) => c.id);
}

export function getAllCampaignIds(): string[] {
  return campaigns.map((c) => c.id);
}

export function getSearchCampaigns(): SearchIndexCampaign[] {
  return campaigns.map((c) => ({
    id: c.id,
    brand: c.brand,
    title: c.title,
  }));
}
