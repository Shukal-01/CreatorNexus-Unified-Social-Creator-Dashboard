
export type Platform = 'youtube' | 'instagram' | 'tiktok' | 'twitter' | 'facebook';

export interface User {
  id: string;
  email: string;
  name: string;
  isLoggedIn: boolean;
}

export interface SocialAccount {
  platform: Platform;
  handle: string;
  followers: number;
  views: number;
  engagement: number;
  connected: boolean;
  lastFetched: string;
}

// Interface for platform-specific statistics used in mock data and dashboard
export interface CreatorStats {
  platform: Platform;
  followers: number;
  views: number;
  engagementRate: number;
  revenue: number;
  lastUpdate: string;
  status: 'connected' | 'expired' | 'disconnected' | string;
  handle?: string;
  engagement?: number; // Used for compatibility with SocialAccount in calculations
}

// Interface for audience demographic breakdown
export interface DemographicData {
  ageGroups: { range: string; value: number }[];
  gender: { name: string; value: number }[];
  locations: { name: string; value: number }[];
}

// Interface for content posts scheduled in the system
export interface ScheduledPost {
  id: string;
  platforms: Platform[];
  caption: string;
  scheduledTime: string;
  type: 'video' | 'post' | 'story' | 'reel' | string;
  status: 'pending' | 'posted' | 'failed' | string;
}

export interface CalendarEvent {
  id: string;
  platform: Platform;
  title: string;
  time: string;
  type: 'video' | 'post' | 'story' | 'reel';
  isAIGenerated: boolean;
}

export interface CreatorProfile {
  name: string;
  handle: string;
  bio: string;
  niche: string;
  avatarUrl: string;
  nexusScore: number;
  isVerified: boolean;
  location: string;
  languages: string[];
  monetization: {
    upiId?: string;
    paytmNumber?: string;
    bankTransfer?: boolean;
  };
  brandPreferences: string[];
}

export interface Insight {
  id: string;
  type: 'growth' | 'time' | 'content' | 'monetization';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
}

export interface ContentSuggestion {
  title: string;
  hook: string;
  hashtags: string[];
  estimatedReach: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'brand';
  content: string;
}
