import React from 'react';
import { MapPin, Layers, Crosshair, ArrowRight } from 'lucide-react';
import type { ThermalPoint } from '../types/data';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { EmptyState } from '../components/common/EmptyState';

interface PointInspectorProps {
  point: ThermalPoint | null;
  onClearSelection?: () => void;
  onViewExplanation?: (point: ThermalPoint) => void;
}

export const PointInspector: React.FC<PointInspectorProps> = ({
  point,
  onClearSelection,
  onViewExplanation
}) => {
  if (!point) {
    return (
      <GlassCard className="h-full flex flex-col justify-center">
        <EmptyState
          icon={<Crosshair className="w-7 h-7 text-[#087F5B]" />}
          title="Location Inspector"
          description="Click any hotspot or location marker on the map to view detailed surface indices and predicted LST."
          badgeText="Map Inspector"
        />
      </GlassCard>
    );
  }

  return (
    <GlassCard elevated className="h-full flex flex-col space-y-4 overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-[#EEF5F1] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#DDF5EA] text-[#087F5B]">
              <MapPin className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-[#16352E]">{point.zoneName}</h3>
          </div>
          <p className="text-xs text-[#64756F] mt-0.5">{point.district} · {point.city}</p>
        </div>

        {onClearSelection && (
          <button
            onClick={onClearSelection}
            className="text-[11px] px-2 py-0.5 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-[#64756F] hover:text-[#16352E] border border-[#DCE8E3] transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Primary KPI Row: Predicted LST vs Heat Level */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3]">
          <span className="text-[10px] font-semibold text-[#64756F] uppercase">Predicted LST</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-2xl font-extrabold text-[#087F5B] font-mono">{point.lst}</span>
            <span className="text-xs text-[#64756F]">°C</span>
          </div>
          <p className="text-[10px] text-[#64756F] mt-0.5">Land Surface Temp</p>
        </div>

        <div className="p-3 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3]">
          <span className="text-[10px] font-semibold text-[#64756F] uppercase">Heat Level</span>
          <div className="mt-1">
            <StatusBadge 
              variant={
                point.heatSeverity === 'High' ? 'high' :
                point.heatSeverity === 'Moderate' ? 'moderate' : 'low'
              }
            />
          </div>
          <p className="text-[10px] text-[#64756F] mt-1">Severity Category</p>
        </div>
      </div>

      {/* Spectral Indices (NDVI, NDBI, NDWI) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-[#16352E]">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#087F5B]" />
            <span>Spectral Features</span>
          </span>
          <span className="text-[10px] text-[#64756F] font-mono">Year {point.year}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs text-center">
          <div className="p-2 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3]">
            <span className="text-[10px] font-bold text-[#087F5B] uppercase block">NDVI</span>
            <div className="text-sm font-extrabold font-mono text-[#087F5B] mt-0.5">{point.ndvi}</div>
            <span className="text-[9px] text-[#64756F]">Vegetation</span>
          </div>

          <div className="p-2 rounded-xl bg-[#FEF3C7] border border-[#FDE68A]">
            <span className="text-[10px] font-bold text-[#D97706] uppercase block">NDBI</span>
            <div className="text-sm font-extrabold font-mono text-[#D97706] mt-0.5">{point.ndbi}</div>
            <span className="text-[9px] text-[#64756F]">Built-Up</span>
          </div>

          <div className="p-2 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD]">
            <span className="text-[10px] font-bold text-[#0284C7] uppercase block">NDWI</span>
            <div className="text-sm font-extrabold font-mono text-[#0284C7] mt-0.5">{point.ndwi}</div>
            <span className="text-[9px] text-[#64756F]">Moisture</span>
          </div>
        </div>
      </div>

      {/* Coordinates */}
      <div className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1 text-xs">
        <div className="flex justify-between text-[#64756F]">
          <span>Coordinates:</span>
          <span className="font-mono text-[#16352E]">{point.lat.toFixed(4)}°N, {point.lng.toFixed(4)}°E</span>
        </div>
        <div className="flex justify-between text-[#64756F]">
          <span>Observation Year:</span>
          <span className="font-mono text-[#16352E]">{point.year}</span>
        </div>
      </div>

      {/* Action Button: View AI Explanation */}
      {onViewExplanation && (
        <button
          onClick={() => onViewExplanation(point)}
          className="w-full py-2.5 px-3 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors mt-2"
        >
          <span>View AI Explanation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </GlassCard>
  );
};
