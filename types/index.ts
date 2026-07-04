export type FeatureStatus = "active" | "paused";

export type IconName = string;

export type ColorKey = "blue" | "green" | "yellow" | "red";

export interface AiFeature {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  status: FeatureStatus;
  icon: IconName;
  color: ColorKey;
  purpose: string;
  dataUsed: string;
  retention: string;
  userBenefit: string;
  privacyImpact: "Low" | "Medium" | "Higher";
  aiModel: string;
  overview: string;
  benefits: string[];
  risks: string[];
  controls: string[];
  itemsAffected: number;
  lastActivity: string;
}

export interface TimelineEvent {
  id: string;
  group: "Today" | "Yesterday" | "This Week";
  time: string;
  title: string;
  description: string;
  featureId: string;
  type: "memory" | "faces" | "search" | "location" | "permission";
}

export interface Permission {
  id: string;
  label: string;
  explanation: string;
  privacyImpact: string;
  benefit: string;
  enabled: boolean;
}

export interface PermissionGroup {
  id: string;
  title: string;
  icon: IconName;
  color: ColorKey;
  permissions: Permission[];
}

export interface Photo {
  id: string;
  label: string;
  hue: number;
  category: "Family" | "Travel" | "Pets" | "Documents";
  aiTag?: string;
  /** Keyword(s) used to fetch a topic-relevant image for the tile. */
  keyword: string;
}

export interface MemoryCard {
  id: string;
  title: string;
  subtitle: string;
  count: number;
  hueA: number;
  hueB: number;
  featureId: string;
  aiReason: string;
  /** Keyword(s) used to fetch a topic-relevant cover image. */
  keyword: string;
}

export interface TransparencyFactor {
  id: string;
  label: string;
  score: number;
  max: number;
  done: boolean;
}

export interface InsightPoint {
  label: string;
  [key: string]: string | number;
}
