import React, { useState, useEffect } from 'react';
import { BrainCircuit, CheckCircle2, ShieldAlert, Cpu, Sparkles, Building2 } from 'lucide-react';
import type { ModelPerformanceMetric } from '../types/data';
import { MOCK_THERMAL_POINTS } from '../data/mockData';
import { api } from '../services/api';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';

export const AIInsightsPage: React.FC = () => {
  const [modelMetrics, setModelMetrics] = useState<ModelPerformanceMetric[]>([]);
  const [selectedPointId, setSelectedPointId] = useState<string>(MOCK_THERMAL_POINTS[0].id);

  useEffect(() => {
    const fetchMetrics = async () => {
      const res = await api.getModelPerformance();
      setModelMetrics(res.data);
    };
    fetchMetrics();
  }, []);

  const selectedPoint = MOCK_THERMAL_POINTS.find(p => p.id === selectedPointId) || MOCK_THERMAL_POINTS[0];

  // Calculated model feature contributions for selected point
  const ndviContrib = selectedPoint.ndvi < 0.20 ? '+1.8°C (Low Vegetation)' : '-1.2°C (Canopy Cover)';
  const ndbiContrib = selectedPoint.ndbi > 0.60 ? '+2.4°C (Built-Up Density)' : '+0.4°C (Moderate Impervious)';
  const ndwiContrib = selectedPoint.ndwi < -0.15 ? '+0.9°C (Moisture Deficit)' : '-0.5°C (Water Proximity)';

  return (
    <div className="space-y-6">
      {/* Top Section: Header & Status */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <BrainCircuit className="w-4 h-4 text-[#087F5B]" />
          <span>AI Model Performance & SHAP Feature Explainability</span>
        </div>
        <StatusBadge variant="demo" />
      </GlassCard>

      {/* SECTION 1: Model Performance Benchmarking */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#087F5B]" />
              <span>Section 1: Machine Learning Model Benchmarks</span>
            </h3>
            <p className="text-xs text-[#64756F]">Evaluating LST regression models on satellite feature dataset</p>
          </div>
          <span className="text-xs font-mono font-semibold text-[#087F5B]">Target: LST (°C)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#16352E]">
            <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
              <tr>
                <th className="py-3 px-4">Algorithm Model</th>
                <th className="py-3 px-4">MAE (°C)</th>
                <th className="py-3 px-4">RMSE (°C)</th>
                <th className="py-3 px-4">R² Score</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F1] font-mono text-[11px]">
              {modelMetrics.map((m) => (
                <tr 
                  key={m.modelName} 
                  className={m.isBest ? 'bg-[#DDF5EA]/50 font-bold border-l-4 border-l-[#087F5B]' : 'hover:bg-[#EEF5F1]/50'}
                >
                  <td className="py-3 px-4 font-sans text-[#16352E]">
                    <div className="flex items-center gap-2">
                      <span>{m.modelName}</span>
                      {m.isBest && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#087F5B] text-white font-semibold">
                          Selected Model
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#16352E]">{m.mae}</td>
                  <td className="py-3 px-4 text-[#16352E]">{m.rmse}</td>
                  <td className="py-3 px-4 text-[#087F5B] font-extrabold">{m.r2}</td>
                  <td className="py-3 px-4 font-sans">
                    {m.isBest ? (
                      <span className="text-[#087F5B] font-semibold flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Best Performance
                      </span>
                    ) : (
                      <span className="text-[#64756F] text-[11px]">Evaluated</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* SECTION 2: Explainable AI (SHAP Feature Importance) */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#087F5B]" />
              <span>Section 2: Global Feature Importance (SHAP Summary)</span>
            </h3>
            <p className="text-xs text-[#64756F]">Relative impact of input features on predicted Land Surface Temperature</p>
          </div>
          <span className="text-xs text-[#64756F] font-mono">SHAP Feature Attribution</span>
        </div>

        {/* Clean Horizontal Bar Representation */}
        <div className="space-y-4 p-3 bg-[#F5F8F6] rounded-xl border border-[#DCE8E3] text-xs">
          {/* Feature 1: NDVI */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-[#087F5B]">NDVI (Vegetation Canopy Index)</span>
              <span className="font-mono text-[#087F5B]">High Impact (34%)</span>
            </div>
            <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden flex">
              <div className="h-full bg-[#087F5B] rounded-full" style={{ width: '85%' }} />
            </div>
          </div>

          {/* Feature 2: NDBI */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-[#D97706]">NDBI (Built-Up Surface Index)</span>
              <span className="font-mono text-[#D97706]">High Impact (29%)</span>
            </div>
            <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden flex">
              <div className="h-full bg-[#F59E0B] rounded-full" style={{ width: '72%' }} />
            </div>
          </div>

          {/* Feature 3: NDWI */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-[#0284C7]">NDWI (Surface Water/Moisture Index)</span>
              <span className="font-mono text-[#0284C7]">Moderate Impact (18%)</span>
            </div>
            <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden flex">
              <div className="h-full bg-[#38BDF8] rounded-full" style={{ width: '52%' }} />
            </div>
          </div>

          {/* Feature 4: Year */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-[#16352E]">Observation Year (Temporal Trend)</span>
              <span className="font-mono text-[#64756F]">Low Impact (11%)</span>
            </div>
            <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden flex">
              <div className="h-full bg-[#0F9F92] rounded-full" style={{ width: '35%' }} />
            </div>
          </div>

          {/* Feature 5: Location */}
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-[#16352E]">Latitude & Longitude Coordinates</span>
              <span className="font-mono text-[#64756F]">Low Impact (8%)</span>
            </div>
            <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden flex">
              <div className="h-full bg-[#64756F] rounded-full" style={{ width: '22%' }} />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* SECTION 3: Why is this location hot? */}
      <GlassCard className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#087F5B]" />
              <span>Section 3: Why is this location hot? (Local Model Contribution)</span>
            </h3>
            <p className="text-xs text-[#64756F]">Inspect individual location model feature contributions</p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs text-[#64756F]">Select Zone:</label>
            <select
              value={selectedPointId}
              onChange={(e) => setSelectedPointId(e.target.value)}
              className="p-1.5 bg-[#EEF5F1] border border-[#DCE8E3] rounded-lg text-xs font-semibold text-[#16352E] focus:outline-none"
            >
              {MOCK_THERMAL_POINTS.map(pt => (
                <option key={pt.id} value={pt.id}>{pt.zoneName} ({pt.city})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Zone Model Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-center space-y-1">
            <span className="text-[10px] text-[#64756F] uppercase block">Predicted LST</span>
            <span className="text-2xl font-bold font-mono text-[#087F5B]">{selectedPoint.lst}°C</span>
            <span className="text-[10px] text-[#64756F] block">{selectedPoint.heatSeverity} Heat Level</span>
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#087F5B] block">NDVI Model Contribution:</span>
            <span className="font-mono text-[#087F5B] font-bold text-xs">{ndviContrib}</span>
            <p className="text-[10px] text-[#64756F]">Baseline NDVI: {selectedPoint.ndvi}</p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#D97706] block">NDBI Model Contribution:</span>
            <span className="font-mono text-[#D97706] font-bold text-xs">{ndbiContrib}</span>
            <p className="text-[10px] text-[#64756F]">Baseline NDBI: {selectedPoint.ndbi}</p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#0284C7] block">NDWI Model Contribution:</span>
            <span className="font-mono text-[#0284C7] font-bold text-xs">{ndwiContrib}</span>
            <p className="text-[10px] text-[#64756F]">Baseline NDWI: {selectedPoint.ndwi}</p>
          </div>
        </div>

        {/* Methodological Disclaimer */}
        <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            <strong>Methodological Note:</strong> SHAP values explain how the machine learning model combines feature inputs to predict surface temperature. They measure model contribution within the model's learned representation; <strong>they do not independently prove direct physical causation.</strong>
          </p>
        </div>
      </GlassCard>
    </div>
  );
};
