import React, { useState, useEffect } from 'react';
import { GitCompare, Building, Info } from 'lucide-react';
import type { CityStats } from '../types/data';
import { api } from '../services/api';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { InterCityChart } from '../charts/InterCityChart';
import { SkeletonChart } from '../components/common/SkeletonLoader';

export const CompareCitiesPage: React.FC = () => {
  const [cityStats, setCityStats] = useState<CityStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      const res = await api.getCityStatistics();
      setCityStats(res.data);
      setLoading(false);
    };
    fetchStats();
  }, []);

  const pune = cityStats.find(s => s.city === 'Pune');
  const mumbai = cityStats.find(s => s.city === 'Mumbai');

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <GitCompare className="w-4 h-4 text-[#087F5B]" />
          <span>Inter-City Comparative Benchmarking (Mumbai vs. Pune)</span>
        </div>
        <StatusBadge variant="demo" />
      </GlassCard>

      {/* ONE Clean Summary Table */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-[#087F5B]" />
            <h3 className="text-base font-bold text-[#16352E]">Comparative Microclimate Metric Summary</h3>
          </div>
          <span className="text-xs text-[#64756F]">Study Sample Averages</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#16352E]">
            <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
              <tr>
                <th className="py-3 px-4">Metric</th>
                <th className="py-3 px-4 font-bold text-[#0F9F92]">Mumbai Metropolitan</th>
                <th className="py-3 px-4 font-bold text-[#087F5B]">Pune Region</th>
                <th className="py-3 px-4">Observed Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F1] font-mono text-[11px]">
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average LST (°C)</td>
                <td className="py-3 px-4 text-[#0F9F92] font-bold">{mumbai?.meanTemp || 38.1}°C</td>
                <td className="py-3 px-4 text-[#087F5B] font-bold">{pune?.meanTemp || 37.0}°C</td>
                <td className="py-3 px-4 text-[#64756F]">Mumbai +1.1°C</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Peak LST (°C)</td>
                <td className="py-3 px-4 text-[#EF4444] font-bold">{mumbai?.peakTemp || 42.0}°C</td>
                <td className="py-3 px-4 text-[#EF4444] font-bold">{pune?.peakTemp || 41.5}°C</td>
                <td className="py-3 px-4 text-[#64756F]">Mumbai +0.5°C</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">High Heat Areas Share (%)</td>
                <td className="py-3 px-4 text-[#D97706] font-bold">{mumbai?.highHeatPct || 62.5}%</td>
                <td className="py-3 px-4 text-[#D97706] font-bold">{pune?.highHeatPct || 50.0}%</td>
                <td className="py-3 px-4 text-[#64756F]">Mumbai +12.5%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDVI (Vegetation)</td>
                <td className="py-3 px-4 text-[#087F5B]">{mumbai?.avgNdvi || 0.20}</td>
                <td className="py-3 px-4 text-[#087F5B]">{pune?.avgNdvi || 0.25}</td>
                <td className="py-3 px-4 text-[#64756F]">Pune +0.05</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDBI (Built-Up)</td>
                <td className="py-3 px-4 text-[#D97706]">{mumbai?.avgNdbi || 0.62}</td>
                <td className="py-3 px-4 text-[#D97706]">{pune?.avgNdbi || 0.51}</td>
                <td className="py-3 px-4 text-[#64756F]">Mumbai +0.11</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-semibold text-[#16352E]">Average NDWI (Moisture)</td>
                <td className="py-3 px-4 text-[#0284C7]">{mumbai?.avgNdwi || -0.05}</td>
                <td className="py-3 px-4 text-[#0284C7]">{pune?.avgNdwi || -0.08}</td>
                <td className="py-3 px-4 text-[#64756F]">Mumbai +0.03</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Supporting Chart */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
          <h3 className="text-sm font-bold text-[#16352E]">Side-by-Side Metric Comparison</h3>
          <span className="text-xs text-[#64756F]">Mumbai vs Pune</span>
        </div>

        {loading ? <SkeletonChart height="h-72" /> : <InterCityChart stats={cityStats} />}
      </GlassCard>

      {/* Neutral Scientific Note */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Neutral Geographic Context:</strong> Coastal (Mumbai) and inland plateau (Pune) settings feature distinct humidity, sea breeze, and topography dynamics. Observed sample differences reflect current dataset records without asserting causation.
        </p>
      </div>
    </div>
  );
};
