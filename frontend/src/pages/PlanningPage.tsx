import React, { useState } from 'react';
import { Trees, Building2, Droplets, RotateCcw, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { MOCK_THERMAL_POINTS, MOCK_INTERVENTIONS } from '../data/mockData';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';

export const PlanningPage: React.FC = () => {
  const [selectedPointId, setSelectedPointId] = useState<string>(MOCK_THERMAL_POINTS[0].id);
  const [vegDelta, setVegDelta] = useState<number>(0.15);     // +0.15 NDVI
  const [builtDelta, setBuiltDelta] = useState<number>(-0.10); // -0.10 NDBI
  const [moistureDelta, setMoistureDelta] = useState<number>(0.10); // +0.10 NDWI

  const baseline = MOCK_THERMAL_POINTS.find(p => p.id === selectedPointId) || MOCK_THERMAL_POINTS[0];

  // Illustrative response calculation (-1.5°C per +0.1 NDVI, +1.2°C per +0.1 NDBI, -0.8°C per +0.1 NDWI)
  const tempResponseDelta = Number(((vegDelta * -2.2) + (builtDelta * 1.8) + (moistureDelta * -1.2)).toFixed(1));
  const illustrativeScenarioTemp = Number((baseline.lst + tempResponseDelta).toFixed(1));

  const resetScenario = () => {
    setVegDelta(0.15);
    setBuiltDelta(-0.10);
    setMoistureDelta(0.10);
  };

  return (
    <div className="space-y-6">
      {/* Top Section */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <Trees className="w-4 h-4 text-[#087F5B]" />
          <span>Intervention Planning & Green Urban Recommendations</span>
        </div>
        <button
          onClick={resetScenario}
          className="px-3 py-1 rounded-lg bg-[#EEF5F1] hover:bg-[#DDF5EA] text-[#087F5B] text-xs font-semibold flex items-center gap-1.5 border border-[#DCE8E3] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Scenario</span>
        </button>
      </GlassCard>

      {/* Intervention Planning Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Sliders */}
        <GlassCard elevated className="space-y-5">
          <div className="border-b border-[#EEF5F1] pb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#087F5B]" />
              <span>Intervention Scenario Parameters</span>
            </h3>
            <span className="text-[10px] text-[#64756F] font-mono">Select & Adjust</span>
          </div>

          {/* Location Selector */}
          <div className="space-y-1.5">
            <label className="text-xs text-[#64756F] font-semibold">Select Target Location:</label>
            <select
              value={selectedPointId}
              onChange={(e) => setSelectedPointId(e.target.value)}
              className="w-full p-2.5 bg-[#EEF5F1] border border-[#DCE8E3] rounded-xl text-xs font-bold text-[#16352E] focus:outline-none focus:border-[#087F5B] cursor-pointer"
            >
              {MOCK_THERMAL_POINTS.map((pt) => (
                <option key={pt.id} value={pt.id}>
                  {pt.zoneName} ({pt.city}) — Baseline LST: {pt.lst}°C
                </option>
              ))}
            </select>
          </div>

          {/* Current LST Summary */}
          <div className="p-3 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] flex justify-between items-center text-xs">
            <span className="text-[#64756F]">Baseline LST: <strong className="text-[#16352E] font-mono">{baseline.lst}°C</strong></span>
            <span className="text-[#64756F]">NDVI: <strong className="text-[#087F5B] font-mono">{baseline.ndvi}</strong></span>
            <span className="text-[#64756F]">NDBI: <strong className="text-[#D97706] font-mono">{baseline.ndbi}</strong></span>
          </div>

          {/* Potential Interventions Sliders */}
          <div className="space-y-4 pt-1">
            <div className="text-xs font-bold text-[#16352E]">Potential Interventions:</div>

            {/* Slider 1: Tree Canopy */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-1.5 font-medium text-[#087F5B]">
                  <Trees className="w-3.5 h-3.5 text-[#087F5B]" />
                  <span>🌳 Tree & Green Canopy</span>
                </span>
                <span className="font-mono font-bold text-[#087F5B] text-xs">
                  {vegDelta >= 0 ? `+${vegDelta.toFixed(2)}` : vegDelta.toFixed(2)} NDVI
                </span>
              </div>
              <input
                type="range"
                min="-0.30"
                max="0.30"
                step="0.05"
                value={vegDelta}
                onChange={(e) => setVegDelta(parseFloat(e.target.value))}
                className="w-full h-2 bg-[#EEF5F1] rounded-lg appearance-none cursor-pointer accent-[#087F5B]"
              />
            </div>

            {/* Slider 2: Green Roofs & Cool Surfaces */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-1.5 font-medium text-[#D97706]">
                  <Building2 className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>🏢 Cool Roofs & Reflective Surfaces</span>
                </span>
                <span className="font-mono font-bold text-[#D97706] text-xs">
                  {builtDelta >= 0 ? `+${builtDelta.toFixed(2)}` : builtDelta.toFixed(2)} NDBI
                </span>
              </div>
              <input
                type="range"
                min="-0.30"
                max="0.30"
                step="0.05"
                value={builtDelta}
                onChange={(e) => setBuiltDelta(parseFloat(e.target.value))}
                className="w-full h-2 bg-[#EEF5F1] rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
              />
            </div>

            {/* Slider 3: Water Retention */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="flex items-center gap-1.5 font-medium text-[#0284C7]">
                  <Droplets className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>💧 Water Retention & Bioswales</span>
                </span>
                <span className="font-mono font-bold text-[#0284C7] text-xs">
                  {moistureDelta >= 0 ? `+${moistureDelta.toFixed(2)}` : moistureDelta.toFixed(2)} NDWI
                </span>
              </div>
              <input
                type="range"
                min="-0.30"
                max="0.30"
                step="0.05"
                value={moistureDelta}
                onChange={(e) => setMoistureDelta(parseFloat(e.target.value))}
                className="w-full h-2 bg-[#EEF5F1] rounded-lg appearance-none cursor-pointer accent-[#38BDF8]"
              />
            </div>
          </div>
        </GlassCard>

        {/* Right Column: Estimated Change Output */}
        <GlassCard elevated className="space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-[#EEF5F1] pb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#16352E]">Estimated Microclimate Impact</h3>
              <StatusBadge variant="forest" customText="Illustrative Simulation" />
            </div>

            {/* Change Result Box */}
            <div className="p-4 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-center space-y-2">
              <span className="text-xs text-[#64756F] font-semibold uppercase">Predicted LST Trajectory</span>
              <div className="flex items-center justify-center gap-3 font-mono">
                <span className="text-2xl font-extrabold text-[#16352E]">{baseline.lst}°C</span>
                <ArrowRight className="w-5 h-5 text-[#087F5B]" />
                <span className="text-3xl font-extrabold text-[#087F5B]">{illustrativeScenarioTemp}°C</span>
              </div>
              <p className="text-xs font-bold text-[#087F5B]">
                {tempResponseDelta <= 0 ? `${tempResponseDelta}°C Cooling Effect` : `+${tempResponseDelta}°C Heating Effect`}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] text-xs text-[#64756F] leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
              <span>
                <strong>Note:</strong> Simulated outcomes demonstrate prospective planning scenarios for interface preview purposes.
              </span>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* THREE Compact Recommendation Cards Maximum */}
      <div className="space-y-3">
        <div className="text-sm font-extrabold text-[#16352E]">Top 3 Recommended Planning Actions:</div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_INTERVENTIONS.slice(0, 3).map((rec) => (
            <GlassCard key={rec.id} className="space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#EEF5F1] text-[#087F5B] border border-[#DCE8E3]">
                    {rec.category}
                  </span>
                  <StatusBadge variant={rec.priority === 'High' ? 'high' : 'moderate'} customText={rec.priority} />
                </div>
                
                <h4 className="text-xs font-bold text-[#16352E] leading-snug">{rec.title}</h4>
                <p className="text-[11px] text-[#64756F]">{rec.locationName} ({rec.city})</p>

                <div className="p-2.5 rounded-xl bg-[#EEF5F1]/70 border border-[#DCE8E3] text-[11px] space-y-1">
                  <strong className="text-[#14532D] block">Why?</strong>
                  <p className="text-[#64756F] leading-relaxed">{rec.rationale}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#EEF5F1] text-[11px] text-[#087F5B] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Recommended Priority Action</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
