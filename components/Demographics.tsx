
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MOCK_DEMOGRAPHICS } from '../services/mockData';

const COLORS = ['#818cf8', '#f472b6', '#34d399', '#60a5fa', '#fbbf24'];

const Demographics: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Gender Distribution */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">Gender</h3>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={MOCK_DEMOGRAPHICS.gender}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {MOCK_DEMOGRAPHICS.gender.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2">
          {MOCK_DEMOGRAPHICS.gender.map((g, i) => (
            <div key={i} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
              <span className="text-xs text-slate-400">{g.name} ({g.value}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Age Distribution */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">Age Groups</h3>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_DEMOGRAPHICS.ageGroups}>
              <XAxis dataKey="range" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                 cursor={{ fill: 'transparent' }}
                 contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
              />
              <Bar dataKey="value" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Locations */}
      <div className="bg-slate-800/40 border border-slate-700 p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">Top Locations</h3>
        <div className="space-y-4">
          {MOCK_DEMOGRAPHICS.locations.map((loc, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-200">{loc.name}</span>
                <span className="text-slate-400 font-bold">{loc.value}%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full" 
                  style={{ width: `${(loc.value / MOCK_DEMOGRAPHICS.locations[0].value) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Demographics;
