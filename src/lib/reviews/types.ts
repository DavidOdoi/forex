export type EvidenceStatus =
  | "not-researched"
  | "needs-verification"
  | "supplied-research"
  | "verified";
export type ReviewSectionId =
  | "fees"
  | "safety"
  | "deposit-and-withdrawal"
  | "account-opening"
  | "mobile-app"
  | "web-platform"
  | "product-selection";
export interface ReviewSource {
  evidenceOrigin?: "user-supplied-dossier";
  id: string;
  title: string;
  url: string;
  publisher: string;
  checkedAt: string;
  legalEntity: string;
  jurisdiction: string;
}
export interface ReviewField {
  id: string;
  label: string;
  value: string | null;
  status: EvidenceStatus;
  sourceIds: string[];
  legalEntity: string | null;
  jurisdiction: string | null;
  checkedAt: string | null;
}
export interface ReviewScore {
  value: number;
  outOf: 5;
  methodologyUrl: string;
  sourceIds: string[];
}
export interface ReviewPoint {
  title: string;
  explanation: string;
  sourceIds: string[];
}
export interface ReviewPanel {
  title: string;
  guidance: string;
  fields: ReviewField[];
}
export interface ReviewChapter {
  id: ReviewSectionId;
  title: string;
  introduction: string | null;
  score: ReviewScore | null;
  strengths: ReviewPoint[];
  limitations: ReviewPoint[];
  panels: ReviewPanel[];
}
export interface AccountOpeningLink {
  url: string | null;
  // Commercial routing only; the documented official URL and its evidence stay intact.
  partnerDestination?: string;
  status: "not-configured" | "needs-verification" | "verified";
  sourceIds: string[];
  legalEntity: string | null;
  jurisdiction: string | null;
  checkedAt: string | null;
  isAffiliate: boolean;
}
export interface SourcedAccountComparison {
  evidenceStatus?: EvidenceStatus;
  name: string;
  category: string;
  spread: string;
  commission: string;
  minimum: string;
  platforms?: string;
  roundTripCommission?: string;
  legalEntity: string;
  jurisdiction: string;
  checkedAt: string;
  sourceIds: string[];
}
export interface ReviewFeatureTable {
  id: string;
  section: "platforms" | "research";
  caption: string;
  scope: string;
  fields: ReviewField[];
}
export interface BrokerReview {
  featureTables?: ReviewFeatureTable[];
  suppliedResearch?: { title: string; reportedResearchDate: string; independentRecheck: "blocked"; note: string; archivePath: string; reportedFindings: { topic: string; findings: string[]; sourceIds: string[] }[] };
  accountComparisons?: SourcedAccountComparison[];
  quickFactFields?: { label: string; fieldId: string; state: "text" | "yes" | "no" }[];
  verdictEvidence?: { sentences: string[]; sourceIds: string[]; legalEntity: string; jurisdiction: string; checkedAt: string; evidenceStatus?: EvidenceStatus };

  schemaVersion: 1;
  status: "template" | "draft" | "published";
  broker: { name: string; slug: string; website: string | null };
  providerType?: import("./research-types").ProviderType;
  relatedResearch?: { name: string; slug: string; href: string }[];
  jurisdiction: string | null;
  accountOpening: AccountOpeningLink;
  accountOpeningBlockReason?: string;
  author: { name: string; role: string; profileUrl?: string; bio?: string } | null;
  factChecker: { name: string; role: string; profileUrl?: string } | null;
  publication?: { publishedAt: string | null; updatedAt: string | null; approvedAt: string | null; approvedBy: string | null };
  verifiedAt: string | null;
  overallScore: ReviewScore | null;
  verdict: string | null;
  strengths: ReviewPoint[];
  limitations: ReviewPoint[];
  keyData: ReviewField[];
  benchmarks: ReviewField[];
  chapters: ReviewChapter[];
  faqs: { question: string; answer: string | null; sourceIds: string[] }[];
  sources: ReviewSource[];
  regulatoryNotices?: { title: string; summary: string; sourceIds: string[] }[];
  entities?: { country: string; name: string; regulator: string | null; licence: string | null; sourceId: string; note?: string; identitySourceId?: string }[];
  customerReviews?: {
    publisher: "Trustpilot"; url: string; rating: number | null; reviewCount: number | null; checkedAt: string | null; researchNote?: string;
    profileName?: string; profileDomain?: string; retrievedAt?: string;
    evidenceOrigin?: "direct-profile-check";
    ratingStatus?: "displayed" | "unavailable";
    notice?: string;
    regionalProfiles?: { label: string; url: string; rating: number | null; reviewCount: number; checkedAt: string }[];
    previousSnapshot?: { rating: number | null; reviewCount: number | null; checkedAt: string | null };
  };
}
