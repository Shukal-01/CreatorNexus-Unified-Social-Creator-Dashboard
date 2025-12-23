
import React from 'react';
import { Platform } from '../types';
import { PLATFORM_COLORS } from '../constants';

const ContentCalendar: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['09:00', '12:00', '15:00', '18:00', '21:00'];
  
  const mockEvents = [
    { day: 'Mon', hour: '18:00', platform: 'youtube', type: 'Short', title: 'Tech Unboxing' },
    { day: 'Wed', hour: '12:00', platform: 'instagram', type: 'Reel', title: 'Behind Scenes' },
    { day: 'Fri', hour: '21:00', platform: 'twitter', type: 'Thread', title: 'AI Trends' },
    { day: 'Sat', hour: '15:00', platform: 'tiktok', type: 'Video', title: 'Life Hack' },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
        <h3 className="font-black text-xl flex items-center gap-2 text-white">
          📅 AI Content Calendar
        </h3>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-xs font-bold px-4 py-2 rounded-xl transition-all">
          Generate Schedule +
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-4 border border-slate-800 bg-slate-900/50"></th>
              {days.map(day => (
                <th key={day} className="p-4 border border-slate-800 text-slate-400 font-bold uppercase text-[10px] tracking-widest">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {hours.map(hour => (
              <tr key={hour}>
                <td className="p-4 border border-slate-800 text-slate-500 font-mono text-[10px] whitespace-nowrap">{hour}</td>
                {days.map(day => {
                  const event = mockEvents.find(e => e.day === day && e.hour === hour);
                  return (
                    <td key={`${day}-${hour}`} className="p-2 border border-slate-800 min-w-[140px] h-24">
                      {event ? (
                        <div 
                          className="p-3 rounded-xl h-full border border-white/10 shadow-lg relative overflow-hidden group cursor-pointer hover:scale-105 transition-transform"
                          style={{ backgroundColor: `${PLATFORM_COLORS[event.platform as keyof typeof PLATFORM_COLORS]}20` }}
                        >
                          <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: PLATFORM_COLORS[event.platform as keyof typeof PLATFORM_COLORS] }}></div>
                          <p className="text-[10px] font-black uppercase mb-1" style={{ color: PLATFORM_COLORS[event.platform as keyof typeof PLATFORM_COLORS] }}>{event.type}</p>
                          <p className="text-xs font-bold text-white truncate">{event.title}</p>
                          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-slate-300">Edit</span>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full rounded-xl border border-dashed border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-center cursor-pointer group">
                           <span className="text-slate-700 group-hover:text-slate-500 transition-colors">+</span>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContentCalendar;
