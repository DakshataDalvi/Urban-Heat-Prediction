import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from 'recharts';
import type { ThermalPoint } from '../types/data';

interface TemperatureDistChartProps {
  points: ThermalPoint[];
}

export const TemperatureDistChart: React.FC<TemperatureDistChartProps> = ({ points }) => {
  const bins = [
    { range: '< 34°C', count: 0, color: '#087F5B' },
    { range: '34 - 36°C', count: 0, color: '#0F9F92' },
    { range: '36 - 38°C', count: 0, color: '#F59E0B' },
    { range: '38 - 40°C', count: 0, color: '#F97316' },
    { range: '> 40°C', count: 0, color: '#EF4444' },
  ];

  points.forEach(p => {
    // using predictedLst as it is the ML output focus
    const val = p.predictedLst;
    if (val < 34) bins[0].count++;
    else if (val < 36) bins[1].count++;
    else if (val < 38) bins[2].count++;
    else if (val < 40) bins[3].count++;
    else bins[4].count++;
  });

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bins} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF5F1" vertical={false} />
          <XAxis 
            dataKey="range" 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
          />
          <YAxis 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
            allowDecimals={false}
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
            formatter={(value: any) => [`${value} locations`, 'Frequency']}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {bins.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
