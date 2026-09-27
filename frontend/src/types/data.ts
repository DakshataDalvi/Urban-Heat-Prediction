export type HeatSeverity = 'Low' | 'Moderate' | 'High';
export type CityName = 'Pune' | 'Mumbai' | 'All Regions';

export interface ThermalPoint {
  id: string;
  city: 'Pune' | 'Mumbai';
  lat: number;
  lng: number;
  lst: number; // Land Surface Temp in °C
  predictedLst?: number;
  heatSeverity: HeatSeverity;
  ndvi: number; // Vegetation index (-0.1 to 0.85)
  ndbi: number; // Built-up index (-0.3 to 0.75)
  ndwi: number; // Water index (-0.3 to 0.6)
  year: number;
  zoneName: string;
  district: string;
}

export interface CityStats {
  city: 'Pune' | 'Mumbai';
  meanTemp: number;
  peakTemp: number;
  minTemp: number;
  recordCount: number;
  highHeatPct: number;
  moderateHeatPct: number;
  lowHeatPct: number;
  avgNdvi: number;
  avgNdbi: number;
  avgNdwi: number;
}

export interface ModelPerformanceMetric {
  modelName: string;
  mae: number;
  rmse: number;
  r2: number;
  isBest?: boolean;
}

export interface ScenarioParams {
  pointId: string;
  vegDelta: number;    // -0.30 to +0.30
  builtDelta: number;  // -0.30 to +0.30
  moistureDelta: number; // -0.30 to +0.30
  targetYear: number;
}

export type InterventionCategory = 
  | 'Thermal-Built Priority' 
  | 'Hydrological Deficit' 
  | 'Preventative Monitoring';

export interface InterventionRecommendation {
  id: string;
  title: string;
  category: InterventionCategory;
  priority: 'High' | 'Medium' | 'Low';
  locationName: string;
  city: 'Pune' | 'Mumbai';
  currentLst: number;
  currentNdvi: number;
  currentNdbi: number;
  currentNdwi: number;
  suggestedInterventions: string[];
  rationale: string;
  estimatedImpactNote: string;
}

export interface TemporalDataPoint {
  year: number;
  puneMeanTemp: number;
  mumbaiMeanTemp: number;
  puneNdvi: number;
  mumbaiNdvi: number;
  puneNdbi: number;
  mumbaiNdbi: number;
  puneNdwi: number;
  mumbaiNdwi: number;
  recordCount: number;
}

export interface SystemIntegrityStatus {
  datasetStatus: 'Loaded (Demo)' | 'Awaiting Upload' | 'Processing';
  modelStatus: 'Pending Backend' | 'Not Connected';
  shapStatus: 'Integration Pending' | 'Not Connected';
  backendConnection: 'Frontend Preview Mode';
  lastUpdated: string;
  activeDatasetName: string;
  recordCount: number;
}

export interface GlobalFilterState {
  city: CityName;
  year: number | 'All Years';
  severity: HeatSeverity | 'All Severities';
}
