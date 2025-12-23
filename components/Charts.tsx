
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { PLATFORM_COLORS } from '../constants';
import { SocialAccount } from '../types';

interface ChartProps {
  accounts: SocialAccount[];
}

export const ViewsChart: React.FC<ChartProps> = ({ accounts }) => {
  // Generate semi-random trend data based on actual total views for visualization
  const totalViews = accounts.reduce((sum, acc) => sum + acc.views, 0);
  const data = [
    { name: 'Mon', views: totalViews * 0.1 },
    { name: 'Tue', views: totalViews * 0.12 },
    { name: 'Wed', views: totalViews * 0.08 },
    { name: 'Thu', views: totalViews * 0.15 },
    { name: 'Fri', views: totalViews * 0.18 },
    { name: 'Sat', views: totalViews * 0.22 },
    { name: 'Sun', views: totalViews * 0.15 },
  ];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => value > 1000 ? `${(value / 1000).toFixed(1)}k` : value} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
            itemStyle={{ color: '#f8fafc' }}
          />
          <Area type="monotone" dataKey="views" stroke="#818cf8" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DistributionChart: React.FC<ChartProps> = ({ accounts }) => {
  const barData = accounts.map(acc => ({
    name: acc.platform.charAt(0).toUpperCase() + acc.platform.slice(1),
    val: acc.followers,
    color: PLATFORM_COLORS[acc.platform as keyof typeof PLATFORM_COLORS] || '#818cf8'
  }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={barData} layout="vertical" margin={{ left: 20, right: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" hide />
          <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={80} />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
          />
          <Bar dataKey="val" radius={[0, 4, 4, 0]} barSize={30}>
            {barData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
