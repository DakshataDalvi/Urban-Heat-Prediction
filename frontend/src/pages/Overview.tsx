import React, { useEffect, useState } from 'react';
import { Thermometer, Flame, AlertOctagon, Activity, MapPin, Trees, ArrowRight, Info } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import type { ThermalPoint, CityStats } from '../types/data';
import {
  loadPredictions,
  loadRecommendations,
  filterPoints,
  computeCityStats,
} from '../services/csvDataService';
import { GlassCard } from '../components/common/GlassCard';
import { StatCard } from '../components/common/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { TemperatureDistChart } from '../charts/TemperatureDistChart';
import { InterCityChart } from '../charts/InterCityChart';
import { ThermalMap } from '../maps/ThermalMap';
import { PointInspector } from '../maps/PointInspector';
import { SkeletonCard, SkeletonChart } from '../components/common/SkeletonLoader';
import { LiveWeatherCard } from '../components/common/LiveWeatherCard';

interface OverviewProps {
  onNavigateToPage?: (page: any) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onNavigateToPage }) => {
  const { filters } = useFilters();
  const [allPoints, setAllPoints] = useState<ThermalPoint[]>([]);
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [cityStats, setCityStats] = useState<CityStats[]>([]);
  const [selectedPoint, setSelectedPoint] = useState<ThermalPoint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data once on mount
  useEffect(() => {
    const init = async () => {
      try {
        const [preds, recs] = await Promise.all([loadPredictions(), loadRecommendations()]);
        // Merge recommendation fields into prediction points where lat/lng match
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
        const stats = computeCityStats(merged, recs);
        setCityStats(stats);
      } catch {
        setError('Failed to load prediction data.');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Apply filters on data change
  useEffect(() => {
    let filtered = filterPoints(allPoints, filters);
    if (filters.priority && filters.priority !== 'All Priorities') {
      filtered = filtered.filter(p => p.priority === filters.priority);
    }
    setPoints(filtered);
    if (filtered.length > 0) setSelectedPoint(filtered[0]);
    else setSelectedPoint(null);
  }, [filters, allPoints]);

  const totalCount = points.length;
  const meanLST = totalCount > 0
    ? (points.reduce((s, p) => s + p.predictedLst, 0) / totalCount).toFixed(1)
    : '—';
  const highHeatCount = points.filter(p => p.heatSeverity === 'High').length;
  const highPriorityCount = points.filter(p => p.priority === 'High' || p.priority === 'Very High').length;

  const getMapCenter = (): [number, number] => {
    if (filters.city === 'Pune')   return [18.5204, 73.8567];
    if (filters.city === 'Mumbai') return [19.0760, 72.8777];
    return [18.8, 73.3];
  };

  // Top hotspots sorted by predicted LST
  const topHotspots = [...points]
    .filter(p => p.heatSeverity === 'High')
    .sort((a, b) => b.predictedLst - a.predictedLst)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Project header */}
      <div className="p-4 rounded-2xl bg-white border border-[#DCE8E3]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-base font-extrabold text-[#16352E]">AI-Based Urban Heat Prediction</h1>
            <p className="text-xs text-[#64756F] mt-0.5">
              Smart Green City Planning · Mumbai &amp; Pune Study Regions · Satellite + Machine Learning
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#64756F] bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg px-2.5 py-1">
            <Info className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />
            <span>Precomputed predictions from Landsat 8/9 Level-2 &amp; XGBoost model (2020–2025)</span>
          </div>
        </div>
      </div>

      {/* Real-Time Meteorological Weather Feed */}
      <LiveWeatherCard 
        initialCity={filters.city === 'Pune' ? 'Pune' : 'Mumbai'} 
      />

      {/* Error */}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertOctagon className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
        ) : (
          <>
            <StatCard
              title="Locations Analysed"
              value={totalCount.toLocaleString()}
              icon={<MapPin className="w-5 h-5" />}
              subtitle="Filtered data points"
              accentColor="forest"
            />
            <StatCard
              title="Avg Predicted LST"
              value={`${meanLST}°C`}
              icon={<Thermometer className="w-5 h-5" />}
              subtitle="Land Surface Temperature"
              accentColor="teal"
            />
            <StatCard
              title="High Heat Locations"
              value={highHeatCount.toLocaleString()}
              icon={<Flame className="w-5 h-5" />}
              subtitle={`${totalCount > 0 ? Math.round((highHeatCount / totalCount) * 100) : 0}% of filtered points`}
              accentColor="rose"
              badge={<StatusBadge variant="high" customText="Alert" />}
            />
            <StatCard
              title="High/Very High Priority"
              value={highPriorityCount.toLocaleString()}
              icon={<Activity className="w-5 h-5" />}
              subtitle="Urgent intervention areas"
              accentColor="amber"
            />
          </>
        )}
      </div>

      {/* From Satellite Data to Green City Action */}
      <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-extrabold text-[#16352E]">From Satellite Data to Green City Action</h2>
          <p className="text-xs text-[#64756F] mt-1">
            Helps urban planners identify heat-prone locations and consider location-specific cooling interventions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#16352E]">
          <span className="px-2 py-1 bg-white rounded-md border border-[#DCE8E3]">Satellite Data</span>
          <ArrowRight className="w-3 h-3 text-[#087F5B]" />
          <span className="px-2 py-1 bg-white rounded-md border border-[#DCE8E3]">NDVI / NDBI / NDWI</span>
          <ArrowRight className="w-3 h-3 text-[#087F5B]" />
          <span className="px-2 py-1 bg-white rounded-md border border-[#DCE8E3]">ML-Based LST Prediction</span>
          <ArrowRight className="w-3 h-3 text-[#087F5B]" />
          <span className="px-2 py-1 bg-white rounded-md border border-[#DCE8E3]">Heat & Priority Assessment</span>
          <ArrowRight className="w-3 h-3 text-[#087F5B]" />
          <span className="px-2 py-1 bg-[#087F5B] text-white rounded-md shadow-sm">Green City Action</span>
        </div>
      </div>

      {/* Interactive Heat Map */}
      <GlassCard elevated className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEF5F1] pb-3">
          <div>
            <h2 className="text-base font-extrabold text-[#16352E] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#087F5B]" />
              <span>Interactive Spatial Heat Map</span>
            </h2>
            <p className="text-xs text-[#64756F]">
              Satellite-derived LST hotspots across Mumbai &amp; Pune — {totalCount.toLocaleString()} locations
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 xl:col-span-8 h-[420px] sm:h-[460px] lg:h-[520px] w-full relative">
            {loading ? (
              <div className="h-full bg-[#EEF5F1] rounded-2xl animate-pulse flex items-center justify-center text-xs text-[#64756F]">
                Loading spatial heat map...
              </div>
            ) : (
              <ThermalMap
                points={points}
                selectedPoint={selectedPoint}
                onSelectPoint={pt => setSelectedPoint(pt)}
                center={getMapCenter()}
                zoom={filters.city === 'All Regions' ? 9 : 11}
              />
            )}
          </div>
          <div className="lg:col-span-5 xl:col-span-4 h-[460px] lg:h-[520px] min-h-0 flex flex-col">
            <PointInspector
              point={selectedPoint}
              onClearSelection={() => setSelectedPoint(null)}
              onViewExplanation={() => onNavigateToPage?.('ai-insights')}
            />
          </div>
        </div>
      </GlassCard>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Heat Level Distribution</h3>
            <span className="text-xs text-[#64756F]">Predicted LST Bins</span>
          </div>
          {loading ? <SkeletonChart /> : <TemperatureDistChart points={points} />}
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Mumbai vs Pune Summary</h3>
            <span className="text-xs text-[#64756F]">Comparative Metrics</span>
          </div>
          {loading ? <SkeletonChart /> : <InterCityChart stats={cityStats} />}
        </GlassCard>
      </div>

      {/* Hotspot table + Recommendations summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highest heat areas */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E]">Highest Heat Locations</h3>
            <span className="text-xs text-[#64756F]">Top by Predicted LST</span>
          </div>
          {loading ? <SkeletonChart height="h-40" /> : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[#16352E]">
                <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
                  <tr>
                    <th className="py-2.5 px-3">City</th>
                    <th className="py-2.5 px-3">Predicted LST</th>
                    <th className="py-2.5 px-3">NDVI</th>
                    <th className="py-2.5 px-3">Heat Level</th>
                    <th className="py-2.5 px-3">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF5F1]">
                  {topHotspots.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-4 px-3 text-center text-[#64756F]">No data matching current filters</td>
                    </tr>
                  ) : topHotspots.map(p => (
                    <tr key={p.id} className="hover:bg-[#EEF5F1]/50 transition-colors cursor-pointer"
                        onClick={() => setSelectedPoint(p)}>
                      <td className="py-2.5 px-3 font-medium text-[#16352E]">{p.city}</td>
                      <td className="py-2.5 px-3 font-bold text-[#087F5B] font-mono">{p.predictedLst}°C</td>
                      <td className="py-2.5 px-3 text-[#64756F] font-mono">{p.ndvi}</td>
                      <td className="py-2.5 px-3">
                        <StatusBadge variant={p.heatSeverity === 'High' ? 'high' : p.heatSeverity === 'Moderate' ? 'moderate' : 'low'} />
                      </td>
                      <td className="py-2.5 px-3 text-[11px]">
                        {p.priority ? (
                          <span className={`px-1.5 py-0.5 rounded font-semibold ${
                            p.priority === 'Very High' ? 'bg-red-100 text-red-700' :
                            p.priority === 'High'      ? 'bg-orange-100 text-orange-700' :
                            p.priority === 'Medium'    ? 'bg-amber-100 text-amber-700' :
                                                         'bg-green-100 text-green-700'
                          }`}>{p.priority}</span>
                        ) : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </GlassCard>

        {/* Recommended interventions summary */}
        <GlassCard className="space-y-3 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
              <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
                <Trees className="w-4 h-4 text-[#087F5B]" />
                <span>Smart Green-City Recommendations</span>
              </h3>
              <button
                onClick={() => onNavigateToPage?.('planning')}
                className="text-xs text-[#087F5B] hover:text-[#14532D] font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { icon: '🌳', title: 'Tree plantation + urban greenery', desc: 'Target low-NDVI, high-heat corridors with tree plantation, green corridors, and urban greenery to reduce LST.' },
                { icon: '🏢', title: 'Cool roofs + cool pavements', desc: 'High-albedo reflective roofing and permeable cool pavements for densely built-up areas with high NDBI.' },
                { icon: '💧', title: 'Blue-green infrastructure', desc: 'Bioswales, constructed wetlands, and water-sensitive urban design to address moisture deficits (low NDWI).' },
              ].map((rec, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
                  <span className="font-bold text-[#14532D] block">{rec.icon} {rec.title}</span>
                  <p className="text-[#64756F] leading-relaxed text-[11px]">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-[11px] text-[#64756F] leading-relaxed">
            <strong className="text-[#16352E]">Disclaimer:</strong> These are rule-based decision-support suggestions derived from satellite indicators and predicted LST. They are intended to support urban planning analysis and are not a substitute for detailed field surveys or engineering assessment.
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
