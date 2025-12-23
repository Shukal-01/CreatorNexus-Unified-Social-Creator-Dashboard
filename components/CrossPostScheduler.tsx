
import React, { useState } from 'react';
import { Icons } from '../constants';
import { Platform } from '../types';

const CrossPostScheduler: React.FC = () => {
  const [caption, setCaption] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['instagram', 'youtube']);
  const [scheduledDate, setScheduledDate] = useState('');
  const [isReel, setIsReel] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  const togglePlatform = (p: Platform) => {
    setSelectedPlatforms(prev => 
      prev.includes(p) ? prev.filter(item => item !== p) : [...prev, p]
    );
  };

  const handlePost = () => {
    setIsPosting(true);
    setTimeout(() => {
      alert(`Content successfully scheduled for: ${selectedPlatforms.join(', ')}`);
      setIsPosting(false);
      setCaption('');
    }, 1500);
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 p-8 rounded-2xl max-w-2xl mx-auto shadow-2xl">
      <h2 className="text-2xl font-bold mb-6">Cross-Platform Composer</h2>
      
      <div className="space-y-6">
        {/* Caption */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">Caption / Hook</label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={4}
            placeholder="What are we creating today?"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          ></textarea>
        </div>

        {/* Media Simulation */}
        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center bg-slate-900/50 cursor-pointer hover:border-slate-500 transition-colors">
          <span className="text-slate-400">📁 Drop video or images here</span>
        </div>

        {/* Platforms */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-3">Post to:</label>
          <div className="flex gap-4">
            {(['youtube', 'instagram', 'tiktok', 'twitter'] as Platform[]).map(p => (
              <button
                key={p}
                onClick={() => togglePlatform(p)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  selectedPlatforms.includes(p) 
                    ? 'border-indigo-500 bg-indigo-500/10 text-white' 
                    : 'border-slate-700 bg-slate-800 text-slate-500 hover:border-slate-600'
                }`}
              >
                {p === 'youtube' && <Icons.YouTube />}
                {p === 'instagram' && <Icons.Instagram />}
                {p === 'tiktok' && <Icons.TikTok />}
                {p === 'twitter' && <Icons.Twitter />}
              </button>
            ))}
          </div>
        </div>

        {/* Reel Toggle */}
        {selectedPlatforms.includes('instagram') && (
          <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700">
            <div>
              <p className="font-semibold text-pink-400 flex items-center gap-2">
                <Icons.Instagram /> Instagram Reels Mode
              </p>
              <p className="text-xs text-slate-500">Format automatically for 9:16 mobile view.</p>
            </div>
            <button 
              onClick={() => setIsReel(!isReel)}
              className={`w-12 h-6 rounded-full transition-colors relative ${isReel ? 'bg-indigo-600' : 'bg-slate-700'}`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${isReel ? 'translate-x-6' : ''}`}></div>
            </button>
          </div>
        )}

        {/* Date/Time */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">Schedule For</label>
          <input
            type="datetime-local"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <button
          onClick={handlePost}
          disabled={isPosting || !caption}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
        >
          {isPosting ? 'Sending...' : 'Schedule Cross-Post'}
        </button>
      </div>
    </div>
  );
};

export default CrossPostScheduler;
