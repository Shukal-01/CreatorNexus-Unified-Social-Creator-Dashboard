
import React, { useState } from 'react';
import { generateContentIdeas, generateThumbnailPrompt, generateImage } from '../services/gemini';
import { ContentSuggestion } from '../types';

const ContentStudio: React.FC = () => {
  const [niche, setNiche] = useState('Tech Reviews in Hindi');
  const [ideas, setIdeas] = useState<ContentSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [generatingThumbnail, setGeneratingThumbnail] = useState<number | null>(null);
  const [thumbnails, setThumbnails] = useState<Record<number, string>>({});

  const handleGenerate = async () => {
    setLoading(true);
    const suggestions = await generateContentIdeas(niche);
    setIdeas(suggestions);
    setLoading(false);
  };

  const handleCreateThumbnail = async (index: number, idea: string) => {
    setGeneratingThumbnail(index);
    const prompt = await generateThumbnailPrompt(idea);
    const imgUrl = await generateImage(prompt);
    if (imgUrl) {
      setThumbnails(prev => ({ ...prev, [index]: imgUrl }));
    }
    setGeneratingThumbnail(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700">
        <h2 className="text-xl font-bold mb-4">AI Content Strategy</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="Describe your niche (e.g., Tech Reviews in Hindi)"
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-xl transition-colors"
          >
            {loading ? 'Analyzing Trends...' : 'Generate Viral Hooks'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ideas.map((idea, idx) => (
          <div key={idx} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-indigo-300">{idea.title}</h3>
                <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-full">
                  ~{idea.estimatedReach} reach
                </span>
              </div>
              <p className="text-slate-300 italic mb-4">"{idea.hook}"</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {idea.hashtags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-xs text-slate-400">#{tag}</span>
                ))}
              </div>
            </div>

            {thumbnails[idx] ? (
              <img src={thumbnails[idx]} alt="Thumbnail" className="w-full h-48 object-cover rounded-xl mb-4 border border-slate-600 shadow-lg" />
            ) : (
              <button
                onClick={() => handleCreateThumbnail(idx, idea.title)}
                disabled={generatingThumbnail !== null}
                className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
              >
                {generatingThumbnail === idx ? (
                  <div className="w-4 h-4 border-2 border-indigo-400 border-t-transparent animate-spin rounded-full"></div>
                ) : 'Generate AI Thumbnail'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentStudio;
