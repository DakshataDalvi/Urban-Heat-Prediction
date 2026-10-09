import React from 'react';
import { BrainCircuit, CheckCircle2, ShieldAlert, Cpu, Sparkles } from 'lucide-react';
import type { ModelPerformanceMetric, ShapFeature } from '../types/data';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';

const SHAP_COLORS: Record<string, string> = {
  year:      '#5B6CF5',
  NDVI:      '#087F5B',
  NDWI:      '#0284C7',
  NDBI:      '#F59E0B',
  longitude: '#64756F',
  latitude:  '#9CA3AF',
};

const SHAP_LABELS: Record<string, string> = {
  year:      'Year (Temporal Trend)',
  NDVI:      'NDVI (Vegetation Canopy)',
  NDWI:      'NDWI (Surface Moisture)',
  NDBI:      'NDBI (Built-Up Surface)',
  longitude: 'Longitude (Spatial)',
  latitude:  'Latitude (Spatial)',
};

const STATIC_METRICS: ModelPerformanceMetric[] = [
  { modelName: 'Linear Regression', mae: 4.8859, rmse: 6.1916, r2: 0.352, isBest: false },
  { modelName: 'Decision Tree', mae: 3.952, rmse: 5.7103, r2: 0.449, isBest: false },
  { modelName: 'Random Forest Tuned', mae: 3.1397, rmse: 4.18, r2: 0.705, isBest: false },
  { modelName: 'XGBoost Tuned', mae: 3.08, rmse: 4.06, r2: 0.722, isBest: true },
];

const STATIC_SHAP: ShapFeature[] = [
  { feature: 'year', shap_value: 3.4928, pct: 33.9 },
  { feature: 'NDVI', shap_value: 2.9907, pct: 29 },
  { feature: 'NDWI', shap_value: 1.982, pct: 19.2 },
  { feature: 'NDBI', shap_value: 0.8516, pct: 8.3 },
  { feature: 'latitude', shap_value: 0.4723, pct: 4.6 },
  { feature: 'longitude', shap_value: 0.5198, pct: 5 }
].sort((a, b) => b.shap_value - a.shap_value);

export const AIInsightsPage: React.FC = () => {
  const modelMetrics = STATIC_METRICS;
  const shapFeatures = STATIC_SHAP;
  const maxShap = shapFeatures[0].shap_value;

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <BrainCircuit className="w-4 h-4 text-[#087F5B]" />
          <span>AI Model Performance &amp; SHAP Feature Explainability</span>
        </div>
        <StatusBadge variant="forest" customText="Week 4–5 Results" />
      </GlassCard>

      {/* Section 1: Model Performance */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#087F5B]" />
              <span>Section 1: ML Model Benchmarks</span>
            </h3>
            <p className="text-xs text-[#64756F]">Baseline and tuned models evaluated on LST regression task</p>
          </div>
          <span className="text-xs font-mono font-semibold text-[#087F5B]">Target: LST (°C)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#16352E]">
            <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
              <tr>
                <th className="py-3 px-4">Algorithm</th>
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
                  className={m.isBest
                    ? 'bg-[#DDF5EA]/50 font-bold border-l-4 border-l-[#087F5B]'
                    : 'hover:bg-[#EEF5F1]/50'
                  }
                >
                  <td className="py-3 px-4 font-sans text-[#16352E]">
                    <div className="flex items-center gap-2">
                      <span>{m.modelName}</span>
                      {m.isBest && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-[#087F5B] text-white font-semibold">
                          BEST MODEL
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#16352E]">{m.mae.toFixed(3)}</td>
                  <td className="py-3 px-4 text-[#16352E]">{m.rmse.toFixed(3)}</td>
                  <td className="py-3 px-4 text-[#087F5B] font-extrabold">{m.r2.toFixed(3)}</td>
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

        {/* BEST MODEL SUMMARY */}
        <div className="mt-4 p-4 rounded-xl bg-white border border-[#087F5B]/30 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider mb-1">Best Model</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#087F5B]" />
              <span className="text-lg font-extrabold text-[#16352E]">Tuned XGBoost</span>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-3 gap-4 border-t sm:border-t-0 sm:border-l border-[#EEF5F1] pt-4 sm:pt-0 sm:pl-6 text-center sm:text-left">
            <div>
              <span className="text-[10px] text-[#64756F] uppercase block mb-0.5">R² Score</span>
              <span className="text-sm font-bold text-[#087F5B] font-mono">0.722</span>
            </div>
            <div>
              <span className="text-[10px] text-[#64756F] uppercase block mb-0.5">RMSE</span>
              <span className="text-sm font-bold text-[#16352E] font-mono">4.06°C</span>
            </div>
            <div>
              <span className="text-[10px] text-[#64756F] uppercase block mb-0.5">MAE</span>
              <span className="text-sm font-bold text-[#16352E] font-mono">3.08°C</span>
            </div>
          </div>
          <div className="w-full sm:w-auto text-xs text-[#64756F] pt-3 sm:pt-0 border-t sm:border-none border-[#EEF5F1]">
            <strong>Why it was selected:</strong><br />
            It achieved the strongest overall evaluation performance among the tested models in the current project.
          </div>
        </div>
      </GlassCard>

      {/* Section 2: SHAP Feature Importance */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#087F5B]" />
              <span>Section 2: SHAP Feature Importance</span>
            </h3>
            <p className="text-xs text-[#64756F]">
              Global mean |SHAP| values explaining XGBoost model predictions
            </p>
          </div>
          <span className="text-xs text-[#64756F] font-mono">Mean |SHAP|</span>
        </div>

        <div className="space-y-4 p-4 bg-[#F5F8F6] rounded-xl border border-[#DCE8E3] text-xs">
          {shapFeatures.map(feat => {
            const color = SHAP_COLORS[feat.feature] ?? '#64756F';
            const label = SHAP_LABELS[feat.feature] ?? feat.feature;
            const barWidth = Math.round((feat.shap_value / maxShap) * 100);
            return (
              <div key={feat.feature} className="space-y-1">
                <div className="flex justify-between font-semibold" style={{ color }}>
                  <span>{label}</span>
                  <span className="font-mono">{feat.shap_value.toFixed(4)} ({feat.pct}%)</span>
                </div>
                <div className="h-3 w-full bg-[#E0F2FE]/40 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${barWidth}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* SHAP INTERPRETATION */}
        <div className="p-4 rounded-xl bg-white border border-[#DCE8E3] text-xs">
          <strong className="text-sm font-bold text-[#16352E] block mb-2">What does this mean?</strong>
          <p className="text-[#64756F] leading-relaxed mb-3">
            SHAP values indicate how strongly each feature contributes to the model's predictions. Higher mean absolute SHAP values indicate greater influence on the model output. This shows model association, not causation.
          </p>
          <div className="text-[#16352E]">
            <span className="font-semibold block mb-1">Top influencing features:</span>
            <ol className="list-decimal list-inside space-y-0.5 text-[#64756F]">
              <li>{SHAP_LABELS[shapFeatures[0].feature]}</li>
              <li>{SHAP_LABELS[shapFeatures[1].feature]}</li>
              <li>{SHAP_LABELS[shapFeatures[2].feature]}</li>
            </ol>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#EEF5F1]/60 border border-[#DCE8E3] space-y-1">
            <span className="font-bold text-[#087F5B] block">NDVI (Vegetation)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px]">
              Dense urban green canopy reduces LST through evapotranspiration and solar shading. SHAP shows strong negative influence on predicted temperature.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] space-y-1">
            <span className="font-bold text-[#D97706] block">NDBI (Built-Up Surface)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px]">
              Concrete, asphalt and dark roof surfaces trap thermal radiation. High NDBI is a major positive predictor of urban heat island intensity.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] space-y-1">
            <span className="font-bold text-[#0284C7] block">NDWI (Surface Moisture)</span>
            <p className="text-[#64756F] leading-relaxed text-[11px]">
              Water bodies and high surface moisture provide localized cooling buffers across coastal and riparian zones.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[11px]">
            <strong>SHAP Methodological Note:</strong> SHAP (SHapley Additive exPlanations) values explain how the XGBoost model combines input features to produce each prediction. They measure contribution within the model's learned representation and do not independently prove physical causation.
          </p>
        </div>
      </GlassCard>
    </div>
  );
};

