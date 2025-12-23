
import React, { useState, useRef, useEffect } from 'react';
import { negotiateBrandDeal } from '../services/gemini';
import { ChatMessage, SocialAccount } from '../types';

interface BrandNegotiatorProps {
  linkedAccounts?: SocialAccount[];
}

const BrandNegotiator: React.FC<BrandNegotiatorProps> = ({ linkedAccounts = [] }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "I am a Senior Marketing Manager. We are interested in your profile for our upcoming 2025 tech campaign. Based on your metrics, what would be your rate for a single dedicated integration?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await negotiateBrandDeal(messages, userMsg, linkedAccounts);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm checking our budget allocation. Please provide your best quote." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-slate-900/80 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
      <div className="bg-slate-800 p-6 border-b border-slate-700 flex justify-between items-center">
        <div>
          <h3 className="font-black text-indigo-400 flex items-center gap-2">🤝 AI Brand Negotiator</h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Simulating Actual Brand Managers</p>
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/20' : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
            }`}>
              <p className="text-sm leading-relaxed">{m.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="w-8 h-4 bg-slate-800 rounded animate-pulse"></div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-800/80 border-t border-slate-700">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Counter offer or pitch your value..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-2xl px-5 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button onClick={handleSend} className="bg-indigo-600 px-6 rounded-2xl hover:bg-indigo-700 transition-all text-white font-bold">Send</button>
        </div>
      </div>
    </div>
  );
};

export default BrandNegotiator;
