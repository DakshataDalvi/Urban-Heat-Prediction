import React from 'react';
import { Database, FileCode, Layers, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';

const PIPELINE_STEPS = [
  { week: 'Week 1', label: 'Satellite Data', desc: 'Google Earth Engine + Landsat 8/9 thermal band acquisition' },
  { week: 'Week 2', label: 'Feature Engineering', desc: 'LST, NDVI, NDBI, NDWI extraction; lat/lon/year features' },
  { week: 'Week 3', label: 'EDA', desc: 'Exploratory data analysis, correlation study, distribution analysis' },
  { week: 'Week 4', label: 'ML Model Comparison', desc: 'Linear Regression, Decision Tree, Random Forest, XGBoost baseline' },
  { week: 'Week 5', label: 'Model Tuning + SHAP', desc: 'Hyperparameter tuning, XGBoost selected, SHAP feature importance' },
  { week: 'Week 6', label: 'LST Prediction', desc: 'Applied model to full dataset; heat classification (Low/Moderate/High)' },
  { week: 'Week 7', label: 'Spatial Heatmaps', desc: 'Folium heatmaps for Mumbai and Pune heat hotspots' },
  { week: 'Week 8', label: 'Smart Recommendations', desc: 'Rule-based green-city planning suggestions by priority score' },
];

const TECH_STACK = [
  { category: 'Data & ML', items: ['Python 3', 'Google Earth Engine', 'Google Colab', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'SHAP', 'Folium'] },
  { category: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'React-Leaflet', 'Recharts', 'Lucide Icons'] },
  { category: 'Data Pipeline', items: ['Landsat 8/9 Band 10', 'GEE Scale: 30m', 'Study period: 2020–2025', 'Mumbai & Pune regions'] },
];

const DATASET_FEATURES = [
  { col: 'LST',       type: 'float', desc: 'Land Surface Temperature (°C) — target variable' },
  { col: 'NDVI',      type: 'float', desc: 'Normalized Difference Vegetation Index' },
  { col: 'NDBI',      type: 'float', desc: 'Normalized Difference Built-up Index' },
  { col: 'NDWI',      type: 'float', desc: 'Normalized Difference Water Index' },
  { col: 'latitude',  type: 'float', desc: 'Geographic latitude' },
  { col: 'longitude', type: 'float', desc: 'Geographic longitude' },
  { col: 'year',      type: 'int',   desc: 'Observation year (2020–2025)' },
  { col: 'city',      type: 'str',   desc: 'Study region (Mumbai / Pune)' },
];

export const MethodologyPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <Database className="w-4 h-4 text-[#087F5B]" />
          <span>Project Methodology &amp; Pipeline</span>
        </div>
        <div className="text-xs text-[#64756F]">Week 1–8 ML Pipeline · Google Earth Engine + XGBoost</div>
      </GlassCard>

      {/* Study Metadata */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#087F5B]" />
            <span>Study Overview</span>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">Study Regions</span>
            <div className="text-sm font-bold text-[#16352E]">Mumbai &amp; Pune</div>
            <p className="text-[11px] text-[#64756F]">Coastal &amp; Inland Deccan Plateau urban study areas</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">Observation Window</span>
            <div className="text-sm font-bold text-[#16352E]">2020–2025</div>
            <p className="text-[11px] text-[#64756F]">Multi-year Landsat 8/9 satellite observations</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">Selected Model</span>
            <div className="text-sm font-bold text-[#087F5B]">XGBoost Tuned</div>
            <p className="text-[11px] text-[#64756F]">R² = 0.7218, MAE = 3.076°C, RMSE = 4.057°C</p>
          </div>
        </div>
      </GlassCard>

      {/* Pipeline Steps */}
      <GlassCard className="space-y-4">
        <div className="border-b border-[#EEF5F1] pb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#16352E]">Week-by-Week ML Pipeline</h3>
          <span className="text-xs text-[#64756F]">8-week development</span>
        </div>

        <div className="space-y-2">
          {PIPELINE_STEPS.map((step, i) => (
            <div key={step.week} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                  i === PIPELINE_STEPS.length - 1
                    ? 'bg-[#087F5B] text-white'
                    : 'bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/30'
                }`}>
                  {i === PIPELINE_STEPS.length - 1 ? <CheckCircle2 className="w-4 h-4" /> : (i + 1)}
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <div className="w-px h-4 bg-[#DCE8E3] mt-1" />
                )}
              </div>
              <div className="flex-1 pb-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-[#64756F] bg-[#EEF5F1] px-1.5 py-0.5 rounded border border-[#DCE8E3]">{step.week}</span>
                  <span className="text-xs font-bold text-[#16352E]">{step.label}</span>
                </div>
                <p className="text-[11px] text-[#64756F] mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Dataset Schema */}
      <GlassCard className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
          <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
            <FileCode className="w-4 h-4 text-[#087F5B]" />
            <span>Dataset Features &amp; Schema</span>
          </h3>
          <span className="text-[10px] font-mono text-[#64756F]">13,635 records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#16352E]">
            <thead className="bg-[#EEF5F1] text-[#64756F] font-semibold text-[10px] uppercase border-b border-[#DCE8E3]">
              <tr>
                <th className="py-2.5 px-3">Column</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF5F1]">
              {DATASET_FEATURES.map(f => (
                <tr key={f.col} className="hover:bg-[#EEF5F1]/50">
                  <td className="py-2 px-3 font-mono font-bold text-[#087F5B]">{f.col}</td>
                  <td className="py-2 px-3 font-mono text-[#64756F] text-[11px]">{f.type}</td>
                  <td className="py-2 px-3 text-[#64756F] text-[11px]">{f.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Tech Stack */}
      <GlassCard className="space-y-3">
        <div className="border-b border-[#EEF5F1] pb-2.5">
          <h3 className="text-sm font-bold text-[#16352E]">Technology Stack</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TECH_STACK.map(group => (
            <div key={group.category} className="space-y-2">
              <span className="text-[10px] font-bold text-[#64756F] uppercase tracking-wider block">{group.category}</span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map(item => (
                  <span key={item} className="text-[11px] px-2 py-0.5 rounded-md bg-[#EEF5F1] text-[#16352E] border border-[#DCE8E3] font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Simplied pipeline flow */}
      <GlassCard className="space-y-4">
        <div className="border-b border-[#EEF5F1] pb-3">
          <h3 className="text-sm font-bold text-[#16352E]">Pipeline Flow</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {['Satellite Data', 'Feature Engineering', 'EDA', 'ML Comparison', 'Model Tuning + SHAP', 'LST Prediction', 'Heat Classification', 'Spatial Heatmaps', 'Smart Recommendations'].map((step, i, arr) => (
            <React.Fragment key={step}>
              <span className={`px-3 py-1.5 rounded-xl font-semibold border ${
                i === arr.length - 1
                  ? 'bg-[#087F5B] text-white border-[#087F5B]'
                  : 'bg-[#EEF5F1] text-[#16352E] border-[#DCE8E3]'
              }`}>
                {step}
              </span>
              {i < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </GlassCard>

      {/* Disclaimers */}
      <div className="space-y-3">
        <div className="p-4 rounded-2xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs text-[#64756F] flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#087F5B] shrink-0 mt-0.5" />
          <div className="space-y-1.5 leading-relaxed text-[11px]">
            <p><strong className="text-[#16352E]">LST Definition:</strong> LST (Land Surface Temperature) is the radiative skin temperature of the land surface measured from satellite sensors. It is distinct from air temperature and is strongly influenced by surface cover, albedo, and vegetation.</p>
            <p><strong className="text-[#16352E]">Study Area:</strong> The study areas represent defined spatial bounding boxes for the Mumbai and Pune metropolitan regions as delineated in Google Earth Engine. They do not represent the entire administrative area of each city.</p>
            <p><strong className="text-[#16352E]">Recommendation Disclaimer:</strong> The recommendations are rule-based decision-support suggestions derived from satellite indicators and predicted LST. They are intended to support urban planning analysis and are not a substitute for detailed field surveys or engineering assessment.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
