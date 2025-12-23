
import React, { useState, useEffect, useMemo } from 'react';
import { Icons, PLATFORM_COLORS } from './constants';
import StatCard from './components/StatCard';
import { ViewsChart, DistributionChart } from './components/Charts';
import ContentStudio from './components/ContentStudio';
import ChatBot from './components/ChatBot';
import Demographics from './components/Demographics';
import CrossPostScheduler from './components/CrossPostScheduler';
import ProfileSettings from './components/ProfileSettings';
import PublicProfile from './components/PublicProfile';
import ContentCalendar from './components/ContentCalendar';
import BrandNegotiator from './components/BrandNegotiator';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import { generateInsights, searchTrends, fetchSocialData } from './services/gemini';
import { Insight, User, SocialAccount } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [linkedAccounts, setLinkedAccounts] = useState<SocialAccount[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'content' | 'insights' | 'assistant' | 'scheduler' | 'profile' | 'settings' | 'calendar' | 'negotiator'>('dashboard');
  const [insights, setInsights] = useState<Insight[]>([]);
  const [trends, setTrends] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Derived metrics from actual linked accounts
  const totalMetrics = useMemo(() => {
    if (linkedAccounts.length === 0) return { followers: 0, views: 0, engagement: 0 };
    return linkedAccounts.reduce((acc, curr) => ({
      followers: acc.followers + curr.followers,
      views: acc.views + curr.views,
      engagement: acc.engagement + curr.engagement
    }), { followers: 0, views: 0, engagement: 0 });
  }, [linkedAccounts]);

  const avgEngagement = useMemo(() => {
    if (linkedAccounts.length === 0) return 0;
    return totalMetrics.engagement / linkedAccounts.length;
  }, [linkedAccounts, totalMetrics]);

  const handleRefreshAll = async () => {
    if (isRefreshing || linkedAccounts.length === 0) return;
    setIsRefreshing(true);
    try {
      const updatedAccounts = await Promise.all(
        linkedAccounts.map(async (acc) => {
          const freshData = await fetchSocialData(acc.platform, acc.handle);
          return {
            ...acc,
            followers: freshData.followers,
            views: freshData.avgViews,
            engagement: freshData.engagementRate,
            lastFetched: new Date().toISOString()
          };
        })
      );
      setLinkedAccounts(updatedAccounts);
      // Re-trigger insights for fresh data
      const res = await generateInsights(updatedAccounts);
      setInsights(res);
    } catch (e) {
      console.error("Failed to refresh data", e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (isOnboarded && linkedAccounts.length > 0) {
      const fetchInitialData = async () => {
        setLoadingInsights(true);
        try {
          const res = await generateInsights(linkedAccounts);
          setInsights(res);
          // Use the first platform's niche or generic niche for trends
          const niche = linkedAccounts[0]?.platform || "digital marketing";
          const trendData = await searchTrends(niche);
          setTrends(trendData);
        } catch (e) {
          console.error("AI Insight error", e);
        }
        setLoadingInsights(false);
      };
      fetchInitialData();
    }
  }, [isOnboarded, linkedAccounts]);

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={(accounts) => {
      setLinkedAccounts(accounts);
      setIsOnboarded(true);
    }} />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0b0f1a]">
      {/* Sidebar */}
      <nav className="w-full md:w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col fixed h-full z-10">
        <div className="mb-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg">CN</div>
          <span className="text-xl font-bold tracking-tight text-white">CreatorNexus</span>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto pb-4 custom-scrollbar">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mb-2">Analytics</p>
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>📊 Overview</button>
          <button onClick={() => setActiveTab('insights')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'insights' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>💡 AI Insights</button>

          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-4 mt-6 mb-2">Creator Tools</p>
          <button onClick={() => setActiveTab('scheduler')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'scheduler' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>🚀 Cross-Post</button>
          <button onClick={() => setActiveTab('calendar')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'calendar' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>📅 AI Calendar</button>
          <button onClick={() => setActiveTab('content')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'content' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>✨ Studio</button>
          <button onClick={() => setActiveTab('negotiator')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'negotiator' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-400 hover:bg-slate-800'}`}>🤝 Deal Master</button>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <button 
            onClick={() => setActiveTab('profile')}
            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white uppercase">{user.name[0]}</div>
            <div className="text-left overflow-hidden">
              <p className="text-sm font-semibold truncate text-white">{user.name}</p>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Public Media Kit</p>
            </div>
          </button>
        </div>
      </nav>

      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-x-hidden min-h-screen">
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black text-white">Digital HQ</h1>
                <p className="text-slate-400">Connected Platforms: {linkedAccounts.length}</p>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleRefreshAll}
                  disabled={isRefreshing}
                  className="bg-slate-800 hover:bg-slate-700 text-sm px-4 py-2 rounded-lg border border-slate-700 text-slate-300 flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  {isRefreshing ? (
                    <div className="w-3 h-3 border-2 border-indigo-400 border-t-transparent animate-spin rounded-full"></div>
                  ) : '↻'} 
                  Refresh Data
                </button>
                <button 
                  onClick={() => setActiveTab('scheduler')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-sm px-5 py-2 rounded-lg font-bold text-white shadow-lg shadow-indigo-600/20 transition-all"
                >
                  New Campaign +
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Total Audience" value={totalMetrics.followers.toLocaleString()} icon={<Icons.YouTube />} color="#818cf8" />
              <StatCard label="Monthly Impact" value={totalMetrics.views >= 1000000 ? (totalMetrics.views / 1000000).toFixed(1) + 'M' : totalMetrics.views.toLocaleString()} icon={<Icons.Instagram />} color="#f472b6" />
              <StatCard label="Avg. Engagement" value={avgEngagement.toFixed(1) + '%'} icon={<Icons.Twitter />} color="#60a5fa" />
              <StatCard label="Nexus Power" value={Math.min(100, Math.round((totalMetrics.followers / 5000) + (avgEngagement * 5)))} icon={<Icons.TikTok />} color="#34d399" />
            </div>

            <div className="bg-slate-800/40 border border-slate-700 rounded-3xl overflow-hidden shadow-xl">
              <div className="p-5 border-b border-slate-700 bg-slate-800/60 font-bold flex items-center justify-between text-white">
                <span>Active Data Streams</span>
                <button onClick={() => setIsOnboarded(false)} className="text-xs text-indigo-400 hover:text-indigo-300 font-bold">Manage Accounts</button>
              </div>
              <div className="divide-y divide-slate-700">
                {linkedAccounts.map((stat) => (
                  <div key={stat.platform} className="p-4 flex items-center justify-between hover:bg-slate-700/20 transition-all">
                    <div className="flex items-center gap-4">
                      <div style={{ color: PLATFORM_COLORS[stat.platform as keyof typeof PLATFORM_COLORS] }}>
                        {stat.platform === 'youtube' && <Icons.YouTube />}
                        {stat.platform === 'instagram' && <Icons.Instagram />}
                        {stat.platform === 'tiktok' && <Icons.TikTok />}
                        {stat.platform === 'twitter' && <Icons.Twitter />}
                      </div>
                      <div className="flex flex-col">
                        <span className="capitalize font-black text-slate-200">{stat.platform}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{stat.handle}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-white">{stat.followers.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-500 font-bold">Last update: {new Date(stat.lastFetched).toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl">
                <h3 className="text-lg font-bold mb-6 text-white">Growth Trajectory</h3>
                <ViewsChart accounts={linkedAccounts} />
              </div>
              <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-3xl">
                <h3 className="text-lg font-bold mb-6 text-white">Platform Authority</h3>
                <DistributionChart accounts={linkedAccounts} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <header>
              <h1 className="text-4xl font-black text-white">AI Strategy Engine</h1>
              <p className="text-slate-400">Deep analysis of your {linkedAccounts.length} live streams.</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {insights.map((insight) => (
                <div key={insight.id} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all shadow-lg group">
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded ${insight.impact === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>{insight.impact} impact</span>
                  <h3 className="font-bold text-lg mt-3 text-white group-hover:text-indigo-300 transition-colors">{insight.title}</h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">{insight.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
              <h3 className="text-2xl font-black mb-6 flex items-center gap-3 text-white">
                🌍 Current Trend Grounding
              </h3>
              <div className="prose prose-invert max-w-none text-slate-300">
                {trends.text ? (
                  <div className="space-y-6">
                    <p className="whitespace-pre-wrap leading-relaxed text-lg">{trends.text}</p>
                    <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-800">
                      {trends.sources.map((source, i) => (
                        <a key={i} href={source.uri} target="_blank" rel="noreferrer" className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl text-indigo-400 text-xs font-bold flex items-center gap-2 border border-slate-700 transition-all">
                          {source.title || 'Live Source'} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 gap-4 text-slate-500 italic">
                    <div className="w-8 h-8 border-4 border-indigo-400 border-t-transparent animate-spin rounded-full"></div>
                    Generating trend audit...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'negotiator' && (
          <div className="max-w-4xl mx-auto py-6">
             <BrandNegotiator linkedAccounts={linkedAccounts} />
          </div>
        )}

        {activeTab === 'calendar' && <div className="py-6"><ContentCalendar /></div>}
        {activeTab === 'scheduler' && <div className="py-6"><CrossPostScheduler /></div>}
        {activeTab === 'content' && <div className="py-6"><ContentStudio /></div>}
        {activeTab === 'settings' && <div className="py-6"><ProfileSettings /></div>}
        {activeTab === 'profile' && <div className="py-6"><PublicProfile accounts={linkedAccounts} user={user} /></div>}
      </main>
    </div>
  );
};

export default App;
