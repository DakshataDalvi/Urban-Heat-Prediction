import React, { useState, useEffect } from 'react';
import { BarChart3, Layers } from 'lucide-react';
import type { ThermalPoint, TemporalDataPoint } from '../types/data';
import { useFilters } from '../context/FilterContext';
import { api } from '../services/api';
import { GlassCard } from '../components/common/GlassCard';
import { TemperatureDistChart } from '../charts/TemperatureDistChart';
import { SeverityBreakdownChart } from '../charts/SeverityBreakdownChart';
import { EnvironmentalChart } from '../charts/EnvironmentalChart';
import { TemporalTrendChart } from '../charts/TemporalTrendChart';
import { SkeletonChart } from '../components/common/SkeletonLoader';

export const AnalysisPage: React.FC = () => {
  const { filters } = useFilters();
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [temporalData, setTemporalData] = useState<TemporalDataPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const pointsRes = await api.getPredictions(filters);
      const temporalRes = await api.getTemporalData();
      setPoints(pointsRes.data);
      setTemporalData(temporalRes.data);
      setLoading(false);
    };
    fetchData();
  }, [filters]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <BarChart3 className="w-4 h-4 text-[#087F5B]" />
          <span>Microclimate Analytical Intelligence & Spectral Correlations</span>
        </div>
        <span className="text-xs text-[#64756F]">
          Active Filter: <strong className="text-[#14532D]">{filters.city}</strong> ({filters.year})
        </span>
      </GlassCard>

      {/* 2-Column Responsive Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LST Frequency Bins */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">LST Frequency Distribution</h3>
            <span className="text-xs text-[#64756F]">Binned (°C)</span>
          </div>
          {loading ? <SkeletonChart /> : <TemperatureDistChart points={points} />}
        </GlassCard>

        {/* Heat Severity Breakdown */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Heat Level Breakdown</h3>
            <span className="text-xs text-[#64756F]">Severity Share</span>
          </div>
          {loading ? <SkeletonChart /> : <SeverityBreakdownChart points={points} />}
        </GlassCard>

        {/* Environmental Indices Comparison */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Spectral Indices vs LST</h3>
            <span className="text-xs text-[#64756F]">NDVI / NDBI / NDWI</span>
          </div>
          {loading ? <SkeletonChart /> : <EnvironmentalChart points={points} />}
        </GlassCard>

        {/* Multi-Year Temporal Trajectory */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Multi-Year LST Trajectory (2021–2024)</h3>
            <span className="text-xs text-[#64756F]">Mumbai vs Pune</span>
          </div>
          {loading ? <SkeletonChart /> : <TemporalTrendChart data={temporalData} metric="temperature" />}
        </GlassCard>
      </div>

      {/* Correlation Matrix & Domain Findings Card */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#087F5B]" />
            <span>Spectral Correlation Matrix & Physical Insights</span>
          </h3>
          <span className="text-xs text-[#64756F]">Statistical Summary</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#087F5B] block">NDVI (Vegetation Index)</span>
            <span className="text-xs font-mono font-bold text-[#087F5B] block">Strong Negative Correlation (-0.72)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Dense urban green canopy reduces daytime land surface temperature through evapotranspiration and solar shading.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] space-y-1">
            <span className="font-bold text-[#D97706] block">NDBI (Built-Up Index)</span>
            <span className="text-xs font-mono font-bold text-[#D97706] block">Strong Positive Correlation (+0.81)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Impervious concrete, asphalt, and dark roof surfaces trap thermal radiation, creating concentrated urban heat islands.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] space-y-1">
            <span className="font-bold text-[#0284C7] block">NDWI (Water Index)</span>
            <span className="text-xs font-mono font-bold text-[#0284C7] block">Moderate Negative Correlation (-0.58)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Water bodies and high soil surface moisture content provide localized cooling buffers across coastal and riparian zones.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
