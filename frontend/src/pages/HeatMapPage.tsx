import React, { useState, useEffect } from 'react';
import { MapPin, Info } from 'lucide-react';
import type { ThermalPoint } from '../types/data';
import { useFilters } from '../context/FilterContext';
import { api } from '../services/api';
import { ThermalMap } from '../maps/ThermalMap';
import { PointInspector } from '../maps/PointInspector';
import { GlassCard } from '../components/common/GlassCard';

interface HeatMapPageProps {
  onNavigateToPage?: (page: any) => void;
}

export const HeatMapPage: React.FC<HeatMapPageProps> = ({ onNavigateToPage }) => {
  const { filters } = useFilters();
  const [points, setPoints] = useState<ThermalPoint[]>([]);
  const [selectedPoint, setSelectedPoint] = useState<ThermalPoint | null>(null);
  const [viewMode, setViewMode] = useState<'predicted' | 'severity'>('predicted');

  useEffect(() => {
    const fetchMapPoints = async () => {
      const res = await api.getPredictions(filters);
      setPoints(res.data);
      if (res.data.length > 0 && !selectedPoint) {
        setSelectedPoint(res.data[0]);
      }
    };
    fetchMapPoints();
  }, [filters]);

  const getMapCenter = (): [number, number] => {
    if (filters.city === 'Pune') return [18.5204, 73.8567];
    if (filters.city === 'Mumbai') return [19.0760, 72.8777];
    return [18.8, 73.3];
  };

  const mapZoom = filters.city === 'All Regions' ? 9 : 11;

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Top Map Toolbar Controls */}
      <GlassCard className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <MapPin className="w-4 h-4 text-[#087F5B]" />
          <span>Spatial Heat Map Controls</span>
        </div>

        <div className="flex items-center gap-3 flex-wrap text-xs">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1.5 bg-[#EEF5F1] p-1 rounded-xl border border-[#DCE8E3]">
            <span className="text-[#64756F] text-[11px] px-2">View:</span>
            <button
              onClick={() => setViewMode('predicted')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'predicted' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Predicted LST
            </button>
            <button
              onClick={() => setViewMode('severity')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'severity' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#64756F] hover:text-[#16352E]'
              }`}
            >
              Heat Level
            </button>
          </div>

          <span className="text-[#64756F] text-xs">
            Points: <strong className="text-[#16352E] font-mono">{points.length}</strong>
          </span>
        </div>
      </GlassCard>

      {/* Hero Map + Inspector Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[550px]">
        <div className="lg:col-span-2 flex flex-col space-y-3">
          <div className="flex-1 relative min-h-[480px]">
            <ThermalMap
              points={points}
              selectedPoint={selectedPoint}
              onSelectPoint={(pt) => setSelectedPoint(pt)}
              center={getMapCenter()}
              zoom={mapZoom}
            />
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] text-xs text-[#64756F] flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />
              <span>Click any hotspot marker to view local thermal attributes in the Location Inspector.</span>
            </div>
            <span className="text-[10px] text-[#64756F] font-mono">CartoDB Positron GIS Tiles</span>
          </div>
        </div>

        <div className="lg:col-span-1 h-full min-h-[480px]">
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
