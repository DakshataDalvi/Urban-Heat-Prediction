import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import type { ThermalPoint } from '../types/data';

interface EnvironmentalChartProps {
  points: ThermalPoint[];
}

export const EnvironmentalChart: React.FC<EnvironmentalChartProps> = ({ points }) => {
  const samplePoints = points.slice(0, 6).map(p => ({
    name: p.zoneName.length > 15 ? p.zoneName.substring(0, 15) + '...' : p.zoneName,
    NDVI: p.ndvi,
    NDBI: p.ndbi,
    NDWI: p.ndwi,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={samplePoints} margin={{ top: 10, right: 10, left: -15, bottom: 25 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EEF5F1" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 10 }}
            angle={-20}
            textAnchor="end"
            axisLine={{ stroke: '#DCE8E3' }}
          />
          <YAxis 
            stroke="#64756F" 
            tick={{ fill: '#64756F', fontSize: 11 }}
            axisLine={{ stroke: '#DCE8E3' }}
            domain={[-0.4, 0.9]}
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
          <Legend verticalAlign="top" height={36} iconType="circle" />
          <Bar dataKey="NDVI" name="NDVI (Vegetation)" fill="#087F5B" radius={[3, 3, 0, 0]} />
          <Bar dataKey="NDBI" name="NDBI (Built-up)" fill="#F59E0B" radius={[3, 3, 0, 0]} />
          <Bar dataKey="NDWI" name="NDWI (Water/Moisture)" fill="#38BDF8" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
