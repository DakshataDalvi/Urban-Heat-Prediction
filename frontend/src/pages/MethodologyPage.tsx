import React, { useState } from 'react';
import { Database, Upload, FileSpreadsheet, Cpu, BrainCircuit, FileCode, Server, ArrowRight, Layers } from 'lucide-react';
import { api } from '../services/api';
import { GlassCard } from '../components/common/GlassCard';
import { StatusBadge } from '../components/common/StatusBadge';

interface UploadState {
  file: File | null;
  progress: number;
  status: 'idle' | 'uploading' | 'completed' | 'error';
  message: string;
}

export const MethodologyPage: React.FC = () => {
  const [csvState, setCsvState] = useState<UploadState>({ file: null, progress: 0, status: 'idle', message: '' });
  const [modelState, setModelState] = useState<UploadState>({ file: null, progress: 0, status: 'idle', message: '' });
  const [shapState, setShapState] = useState<UploadState>({ file: null, progress: 0, status: 'idle', message: '' });

  const simulateUpload = async (
    file: File, 
    fileType: 'dataset' | 'model' | 'shap',
    setState: React.Dispatch<React.SetStateAction<UploadState>>
  ) => {
    setState({ file, progress: 10, status: 'uploading', message: 'Simulating upload...' });
    for (let p = 25; p <= 100; p += 25) {
      await new Promise(r => setTimeout(r, 100));
      setState(prev => ({ ...prev, progress: p }));
    }
    const res = await api.uploadFile({ file, fileType });
    setState({
      file,
      progress: 100,
      status: 'completed',
      message: res.message || 'File Selected'
    });
  };

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    fileType: 'dataset' | 'model' | 'shap',
    setState: React.Dispatch<React.SetStateAction<UploadState>>
  ) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0], fileType, setState);
    }
  };

  const pipelineSteps = [
    'Landsat 8/9 Thermal Data',
    'Cloud Masking & QA',
    'LST Extraction',
    'NDVI / NDBI / NDWI Features',
    'Exploratory Data Analysis',
    'Machine Learning Training',
    'Hyperparameter Tuning',
    'SHAP Feature Importance',
    'LST Prediction',
    'Heat Hotspot Mapping',
    'Green-City Recommendations'
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Notice */}
      <GlassCard className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#16352E]">
          <Database className="w-4 h-4 text-[#087F5B]" />
          <span>Data Pipeline, Feature Schema & System Integrity</span>
        </div>
        <StatusBadge variant="demo" />
      </GlassCard>

      {/* Project Metadata Card */}
      <GlassCard elevated className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-3">
          <h3 className="text-base font-bold text-[#16352E] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#087F5B]" />
            <span>Study Metadata & Technical Parameters</span>
          </h3>
          <span className="text-xs text-[#087F5B] font-mono font-semibold">UrbanHeat AI v1.0</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">Study Regions</span>
            <div className="text-sm font-bold text-[#16352E]">Mumbai & Pune</div>
            <p className="text-[11px] text-[#64756F]">Coastal & Inland Deccan Plateau Settings</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">Observation Window</span>
            <div className="text-sm font-bold text-[#16352E]">2020 – 2025</div>
            <p className="text-[11px] text-[#64756F]">Multi-Year Satellite Observations</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] space-y-1">
            <span className="text-[#64756F] text-[10px] uppercase font-bold">ML Model & Features</span>
            <div className="text-sm font-bold text-[#087F5B]">Tuned XGBoost Regressor</div>
            <p className="text-[11px] text-[#64756F]">NDVI, NDBI, NDWI, Lat, Long, Year → LST</p>
          </div>
        </div>
      </GlassCard>

      {/* End-to-End Pipeline Flowchart */}
      <GlassCard className="space-y-4">
        <div className="border-b border-[#EEF5F1] pb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#16352E]">End-to-End Project Processing Pipeline</h3>
          <span className="text-xs text-[#64756F]">System Architecture</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {pipelineSteps.map((step, idx) => (
            <React.Fragment key={step}>
              <span className={`px-3 py-1.5 rounded-xl font-semibold border ${
                idx === pipelineSteps.length - 1 
                  ? 'bg-[#087F5B] text-white border-[#087F5B]' 
                  : 'bg-[#EEF5F1] text-[#16352E] border-[#DCE8E3]'
              }`}>
                {step}
              </span>
              {idx < pipelineSteps.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#087F5B] shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </GlassCard>

      {/* 3 Upload Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Dropzone 1: Dataset CSV */}
        <GlassCard elevated className="space-y-4 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-[#087F5B]" />
                <h3 className="text-xs font-bold text-[#16352E]">1. Thermal Dataset CSV</h3>
              </div>
              <span className="text-[10px] font-mono text-[#64756F]">.csv</span>
            </div>
            <p className="text-xs text-[#64756F]">Upload spatial observations with LST & spectral indices.</p>
          </div>

          <div className="border-2 border-dashed border-[#DCE8E3] hover:border-[#087F5B] rounded-xl p-4 text-center transition-colors bg-[#F5F8F6] relative">
            <input
              type="file"
              accept=".csv"
              onChange={(e) => handleFileSelect(e, 'dataset', setCsvState)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            <Upload className="w-6 h-6 text-[#087F5B] mx-auto mb-1 opacity-80" />
            <span className="text-xs font-semibold text-[#16352E] block">Select CSV File</span>
          </div>

          {csvState.file && (
            <div className="p-2.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs space-y-1">
              <div className="flex justify-between font-mono text-[#16352E]">
                <span className="truncate max-w-[130px]">{csvState.file.name}</span>
                <span>{(csvState.file.size / 1024).toFixed(1)} KB</span>
              </div>
              <div className="h-1.5 w-full bg-[#DCE8E3] rounded-full overflow-hidden">
                <div className="h-full bg-[#087F5B] transition-all" style={{ width: `${csvState.progress}%` }} />
              </div>
            </div>
          )}
        </GlassCard>

        {/* Dropzone 2: Trained Model File */}
        <GlassCard elevated className="space-y-4 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#0F9F92]" />
                <h3 className="text-xs font-bold text-[#16352E]">2. Trained ML Model</h3>
              </div>
              <span className="text-[10px] font-mono text-[#64756F]">.joblib / .pkl</span>
            </div>
            <p className="text-xs text-[#64756F]">Upload serialized scikit-learn or XGBoost model binary.</p>
          </div>

          <div className="border-2 border-dashed border-[#DCE8E3] hover:border-[#0F9F92] rounded-xl p-4 text-center transition-colors bg-[#F5F8F6] relative">
            <input
              type="file"
              accept=".joblib,.pkl"
              onChange={(e) => handleFileSelect(e, 'model', setModelState)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            <Upload className="w-6 h-6 text-[#0F9F92] mx-auto mb-1 opacity-80" />
            <span className="text-xs font-semibold text-[#16352E] block">Select Model File</span>
          </div>

          {modelState.file && (
            <div className="p-2.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs space-y-1">
              <div className="flex justify-between font-mono text-[#16352E]">
                <span className="truncate max-w-[130px]">{modelState.file.name}</span>
                <span>{(modelState.file.size / 1024).toFixed(1)} KB</span>
              </div>
              <div className="h-1.5 w-full bg-[#DCE8E3] rounded-full overflow-hidden">
                <div className="h-full bg-[#0F9F92] transition-all" style={{ width: `${modelState.progress}%` }} />
              </div>
            </div>
          )}
        </GlassCard>

        {/* Dropzone 3: SHAP File */}
        <GlassCard elevated className="space-y-4 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-[#38BDF8]" />
                <h3 className="text-xs font-bold text-[#16352E]">3. SHAP Values Payload</h3>
              </div>
              <span className="text-[10px] font-mono text-[#64756F]">.json / .pkl</span>
            </div>
            <p className="text-xs text-[#64756F]">Upload SHAP feature importance arrays.</p>
          </div>

          <div className="border-2 border-dashed border-[#DCE8E3] hover:border-[#38BDF8] rounded-xl p-4 text-center transition-colors bg-[#F5F8F6] relative">
            <input
              type="file"
              accept=".json,.pkl"
              onChange={(e) => handleFileSelect(e, 'shap', setShapState)}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            <Upload className="w-6 h-6 text-[#38BDF8] mx-auto mb-1 opacity-80" />
            <span className="text-xs font-semibold text-[#16352E] block">Select SHAP File</span>
          </div>

          {shapState.file && (
            <div className="p-2.5 rounded-xl bg-[#EEF5F1] border border-[#DCE8E3] text-xs space-y-1">
              <div className="flex justify-between font-mono text-[#16352E]">
                <span className="truncate max-w-[130px]">{shapState.file.name}</span>
                <span>{(shapState.file.size / 1024).toFixed(1)} KB</span>
              </div>
              <div className="h-1.5 w-full bg-[#DCE8E3] rounded-full overflow-hidden">
                <div className="h-full bg-[#38BDF8] transition-all" style={{ width: `${shapState.progress}%` }} />
              </div>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Dataset Schema & System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
              <FileCode className="w-4 h-4 text-[#087F5B]" />
              <span>Dataset Schema Specification</span>
            </h3>
            <span className="text-[10px] font-mono text-[#64756F]">Column Contract</span>
          </div>

          <div className="space-y-2 text-xs">
            <div>
              <span className="font-semibold text-[#087F5B] block mb-1">Required Feature Columns:</span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {['NDVI', 'NDBI', 'NDWI', 'latitude', 'longitude', 'year'].map(col => (
                  <span key={col} className="px-2 py-0.5 rounded bg-[#DDF5EA] text-[#087F5B] border border-[#087F5B]/20">
                    {col}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="font-semibold text-[#0F9F92] block mb-1">Expected Output Column:</span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                <span className="px-2 py-0.5 rounded bg-[#EEF5F1] text-[#0F9F92] border border-[#DCE8E3]">
                  LST (°C)
                </span>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between border-b border-[#EEF5F1] pb-2.5">
            <h3 className="text-sm font-bold text-[#16352E] flex items-center gap-2">
              <Server className="w-4 h-4 text-[#087F5B]" />
              <span>System Integrity & Connection Status</span>
            </h3>
            <StatusBadge variant="demo" />
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center p-2 rounded bg-[#EEF5F1]">
              <span className="text-[#64756F]">Dataset Status:</span>
              <span className="font-semibold text-[#087F5B]">Loaded (Demo Mode)</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded bg-[#EEF5F1]">
              <span className="text-[#64756F]">ML Model Engine:</span>
              <span className="font-semibold text-[#D97706]">Pending FastAPI Integration</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded bg-[#EEF5F1]">
              <span className="text-[#64756F]">SHAP Attribution Engine:</span>
              <span className="font-semibold text-[#0F9F92]">Integration Pending</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
