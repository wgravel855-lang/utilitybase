export type CategorySlug =
  | "screen-tools"
  | "device-tests"
  | "text-tools"
  | "image-tools"
  | "calculators"
  | "generators"
  | "developer-tools"
  | "productivity-tools";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Tool {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: CategorySlug;
  icon: string; // lucide icon name
  keywords: string[];
  alternativeNames: string[];
  status: "published" | "draft";
  popularityScore: number; // 0–100
  featured: boolean;
  sponsored: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  seoTitle: string;
  seoDescription: string;
  faq: FaqItem[];
  instructions: string[];
  useCases: string[];
  relatedToolSlugs: string[];
}

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  sortOrder: number;
  intro: string;
  faq: FaqItem[];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  steps?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  sections: GuideSection[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
  faq: FaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface SponsoredListing {
  id: string;
  toolSlug?: string;
  sponsorName: string;
  url: string;
  label: string;
  startsAt: string;
  endsAt: string;
  placements: ("category" | "search" | "featured")[];
  categorySlug?: CategorySlug;
}
