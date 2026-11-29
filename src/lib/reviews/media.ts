import assets from "@/data/reviews/platform-images.json";
import type { BrokerReview } from "./types";
import { isValidSource } from "./template";

export interface ReviewMediaAsset {
  slug: string;
  scopes: string[];
  src: string;
  title: string;
  width: number;
  height: number;
  alt: string;
  sourceUrl: string;
  publisherHost: string;
  evidenceSourceId: string | null;
  credit?: string;
  caption?: string;
  isReviewCover?: boolean;
  logoSourceUrl?: string;
}

export const reviewMediaAssets: ReviewMediaAsset[] = assets;

// An editorial image identifies its actual publisher and permitted scope;
// it does not establish account availability or a first-hand platform test.
export function reviewPlatformImage(review: BrokerReview) {
  const asset = reviewMediaAssets.find(image => image.slug === review.broker.slug && image.scopes.includes(review.jurisdiction ?? ""));
  if (!asset) return undefined;
  const matched = review.sources.some(source => isValidSource(source) &&
    (!asset.evidenceSourceId || source.id === asset.evidenceSourceId) &&
    new URL(source.url).hostname.replace(/^www\./, "") === asset.publisherHost);
  return matched ? asset : undefined;
}
