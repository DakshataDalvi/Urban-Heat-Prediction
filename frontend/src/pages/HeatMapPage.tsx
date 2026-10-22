import React, { useState, useEffect } from 'react';
import { MapPin, Info, AlertTriangle } from 'lucide-react';
import type { ThermalPoint } from '../types/data';
import { useFilters } from '../context/FilterContext';
import {
  loadPredictions,
  loadRecommendations,
  filterPoints,
} from '../services/csvDataService';
import { ThermalMap } from '../maps/ThermalMap';
import { PointInspector } from '../maps/PointInspector';
import { GlassCard } from '../components/common/GlassCard';

interface HeatMapPageProps {
  onNavigateToPage?: (page: any) => void;
}

export const HeatMapPage: React.FC<HeatMapPageProps> = ({ onNavigateToPage }) => {
  const { filters } = useFilters();
  const [allPoints, setAllPoints] = useState<ThermalPoint[]>([]);
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [selectedPoint, setSelectedPoint] = useState<ThermalPoint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const [preds, recs] = await Promise.all([loadPredictions(), loadRecommendations()]);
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
    if (filtered.length > 0 && !selectedPoint) setSelectedPoint(filtered[0]);
    else if (filtered.length === 0) setSelectedPoint(null);
  }, [filters, allPoints]);

  const getMapCenter = (): [number, number] => {
    if (filters.city === 'Pune')   return [18.5204, 73.8567];
    if (filters.city === 'Mumbai') return [19.0760, 72.8777];
    return [18.8, 73.3];
  };

  const heatCounts = {
    High:     points.filter(p => p.heatSeverity === 'High').length,
    Moderate: points.filter(p => p.heatSeverity === 'Moderate').length,
    Low:      points.filter(p => p.heatSeverity === 'Low').length,
  };

  return (
    <div className="space-y-4 flex flex-col">
      {/* Toolbar */}
      <GlassCard className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#16352E]">
            <MapPin className="w-4 h-4 text-[#087F5B]" />
            <span>Interactive Heat Map — {points.length.toLocaleString()} locations</span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EEF5F1] text-[#64756F] border border-[#DCE8E3]">
            Precomputed Satellite Observations (Landsat 8/9, 2020–2025)
          </span>
        </div>

        <div className="flex items-center gap-4 flex-wrap text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
            <span className="text-[#64756F]">High: <strong className="text-[#16352E]">{heatCounts.High.toLocaleString()}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
            <span className="text-[#64756F]">Moderate: <strong className="text-[#16352E]">{heatCounts.Moderate.toLocaleString()}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#087F5B]" />
            <span className="text-[#64756F]">Low: <strong className="text-[#16352E]">{heatCounts.Low.toLocaleString()}</strong></span>
          </div>
        </div>
      </GlassCard>

      {/* Map + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[550px]">
        <div className="lg:col-span-2 flex flex-col space-y-3">
          <div className="flex-1 relative min-h-[480px]">
            {loading ? (
              <div className="h-full min-h-[480px] bg-[#EEF5F1] rounded-2xl animate-pulse flex items-center justify-center text-[#64756F] text-xs">
                Loading map data...
              </div>
            ) : points.length === 0 ? (
              <div className="h-full min-h-[480px] bg-[#EEF5F1] rounded-2xl flex items-center justify-center gap-2 text-[#64756F] text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                No data points match current filters. Try adjusting your filters.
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

          <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] text-xs text-[#64756F] flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />
              <span>Click any marker to view location details in the Inspector panel. Map auto-fits to filtered data.</span>
            </div>
            <span className="text-[10px] font-mono">CartoDB Positron · Leaflet</span>
          </div>
        </div>

        <div className="lg:col-span-1 min-h-[480px]">
          <PointInspector
            point={selectedPoint}
            onClearSelection={() => setSelectedPoint(null)}
            onViewExplanation={() => onNavigateToPage?.('ai-insights')}
          />
        </div>
      </div>
    </div>
  );
};
