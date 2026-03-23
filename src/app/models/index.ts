export interface User {
  id: string; username: string; email: string; displayName: string;
  avatar?: string; bio?: string; isPremium: boolean; premiumExpiresAt?: string;
  role: 'user'|'creator'|'admin'; remainingWipes: number;
  likedContent?: string[]; savedContent?: string[];
}

export interface Photo {
  _id?: string;
  originalUrl: string | null;
  blurredUrl: string;
  thumbnailUrl?: string;
  width?: number; height?: number;
  isPremium?: boolean; isLocked?: boolean; index?: number;
}

export interface Content {
  _id: string;
  title: string;
  description?: string;
  narrativeText?: string;
  narrativeSubtitle?: string;
  isLastRelease?: boolean;
  creator?: any;
  creatorName: string;
  creatorAvatar?: string;
  type: 'photo_series' | 'video' | 'story' | 'comic' | 'narrative';
  photos: Photo[];
  videoUrl?: string;
  videoThumbnail?: string;
  videoDuration?: string;
  coverImage?: string;
  thumbnailUrl?: string;
  categories?: any[];
  tags?: string[];
  isFree: boolean;
  freePhotoCount: number;
  isPremiumSeries: boolean;
  likes: number;
  views: number;
  isNewRelease?: boolean;
  isFeatured?: boolean;
  isTopRated?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPlan {
  id: string; name: string; priceTHB: number; priceUSD: number; period: string;
  discount?: number; isLimitedOffer?: boolean; isBestValue?: boolean; originalPriceTHB?: number;
}

export interface PremiumFeature { name: string; free: boolean; premium: boolean; }

export interface WipeStatus {
  isPremium: boolean; remainingWipes: number; maxWipes: number; usedToday: number;
}

export interface Category {
  _id: string; name: string; slug: string; coverImage?: string;
  color?: string; isNewCategory?: boolean; isPremium?: boolean; contentCount?: number;
}

export interface PaginatedResponse<T> {
  content: T[];
  pagination: { page: number; limit: number; total: number; pages: number; };
}
