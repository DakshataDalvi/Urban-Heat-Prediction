import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { CityStats } from '../types/data';

interface InterCityChartProps {
  stats: CityStats[];
}

export const InterCityChart: React.FC<InterCityChartProps> = ({ stats }) => {
  const chartData = [
    {
      metric: 'Mean LST (°C)',
      Pune: stats.find(s => s.city === 'Pune')?.meanTemp || 0,
      Mumbai: stats.find(s => s.city === 'Mumbai')?.meanTemp || 0,
    },
    {
      metric: 'Peak LST (°C)',
      Pune: stats.find(s => s.city === 'Pune')?.peakTemp || 0,
      Mumbai: stats.find(s => s.city === 'Mumbai')?.peakTemp || 0,
    },
    {
      metric: 'Avg NDVI (x100)',
      Pune: Math.round((stats.find(s => s.city === 'Pune')?.avgNdvi || 0) * 100),
      Mumbai: Math.round((stats.find(s => s.city === 'Mumbai')?.avgNdvi || 0) * 100),
    },
    {
      metric: 'Avg NDBI (x100)',
      Pune: Math.round((stats.find(s => s.city === 'Pune')?.avgNdbi || 0) * 100),
      Mumbai: Math.round((stats.find(s => s.city === 'Mumbai')?.avgNdbi || 0) * 100),
    }
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 15, right: 15, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF5F1" vertical={false} />
          <XAxis 
            dataKey="metric" 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
          />
          <YAxis 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#FFFFFF', 
              borderColor: '#DCE8E3',
              borderRadius: '12px',
              color: '#16352E',
              fontSize: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
            }}
          />
          <Legend verticalAlign="top" height={36} />
          <Bar dataKey="Mumbai" fill="#0F9F92" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Pune" fill="#087F5B" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
