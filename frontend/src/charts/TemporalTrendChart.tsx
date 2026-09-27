import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { TemporalDataPoint } from '../types/data';

interface TemporalTrendChartProps {
  data: TemporalDataPoint[];
  metric: 'temperature' | 'ndvi' | 'ndbi' | 'ndwi';
}

export const TemporalTrendChart: React.FC<TemporalTrendChartProps> = ({ data, metric }) => {
  const getMetricConfig = () => {
    switch (metric) {
      case 'temperature':
        return {
          yDomain: [33, 42],
          unit: '°C',
          puneKey: 'puneMeanTemp',
          mumbaiKey: 'mumbaiMeanTemp',
          puneLabel: 'Pune Mean LST (°C)',
          mumbaiLabel: 'Mumbai Mean LST (°C)',
          puneColor: '#087F5B',
          mumbaiColor: '#0F9F92'
        };
      case 'ndvi':
        return {
          yDomain: [0.10, 0.40],
          unit: '',
          puneKey: 'puneNdvi',
          mumbaiKey: 'mumbaiNdvi',
          puneLabel: 'Pune Mean NDVI',
          mumbaiLabel: 'Mumbai Mean NDVI',
          puneColor: '#087F5B',
          mumbaiColor: '#0F9F92'
        };
      case 'ndbi':
        return {
          yDomain: [0.35, 0.70],
          unit: '',
          puneKey: 'puneNdbi',
          mumbaiKey: 'mumbaiNdbi',
          puneLabel: 'Pune Mean NDBI',
          mumbaiLabel: 'Mumbai Mean NDBI',
          puneColor: '#F59E0B',
          mumbaiColor: '#EF4444'
        };
      case 'ndwi':
        return {
          yDomain: [-0.15, 0.05],
          unit: '',
          puneKey: 'puneNdwi',
          mumbaiKey: 'mumbaiNdwi',
          puneLabel: 'Pune Mean NDWI',
          mumbaiLabel: 'Mumbai Mean NDWI',
          puneColor: '#38BDF8',
          mumbaiColor: '#0284C7'
        };
    }
  };

  const config = getMetricConfig();

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF5F1" vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
          />
          <YAxis 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
            domain={config.yDomain}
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
            formatter={(val: any) => [`${val}${config.unit}`, 'Value']}
          />
          <Legend verticalAlign="top" height={36} />
          <Line 
            type="monotone" 
            dataKey={config.puneKey} 
            name={config.puneLabel} 
            stroke={config.puneColor} 
            strokeWidth={3}
            dot={{ r: 4, fill: config.puneColor }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey={config.mumbaiKey} 
            name={config.mumbaiLabel} 
            stroke={config.mumbaiColor} 
            strokeWidth={3}
            strokeDasharray="4 4"
            dot={{ r: 4, fill: config.mumbaiColor }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
