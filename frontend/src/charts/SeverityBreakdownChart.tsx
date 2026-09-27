import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import type { ThermalPoint } from '../types/data';

interface SeverityBreakdownChartProps {
  points: ThermalPoint[];
}

export const SeverityBreakdownChart: React.FC<SeverityBreakdownChartProps> = ({ points }) => {
  const counts = { High: 0, Moderate: 0, Low: 0 };
  points.forEach(p => {
    if (counts[p.heatSeverity] !== undefined) {
      counts[p.heatSeverity]++;
    }
  });

  const total = points.length || 1;
  const data = [
    { name: 'High Severity (>38°C)', value: counts.High, color: '#EF4444' },
    { name: 'Moderate (35-38°C)', value: counts.Moderate, color: '#F59E0B' },
    { name: 'Low Severity (<35°C)', value: counts.Low, color: '#087F5B' },
  ].filter(d => d.value > 0);

  return (
    <div className="w-full h-64 flex flex-col justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#DCE8E3',
              borderRadius: '12px',
              color: '#16352E',
              fontSize: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
            }}
            formatter={(value: any) => [`${value} locations (${((Number(value) / total) * 100).toFixed(1)}%)`, 'Count']}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => <span className="text-[#16352E] text-xs font-medium">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
