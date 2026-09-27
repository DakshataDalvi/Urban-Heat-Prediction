import React, { useEffect, useState } from 'react';
import { Thermometer, Flame, AlertOctagon, Activity, MapPin, Trees, ArrowRight } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import type { ThermalPoint, CityStats } from '../types/data';
import { api } from '../services/api';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { TemperatureDistChart } from '../charts/TemperatureDistChart';
import { InterCityChart } from '../charts/InterCityChart';
import { ThermalMap } from '../maps/ThermalMap';
import { PointInspector } from '../maps/PointInspector';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';

interface OverviewProps {
  onNavigateToPage?: (page: any) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onNavigateToPage }) => {
  const { filters } = useFilters();
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [cityStats, setCityStats] = useState<CityStats[]>([]);
  const [selectedPoint, setSelectedPoint] = useState<ThermalPoint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const pointsRes = await api.getPredictions(filters);
      const statsRes = await api.getCityStatistics();
      setPoints(pointsRes.data);
      setCityStats(statsRes.data);
      if (pointsRes.data.length > 0 && !selectedPoint) {
        setSelectedPoint(pointsRes.data[0]);
      }
      setLoading(false);
    };
    fetchData();
  }, [filters]);

  const totalCount = points.length;
  const meanTemp = totalCount > 0 
    ? (points.reduce((acc, p) => acc + p.lst, 0) / totalCount).toFixed(1)
    : '38.2';
  const peakTemp = totalCount > 0
    ? Math.max(...points.map(p => p.lst)).toFixed(1)
    : '44.8';
  const criticalCount = points.filter(p => p.heatSeverity === 'High').length;
  const highHeatPct = Math.round((criticalCount / (totalCount || 1)) * 100);

  const getMapCenter = (): [number, number] => {
    if (filters.city === 'Pune') return [18.5204, 73.8567];
    if (filters.city === 'Mumbai') return [19.0760, 72.8777];
    return [18.8, 73.3];
  };

  return (
    <div className="space-y-6">
      {/* Top FOUR KPI Cards ONLY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <StatCard
              title="Average LST"
              value={`${meanTemp}°C`}
              icon={<Thermometer className="w-5 h-5" />}
              subtitle="Land Surface Temperature"
              accentColor="forest"
            />

            <StatCard
              title="Peak LST"
              value={`${peakTemp}°C`}
              icon={<Flame className="w-5 h-5" />}
              subtitle="Maximum Hotspot Recorded"
              accentColor="rose"
              badge={<StatusBadge variant="high" customText="Peak Alert" />}
            />

            <StatCard
              title="High Heat Areas"
              value={`${highHeatPct}%`}
              icon={<AlertOctagon className="w-5 h-5" />}
              subtitle={`${criticalCount} of ${totalCount} locations >38°C`}
              accentColor="amber"
            />

            <StatCard
              title="Model Accuracy"
              value="0.84"
              unit="R²"
              icon={<Activity className="w-5 h-5" />}
              subtitle="Tuned XGBoost Regressor"
              accentColor="teal"
            />
          </>
        )}
      </div>

      {/* HERO ELEMENT: Interactive Heat Map */}
      <GlassCard elevated className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEF5F1] pb-3">
          <div>
            <h2 className="text-base font-extrabold text-[#16352E] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#087F5B]" />
              <span>Interactive Spatial Heat Map</span>
            </h2>
            <p className="text-xs text-[#64756F]">
              Satellite-derived land surface temperature hotspots across Mumbai & Pune
            </p>
          </div>

          <button
            onClick={() => onNavigateToPage?.('heatmap')}
            className="text-xs text-[#087F5B] hover:text-[#14532D] font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>Full Map View</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[420px]">
          <div className="lg:col-span-2 h-full">
            <ThermalMap
              points={points}
              selectedPoint={selectedPoint}
              onSelectPoint={(pt) => setSelectedPoint(pt)}
              center={getMapCenter()}
              zoom={filters.city === 'All Regions' ? 9 : 11}
            />
          </div>

          <div className="lg:col-span-1 h-full">
            <PointInspector
              point={selectedPoint}
              onClearSelection={() => setSelectedPoint(null)}
              onViewExplanation={() => onNavigateToPage?.('ai-insights')}
            />
          </div>
        </div>
      </GlassCard>

      {/* Below Map: Heat Distribution & City Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heat Distribution */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Heat Distribution Bins</h3>
            <span className="text-xs text-[#64756F]">LST Range Frequency</span>
          </div>
          {loading ? <SkeletonChart /> : <TemperatureDistChart points={points} />}
        </GlassCard>

        {/* City Comparison Chart */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Mumbai vs Pune Thermal Summary</h3>
            <span className="text-xs text-[#64756F]">Comparative Metrics</span>
          </div>
          {loading ? <SkeletonChart /> : <InterCityChart stats={cityStats} />}
        </GlassCard>
      </div>

      {/* Bottom Section: Highest Heat Areas & Recommended Planning Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highest Heat Areas Table */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Highest Thermal Hotspots</h3>
            <span className="text-xs text-[#64756F]">Priority Monitoring</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#16352E]">
              <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                <tr>
                  <th className="py-2.5 px-3">Location Zone</th>
                  <th className="py-2.5 px-3">City</th>
                  <th className="py-2.5 px-3">LST (°C)</th>
                  <th className="py-2.5 px-3">NDVI</th>
                  <th className="py-2.5 px-3">Heat Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF5F1] font-mono text-[11px]">
                {points.slice(0, 4).map((p) => (
                  <tr key={p.id} className="hover:bg-[#EEF5F1]/50 transition-colors">
                    <td className="py-2.5 px-3 font-sans font-medium text-[#16352E]">{p.zoneName}</td>
                    <td className="py-2.5 px-3 text-[#64756F] font-sans">{p.city}</td>
                    <td className="py-2.5 px-3 font-bold text-[#087F5B]">{p.lst}°C</td>
                    <td className="py-2.5 px-3 text-[#64756F]">{p.ndvi}</td>
                    <td className="py-2.5 px-3 font-sans">
                      <StatusBadge 
                        variant={p.heatSeverity === 'High' ? 'high' : p.heatSeverity === 'Moderate' ? 'moderate' : 'low'} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Recommended Planning Actions Summary */}
        <GlassCard className="space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
              <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
                <Trees className="w-4 h-4 text-[#087F5B]" />
                <span>Recommended Planning Interventions</span>
              </h3>
              <button
                onClick={() => onNavigateToPage?.('planning')}
                className="text-xs text-[#087F5B] hover:text-[#14532D] font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>View All Actions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
                <span className="font-bold text-[#14532D] block">🌳 Urban Tree Canopy Restoration</span>
                <p className="text-[#64756F] leading-relaxed text-[11px]">
                  Target low-NDVI industrial & commercial corridors in Pimpri & Hadapsar to enhance shading and evapotranspiration.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
                <span className="font-bold text-[#14532D] block">🏢 High-Albedo Cool Roof Initiative</span>
                <p className="text-[#64756F] leading-relaxed text-[11px]">
                  Retrofit dense built-up fabric in Dharavi & BKC to reflect solar thermal radiation.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
