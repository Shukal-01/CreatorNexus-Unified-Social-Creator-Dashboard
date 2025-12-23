
import React, { useState } from 'react';
import { Icons, PLATFORM_COLORS } from '../constants';
import { Platform, SocialAccount } from '../types';
import { fetchSocialData } from '../services/gemini';

interface OnboardingProps {
  onComplete: (accounts: SocialAccount[]) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [handleInput, setHandleInput] = useState('');
  const [activePlatform, setActivePlatform] = useState<Platform | null>(null);

  const platforms: Platform[] = ['youtube', 'instagram', 'twitter', 'tiktok', 'facebook'];

  const handleLink = async () => {
    if (!activePlatform || !handleInput) return;
    setLoading(true);
    try {
      const data = await fetchSocialData(activePlatform, handleInput);
      const newAcc: SocialAccount = {
        platform: activePlatform,
        handle: handleInput,
        followers: data.followers,
        views: data.avgViews,
        engagement: data.engagementRate,
        connected: true,
        lastFetched: new Date().toISOString()
      };
      setAccounts(prev => [...prev, newAcc]);
      setHandleInput('');
      setActivePlatform(null);
    } catch (e) {
      alert("Error fetching actual data. The handle might be private or spelled incorrectly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8 animate-in fade-in duration-700">
        <div className="text-center">
          <div className="inline-flex mb-4 bg-indigo-600/20 text-indigo-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Identity Setup
          </div>
          <h2 className="text-4xl font-black text-white">Your Social Command Center</h2>
          <p className="text-slate-400 mt-2">Enter your actual handles. Our AI will fetch your live metrics from across the web.</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {platforms.map(p => {
              const linkedAcc = accounts.find(a => a.platform === p);
              return (
                <button
                  key={p}
                  onClick={() => !linkedAcc && setActivePlatform(p)}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 relative ${
                    linkedAcc ? 'border-green-500 bg-green-500/10' : 
                    activePlatform === p ? 'border-indigo-500 bg-indigo-500/10 scale-105' : 'border-slate-800 bg-slate-800/50 hover:border-slate-700'
                  }`}
                >
                  <div style={{ color: PLATFORM_COLORS[p as keyof typeof PLATFORM_COLORS] || '#fff' }}>
                    {p === 'youtube' && <Icons.YouTube />}
                    {p === 'instagram' && <Icons.Instagram />}
                    {p === 'tiktok' && <Icons.TikTok />}
                    {p === 'twitter' && <Icons.Twitter />}
                    {p === 'facebook' && (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3l-.5 3H13v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
                    )}
                  </div>
                  <span className="capitalize font-bold text-xs text-slate-300">{p}</span>
                  {linkedAcc && (
                    <div className="mt-1">
                      <p className="text-[10px] text-green-400 font-black">{(linkedAcc.followers / 1000).toFixed(1)}K</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {activePlatform && (
            <div className="animate-in zoom-in duration-300 p-6 bg-slate-800 rounded-2xl border border-indigo-500/40 mb-8 shadow-xl">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Fetch {activePlatform} Profile</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  placeholder={`@username or profile URL`}
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-all"
                />
                <button
                  onClick={handleLink}
                  disabled={loading || !handleInput}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-6 rounded-xl font-bold transition-all text-white flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
                      Fetching...
                    </>
                  ) : 'Fetch Actual Data'}
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-3 italic">Nexus uses Google Grounding to verify public profile metrics.</p>
            </div>
          )}

          <div className="space-y-4">
             <button
              onClick={() => onComplete(accounts)}
              disabled={accounts.length === 0}
              className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl hover:bg-indigo-700 transition-all disabled:opacity-30 shadow-xl shadow-indigo-600/20"
            >
              Enter Dashboard
            </button>
            <p className="text-center text-xs text-slate-500">Only platforms you connect will appear in your analytics.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
