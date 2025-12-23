
import { CreatorStats, DemographicData, ScheduledPost, CreatorProfile } from "../types";

// These are now only used as very low level fallbacks or for the structure of the demographic charts
export const MOCK_PROFILE: CreatorProfile = {
  name: 'Nexus Creator',
  handle: '@nexus',
  bio: 'Fetching live data...',
  niche: 'Digital Strategy',
  avatarUrl: 'https://picsum.photos/200/200',
  nexusScore: 50,
  isVerified: false,
  location: 'Global',
  languages: ['English'],
  monetization: {},
  brandPreferences: ['Tech', 'Lifestyle']
};

export const MOCK_DEMOGRAPHICS: DemographicData = {
  ageGroups: [
    { range: '18-24', value: 40 },
    { range: '25-34', value: 35 },
    { range: '35-44', value: 15 },
    { range: '45+', value: 10 },
  ],
  gender: [
    { name: 'Male', value: 50 },
    { name: 'Female', value: 45 },
    { name: 'Other', value: 5 },
  ],
  locations: [
    { name: 'India', value: 45 },
    { name: 'USA', value: 25 },
    { name: 'UK', value: 15 },
    { name: 'Other', value: 15 },
  ]
};

export const MOCK_STATS: CreatorStats[] = []; // Dashboard is now purely dynamic

export const getTotalStats = () => ({ followers: 0, views: 0, revenue: 0, engagementRate: 0 });
