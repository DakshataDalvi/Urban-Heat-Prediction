import React, { useState, useEffect } from 'react';
import { BarChart3, Layers } from 'lucide-react';
import type { ThermalPoint, ShapFeature } from '../types/data';
import { useFilters } from '../context/FilterContext';
import { loadPredictions, loadRecommendations, filterPoints, loadShapImportance } from '../services/csvDataService';
import { GlassCard } from '../components/common/GlassCard';
import { TemperatureDistChart } from '../charts/TemperatureDistChart';
import { SeverityBreakdownChart } from '../charts/SeverityBreakdownChart';
import { EnvironmentalChart } from '../charts/EnvironmentalChart';
import { SkeletonChart } from '../components/common/SkeletonLoader';

export const AnalysisPage: React.FC = () => {
  const { filters } = useFilters();
  const [allPoints, setAllPoints] = useState<ThermalPoint[]>([]);
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [shapData, setShapData] = useState<ShapFeature[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const [preds, recs, shap] = await Promise.all([loadPredictions(), loadRecommendations(), loadShapImportance()]);
      const recMap = new Map<string, typeof recs[0]>();
      recs.forEach(r => recMap.set(`${r.lat.toFixed(4)}_${r.lng.toFixed(4)}`, r));
      const merged: ThermalPoint[] = preds.map(p => {
        const rec = recMap.get(`${p.lat.toFixed(4)}_${p.lng.toFixed(4)}`);
        return {
          ...p,
          priority: rec?.priority,
          priorityScore: rec?.priority_score,
          recommendation: rec?.recommendation,
        };
      });
      setAllPoints(merged);
      setShapData(shap);
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    let filtered = filterPoints(allPoints, filters);
    if (filters.priority && filters.priority !== 'All Priorities') {
      filtered = filtered.filter(p => p.priority === filters.priority);
    }
    setPoints(filtered);
  }, [filters, allPoints]);

  // Priority distribution
  const priorityCounts = {
    'Very High': points.filter(p => p.priority === 'Very High').length,
    'High':      points.filter(p => p.priority === 'High').length,
    'Medium':    points.filter(p => p.priority === 'Medium').length,
    'Low':       points.filter(p => p.priority === 'Low').length,
  };

  const getShap = (feat: string) => shapData.find(f => f.feature === feat)?.shap_value.toFixed(2) ?? 'N/A';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#16352E]">
            <BarChart3 className="w-4 h-4 text-[#087F5B]" />
            <span>Data Exploration &amp; Spectral Analysis</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EEF5F1] text-[#64756F] border border-[#DCE8E3]">
            Precomputed Landsat 8/9 Indices (NDVI, NDBI, NDWI)
          </span>
        </div>
        <span className="text-xs text-[#64756F]">
          {points.length.toLocaleString()} data points · Filter: <strong className="text-[#14532D]">{filters.city}</strong>
        </span>
      </GlassCard>

      {/* Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LST Distribution */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Predicted LST Distribution</h3>
            <span className="text-xs text-[#64756F]">Binned (°C)</span>
          </div>
          {loading ? <SkeletonChart /> : <TemperatureDistChart points={points} />}
        </GlassCard>

        {/* Heat Level Breakdown */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Heat Level Breakdown</h3>
            <span className="text-xs text-[#64756F]">Severity Share</span>
          </div>
          {loading ? <SkeletonChart /> : <SeverityBreakdownChart points={points} />}
        </GlassCard>

        {/* Environmental Indices */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">NDVI &amp; NDBI vs Predicted LST</h3>
            <span className="text-xs text-[#64756F]">Feature Correlations</span>
          </div>
          {loading ? <SkeletonChart /> : <EnvironmentalChart points={points} />}
        </GlassCard>

        {/* Priority Distribution */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Priority Distribution</h3>
            <span className="text-xs text-[#64756F]">Planning Priority</span>
          </div>
          {loading ? <SkeletonChart /> : (
            <div className="space-y-3 pt-1">
              {Object.entries(priorityCounts).map(([priority, count]) => {
                const total = points.length || 1;
                const pct = Math.round((count / total) * 100);
                const colors: Record<string, string> = {
                  'Very High': '#EF4444',
                  'High':      '#F97316',
                  'Medium':    '#F59E0B',
                  'Low':       '#087F5B',
                };
                return (
                  <div key={priority} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-[#16352E]">{priority} Priority</span>
                      <span className="font-mono text-[#64756F]">{count.toLocaleString()} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 w-full bg-[#EEF5F1] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: colors[priority] }}
                      />
                    </div>
                  </div>
                );
              })}
              {points.filter(p => !p.priority).length > 0 && (
                <p className="text-[11px] text-[#64756F]">
                  * {points.filter(p => !p.priority).length.toLocaleString()} points without priority data
                </p>
              )}
            </div>
          )}
        </GlassCard>
      </div>

      {/* Correlation insights */}
      <GlassCard className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#087F5B]" />
            <span>Spectral Feature Correlations &amp; Physical Insights</span>
          </h3>
          <span className="text-xs text-[#64756F]">EDA Findings</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#087F5B] block">NDVI (Vegetation Index)</span>
            <span className="text-xs font-mono font-bold text-[#087F5B] block">Strong Negative Correlation</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Dense urban green canopy reduces daytime land surface temperature through evapotranspiration and solar shading. SHAP value: {getShap('NDVI')}.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] space-y-1">
            <span className="font-bold text-[#D97706] block">NDBI (Built-Up Index)</span>
            <span className="text-xs font-mono font-bold text-[#D97706] block">Strong Positive Correlation</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Impervious concrete, asphalt, and dark roof surfaces trap thermal radiation, creating concentrated urban heat islands. SHAP value: {getShap('NDBI')}.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] space-y-1">
            <span className="font-bold text-[#0284C7] block">NDWI (Water Index)</span>
            <span className="text-xs font-mono font-bold text-[#0284C7] block">Moderate Negative Correlation</span>
            <p className="text-[#64756F] leading-relaxed text-[11px] mt-1">
              Water bodies and high soil surface moisture content provide localized cooling buffers across coastal and riparian zones. SHAP value: {getShap('NDWI')}.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
