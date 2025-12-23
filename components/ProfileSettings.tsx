
import React, { useState } from 'react';

const ProfileSettings: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'general' | 'monetization' | 'ai'>('general');

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl overflow-hidden shadow-xl animate-in fade-in duration-500">
      <div className="flex border-b border-slate-700 bg-slate-900/50">
        {(['general', 'monetization', 'ai'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`px-6 py-4 text-sm font-semibold capitalize transition-all ${
              activeSubTab === tab 
                ? 'text-indigo-400 border-b-2 border-indigo-400 bg-indigo-500/5' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'ai' ? 'AI Preferences' : tab}
          </button>
        ))}
      </div>

      <div className="p-8 space-y-6">
        {activeSubTab === 'general' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Display Mode</label>
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm text-indigo-400 font-bold">
                  ✓ Dynamic Real-Time Data Enabled
                </div>
              </div>
              <p className="text-xs text-slate-500 italic">Account names and handles are derived directly from your linked profiles to ensure data integrity.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Primary Region</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option>India (Global Priority)</option>
                  <option>United States</option>
                  <option>Europe</option>
                  <option>South East Asia</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'monetization' && (
          <div className="max-w-xl space-y-8">
            <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl flex items-center gap-4">
              <div className="p-3 bg-indigo-600 rounded-lg text-white font-bold italic">Paytm</div>
              <div>
                <h4 className="font-bold text-white">Local Integration Hub</h4>
                <p className="text-xs text-slate-400">UPI/Paytm details for direct brand payouts.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">UPI ID / VPA</label>
                <input 
                  type="text" 
                  placeholder="yourname@upi"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Paytm Link</label>
                <input 
                  type="text" 
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'ai' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-700">
                <h4 className="font-bold mb-4 flex items-center gap-2 text-white">
                  🤖 Assistant Voice
                </h4>
                <div className="space-y-3">
                  {['Growth Strategist', 'Analytics Lead', 'Creative Director'].map(tone => (
                    <label key={tone} className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl cursor-pointer hover:bg-slate-700 transition-colors">
                      <input type="radio" name="tone" defaultChecked={tone === 'Growth Strategist'} />
                      <span className="text-sm text-slate-300">{tone}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-700">
                <h4 className="font-bold mb-4 flex items-center gap-2 text-white">
                  🔍 Grounding Depth
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">Live Search Integration</span>
                    <div className="w-10 h-5 bg-indigo-600 rounded-full relative shadow-inner"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div></div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-4 leading-relaxed">
                    Nexus Score calculation automatically utilizes Google Grounding for linked accounts to ensure metrics are derived from active public data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-slate-700 flex justify-end gap-3">
          <button className="px-6 py-2 rounded-xl text-slate-400 hover:text-slate-200 font-bold transition-colors">Reset</button>
          <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 transition-all">Update Preferences</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
