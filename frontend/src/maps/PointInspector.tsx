import React from 'react';
import { MapPin, Layers, Crosshair, ArrowRight } from 'lucide-react';
import type { ThermalPoint } from '../types/data';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { EmptyState } from '../components/common/EmptyState';

interface PointInspectorProps {
  point: ThermalPoint | null;
  onClearSelection?: () => void;
  onViewExplanation?: (point?: ThermalPoint) => void;
}

export const PointInspector: React.FC<PointInspectorProps> = ({
  point,
  onClearSelection,
  onViewExplanation,
}) => {
  if (!point) {
    return (
      <GlassCard className="h-full max-h-full min-h-0 flex flex-col justify-center">
        <EmptyState
          icon={<Crosshair className="w-7 h-7 text-[#087F5B]" />}
          title="Location Inspector"
          description="Click any marker on the map to view detailed surface indices, predicted LST, heat level, and planning recommendation."
          badgeText="Map Inspector"
        />
      </GlassCard>
    );
  }

  return (
    <GlassCard elevated className="h-full max-h-full min-h-0 flex flex-col overflow-hidden p-4 sm:p-5">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-[#EEF5F1] pb-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#DDF5EA] text-[#087F5B]">
              <MapPin className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-bold text-[#16352E]">{point.city}</h3>
          </div>
          <p className="text-xs text-[#64756F] mt-0.5">
            {point.lat.toFixed(4)}°N, {point.lng.toFixed(4)}°E · Year {point.year}
          </p>
        </div>

        {onClearSelection && (
          <button
            onClick={onClearSelection}
            className="text-[11px] px-2 py-0.5 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-[#64756F] hover:text-[#16352E] border border-[#DCE8E3] transition-colors cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Scrollable Content Body */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-4 pr-1.5 pt-1">
        {/* Primary KPI Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3]">
          <span className="text-[10px] font-semibold text-[#64756F] uppercase">Predicted LST</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-2xl font-extrabold text-[#087F5B] font-mono">{point.predictedLst}</span>
            <span className="text-xs text-[#64756F]">°C</span>
          </div>
          <p className="text-[10px] text-[#64756F] mt-0.5">XGBoost prediction</p>
        </div>

        <div className="p-3 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3]">
          <span className="text-[10px] font-semibold text-[#64756F] uppercase">Heat Level</span>
          <div className="mt-1">
            <StatusBadge
              variant={
                point.heatSeverity === 'High'     ? 'high' :
                point.heatSeverity === 'Moderate' ? 'moderate' : 'low'
              }
            />
          </div>
          <p className="text-[10px] text-[#64756F] mt-1">Classification</p>
        </div>
      </div>

      {/* Spectral Indices */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-[#16352E]">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#087F5B]" />
            <span>Spectral Features</span>
          </span>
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

      {/* Green City Action Plan */}
      {point.priority && (
        <div className="space-y-4 pt-3 border-t border-[#EEF5F1]">
          <div className="flex items-center gap-1.5 text-sm font-bold text-[#16352E]">
            <span>🌱</span>
            <span>Green City Action Plan</span>
          </div>

          {/* DETECTED CONDITIONS */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider">Detected Conditions</h4>
            <div className="p-3 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3] text-xs space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span>🔥 Predicted LST</span>
                <span className="font-bold text-[#087F5B]">{point.predictedLst}°C</span>
              </div>
              <div className="flex justify-between">
                <span>🌿 NDVI</span>
                <span className="font-bold text-[#087F5B]">{point.ndvi}</span>
              </div>
              <div className="flex justify-between">
                <span>🏙️ NDBI</span>
                <span className="font-bold text-[#D97706]">{point.ndbi}</span>
              </div>
              <div className="flex justify-between">
                <span>💧 NDWI</span>
                <span className="font-bold text-[#0284C7]">{point.ndwi}</span>
              </div>
              <div className="pt-1.5 border-t border-[#DCE8E3]/50 flex justify-between font-sans">
                <span className="text-[#64756F]">Heat Level: <span className="font-bold text-[#16352E] uppercase">{point.heatSeverity}</span></span>
                <span className="text-[#64756F]">Planning Priority: <span className={`font-bold uppercase ${point.priority === 'Very High' || point.priority === 'High' ? 'text-red-700' : 'text-[#16352E]'}`}>{point.priority}</span></span>
              </div>
            </div>
          </div>

          {/* WHY THIS LOCATION IS PRIORITISED */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider">Why this location is prioritised</h4>
            <p className="text-[11px] text-[#16352E] leading-relaxed p-2.5 rounded-xl bg-white border border-[#DCE8E3]">
              {(() => {
                const hasLowNdvi = point.recommendation?.toLowerCase().includes('vegetation') || point.recommendation?.toLowerCase().includes('greenery') || point.recommendation?.toLowerCase().includes('tree') || point.ndvi < 0.2;
                const hasHighNdbi = point.recommendation?.toLowerCase().includes('cool roof') || point.recommendation?.toLowerCase().includes('reflective') || point.ndbi > 0.1;
                const hasLowNdwi = point.recommendation?.toLowerCase().includes('blue-green') || point.recommendation?.toLowerCase().includes('water') || point.ndwi < -0.1;
                
                const conditions = [];
                if (hasLowNdvi) conditions.push("limited vegetation");
                if (hasHighNdbi) conditions.push("strong built-up characteristics");
                if (hasLowNdwi) conditions.push("a low water/moisture indicator");

                if (conditions.length === 0) return "Based on observed indicators, this location has been assessed for potential planning interventions.";
                
                const conditionStr = conditions.length === 1 ? conditions[0] : 
                                   conditions.length === 2 ? `${conditions[0]} and ${conditions[1]}` : 
                                   `${conditions.slice(0, -1).join(', ')}, and ${conditions[conditions.length - 1]}`;
                
                let actionStr = "green-city interventions could be considered.";
                if (hasLowNdvi && !hasHighNdbi && !hasLowNdwi) actionStr = "increasing urban greenery could be prioritised.";
                if (hasHighNdbi && !hasLowNdvi && !hasLowNdwi) actionStr = "cool roofs and reflective surfaces could be considered.";
                if (hasLowNdwi && !hasLowNdvi && !hasHighNdbi) actionStr = "blue-green and water-sensitive planning could be considered.";
                
                return `High predicted surface temperature combined with ${conditionStr} indicates a location where ${actionStr}`;
              })()}
            </p>
          </div>

          {/* SPECIFIC GREEN-CITY INTERVENTIONS */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider">Potential Interventions</h4>
            <div className="space-y-2">
              {(point.recommendation?.toLowerCase().includes('vegetation') || point.recommendation?.toLowerCase().includes('greenery') || point.recommendation?.toLowerCase().includes('tree') || point.ndvi < 0.2) && (
                <div className="p-2.5 rounded-xl bg-[#DDF5EA] border border-[#087F5B]/20">
                  <h5 className="text-[11px] font-bold text-[#087F5B] flex items-center gap-1.5 mb-1">
                    <span>🌳</span> URBAN GREENING
                  </h5>
                  <ul className="text-[10px] text-[#16352E] list-disc list-inside ml-1 mb-1.5 space-y-0.5">
                    <li>Increase tree canopy where feasible</li>
                    <li>Develop roadside greenery</li>
                    <li>Create green pockets/corridors</li>
                    <li>Prioritise suitable open/public spaces</li>
                  </ul>
                  <p className="text-[9px] text-[#087F5B] italic leading-tight">
                    Low vegetation combined with elevated predicted heat makes vegetation-based cooling a relevant planning intervention.
                  </p>
                </div>
              )}

              {(point.recommendation?.toLowerCase().includes('cool roof') || point.recommendation?.toLowerCase().includes('reflective') || point.ndbi > 0.1) && (
                <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#D97706]/20">
                  <h5 className="text-[11px] font-bold text-[#D97706] flex items-center gap-1.5 mb-1">
                    <span>🏠</span> COOL ROOFS & REFLECTIVE SURFACES
                  </h5>
                  <ul className="text-[10px] text-[#16352E] list-disc list-inside ml-1 mb-1.5 space-y-0.5">
                    <li>Consider cool or reflective roofs</li>
                    <li>Consider reflective surface materials where appropriate</li>
                    <li>Reduce heat-absorbing built surfaces</li>
                  </ul>
                  <p className="text-[9px] text-[#D97706] italic leading-tight">
                    High predicted heat combined with strong built-up characteristics makes surface-based heat mitigation a relevant planning option.
                  </p>
                </div>
              )}

              {(point.recommendation?.toLowerCase().includes('blue-green') || point.recommendation?.toLowerCase().includes('water') || point.ndwi < -0.1) && (
                <div className="p-2.5 rounded-xl bg-[#E0F2FE] border border-[#0284C7]/20">
                  <h5 className="text-[11px] font-bold text-[#0284C7] flex items-center gap-1.5 mb-1">
                    <span>💧</span> BLUE-GREEN INFRASTRUCTURE
                  </h5>
                  <ul className="text-[10px] text-[#16352E] list-disc list-inside ml-1 mb-1.5 space-y-0.5">
                    <li>Water-sensitive urban design</li>
                    <li>Vegetation combined with water-management measures</li>
                    <li>Suitable rainwater/green infrastructure interventions</li>
                  </ul>
                  <p className="text-[9px] text-[#0284C7] italic leading-tight">
                    Elevated heat combined with low water/moisture indicators suggests potential value from blue-green planning approaches.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* PRIORITY EXPLANATION */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider flex justify-between">
              <span>Priority Breakdown</span>
              {point.priorityScore !== undefined && <span>Score: {point.priorityScore}</span>}
            </h4>
            <div className="p-2.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3]">
              <div className="space-y-1.5">
                {[
                  { label: 'Heat Severity', width: '50%', color: 'bg-red-400' },
                  { label: 'Vegetation Condition', width: '20%', color: 'bg-green-400' },
                  { label: 'Built-up Condition', width: '20%', color: 'bg-amber-400' },
                  { label: 'Water Condition', width: '10%', color: 'bg-blue-400' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center text-[10px]">
                    <span className="w-28 text-[#64756F]">{item.label}</span>
                    <div className="flex-1 bg-white h-2 rounded-full overflow-hidden border border-[#DCE8E3] flex">
                      <div className={`h-full ${item.color}`} style={{ width: item.width }}></div>
                    </div>
                    <span className="w-8 text-right font-mono text-[#16352E]">{item.width}</span>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-[#64756F] mt-2 italic text-center">
                Priority is a rule-based planning score used to help identify locations that may deserve further consideration.
              </p>
            </div>
          </div>

          {/* FINAL "PLANNING ACTION" */}
          {point.recommendation && (
            <div className="space-y-2 pt-2">
              <h4 className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider flex items-center gap-1.5">
                <span>🎯</span> Recommended Planning Action
              </h4>
              <div className="p-3 rounded-xl bg-[#087F5B] text-white space-y-2">
                <p className="text-xs font-bold leading-tight">{point.recommendation}</p>
                <div className="pt-2 border-t border-white/20">
                  <p className="text-[10px] font-semibold text-white/90 mb-0.5">Why this action?</p>
                  <p className="text-[10px] text-white/80 leading-relaxed">
                    This location shows elevated predicted surface temperature along with {
                      (() => {
                        const hasLowNdvi = point.recommendation?.toLowerCase().includes('vegetation') || point.recommendation?.toLowerCase().includes('greenery') || point.recommendation?.toLowerCase().includes('tree') || point.ndvi < 0.2;
                        const hasHighNdbi = point.recommendation?.toLowerCase().includes('cool roof') || point.recommendation?.toLowerCase().includes('reflective') || point.ndbi > 0.1;
                        const hasLowNdwi = point.recommendation?.toLowerCase().includes('blue-green') || point.recommendation?.toLowerCase().includes('water') || point.ndwi < -0.1;
                        const conditions = [];
                        if (hasLowNdvi) conditions.push("limited vegetation");
                        if (hasHighNdbi) conditions.push("strong built-up characteristics");
                        if (hasLowNdwi) conditions.push("low moisture");
                        if (conditions.length === 0) return "certain environmental conditions";
                        return conditions.length === 1 ? conditions[0] : 
                               conditions.length === 2 ? `${conditions[0]} and ${conditions[1]}` : 
                               `${conditions.slice(0, -1).join(', ')}, and ${conditions[conditions.length - 1]}`;
                      })()
                    }. The system therefore prioritises relevant green-city interventions for further planning consideration.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Coordinates */}
      <div className="p-3 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] text-xs space-y-1">
        <div className="flex justify-between text-[#64756F]">
          <span>Coordinates:</span>
          <span className="font-mono text-[#16352E]">{point.lat.toFixed(5)}°N, {point.lng.toFixed(5)}°E</span>
        </div>
        <div className="flex justify-between text-[#64756F]">
          <span>Observation Year:</span>
          <span className="font-mono text-[#16352E]">{point.year}</span>
        </div>
        {point.lst !== point.predictedLst && (
          <div className="flex justify-between text-[#64756F]">
            <span>Actual LST:</span>
            <span className="font-mono text-[#16352E]">{point.lst}°C</span>
          </div>
        )}
      </div>
      </div>

      {/* Action Button pinned at bottom */}
      {onViewExplanation && (
        <div className="pt-2 border-t border-[#EEF5F1] shrink-0 mt-auto">
          <button
            onClick={() => onViewExplanation(point)}
            className="w-full py-2 px-3 rounded-xl bg-[#087F5B] hover:bg-[#066649] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <span>View AI Insights</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </GlassCard>
  );
};
