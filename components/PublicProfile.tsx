
import React from 'react';
import { Icons, PLATFORM_COLORS } from '../constants';
import { SocialAccount, User } from '../types';

interface PublicProfileProps {
  accounts: SocialAccount[];
  user: User;
}

const PublicProfile: React.FC<PublicProfileProps> = ({ accounts, user }) => {
  const totalFollowers = accounts.reduce((sum, acc) => sum + acc.followers, 0);
  const avgEngagement = accounts.reduce((sum, acc) => sum + acc.engagement, 0) / (accounts.length || 1);
  const totalViews = accounts.reduce((sum, acc) => sum + acc.views, 0);
  
  // Calculate a "Nexus Score" based on scale and quality
  const nexusScore = Math.min(100, Math.round((totalFollowers / 10000) + (avgEngagement * 5) + 40));

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-indigo-900 to-slate-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row items-center md:items-end gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl border-4 border-slate-900 bg-indigo-600 flex items-center justify-center text-5xl font-black text-white shadow-2xl">
              {user.name[0]}
            </div>
            <div className="absolute -top-2 -right-2 bg-blue-500 p-1.5 rounded-full border-4 border-slate-900 shadow-lg">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
            </div>
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-4xl font-black text-white">{user.name}</h1>
            <p className="text-indigo-300 font-bold uppercase tracking-widest text-sm">Professional Creator • {accounts.length} Platforms</p>
          </div>
          <button className="bg-white text-slate-900 font-bold px-8 py-3 rounded-2xl hover:bg-slate-200 transition-all shadow-xl shadow-white/10 active:scale-95">
            Book Sponsorship
          </button>
        </div>
      </div>

      {/* Stats Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700/50 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest mb-1">Nexus Score</p>
          <p className="text-5xl font-black text-white">{nexusScore}</p>
          <div className="w-full bg-slate-900 h-2 mt-4 rounded-full overflow-hidden">
             <div className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" style={{ width: `${nexusScore}%` }}></div>
          </div>
        </div>
        
        <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700/50 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Verified Reach</p>
          <p className="text-4xl font-black text-white">
            {totalFollowers >= 1000000 ? `${(totalFollowers / 1000000).toFixed(1)}M` : totalFollowers >= 1000 ? `${(totalFollowers / 1000).toFixed(1)}K` : totalFollowers}
          </p>
          <p className="text-xs text-slate-500 mt-2">Active Followers</p>
        </div>

        <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700/50 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Eng. Rate</p>
          <p className="text-4xl font-black text-emerald-400">{avgEngagement.toFixed(1)}%</p>
          <p className="text-xs text-slate-500 mt-2">Aggregated Avg.</p>
        </div>

        <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700/50 flex flex-col items-center justify-center text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Monthly Views</p>
          <p className="text-4xl font-black text-white">
            {totalViews >= 1000000 ? `${(totalViews / 1000000).toFixed(1)}M` : totalViews >= 1000 ? `${(totalViews / 1000).toFixed(1)}K` : totalViews}
          </p>
          <p className="text-xs text-slate-500 mt-2">Platform Totals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-700/50">
            <h3 className="text-2xl font-bold mb-6 text-white">Platform Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {accounts.map(stat => (
                <div key={stat.platform} className="bg-slate-800/40 p-6 rounded-3xl border border-slate-700/30 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div style={{ color: PLATFORM_COLORS[stat.platform as keyof typeof PLATFORM_COLORS] }}>
                      {stat.platform === 'youtube' && <Icons.YouTube />}
                      {stat.platform === 'instagram' && <Icons.Instagram />}
                      {stat.platform === 'tiktok' && <Icons.TikTok />}
                      {stat.platform === 'twitter' && <Icons.Twitter />}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">{stat.platform}</p>
                      <p className="text-xl font-black text-white">{stat.followers.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Eng.</p>
                    <p className="text-md font-bold text-indigo-400">{stat.engagement}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-indigo-600 p-8 rounded-3xl shadow-xl shadow-indigo-600/20 text-white">
            <h3 className="text-xl font-bold mb-4">Work with {user.name.split(' ')[0]}</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-indigo-100">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-[10px]">✓</div>
                Dedicated Integration
              </li>
              <li className="flex items-center gap-3 text-indigo-100">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-[10px]">✓</div>
                Product Reviews
              </li>
              <li className="flex items-center gap-3 text-indigo-100">
                <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-[10px]">✓</div>
                Live Placements
              </li>
            </ul>
            <button className="w-full bg-slate-900 py-4 rounded-2xl font-black text-lg hover:scale-[1.02] transition-transform text-white">
              Send Inquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
