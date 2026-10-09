export type HeatLevel = 'Low' | 'Moderate' | 'High';
export type HeatSeverity = HeatLevel; // alias for compatibility
export type PriorityLevel = 'Very High' | 'High' | 'Medium' | 'Low';
export type CityName = 'Pune' | 'Mumbai' | 'All Regions';

/** A single location point from the ML predictions (week6 output) */
export interface PredictionPoint {
  city: 'Pune' | 'Mumbai';
  lat: number;
  lng: number;
  lst: number;           // actual LST
  predicted_lst: number; // XGBoost predicted LST
  heat_level: HeatLevel;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  year: number;
}

/** A recommendation point from week8 output */
export interface RecommendationPoint {
  city: 'Pune' | 'Mumbai';
  lat: number;
  lng: number;
  year: number;
  predicted_lst: number;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  heat_level: HeatLevel;
  priority_score: number;
  priority: PriorityLevel;
  recommendation: string;
}

/** ThermalPoint — unified type used by map/UI components */
export interface ThermalPoint {
  id: string;
  city: 'Pune' | 'Mumbai';
  lat: number;
  lng: number;
  lst: number;
  predictedLst: number;
  heatSeverity: HeatLevel;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  year: number;
  priority?: PriorityLevel;
  priorityScore?: number;
  recommendation?: string;
  // legacy fields (kept for compat)
  zoneName?: string;
  district?: string;
}

export interface CityStats {
  city: 'Pune' | 'Mumbai';
  meanTemp: number;
  peakTemp: number;
  minTemp: number;
  recordCount: number;
  highHeatCount: number;
  highHeatPct: number;
  moderateHeatPct: number;
  lowHeatPct: number;
  avgNdvi: number;
  avgNdbi: number;
  avgNdwi: number;
  veryHighPriority: number;
  highPriority: number;
}

export interface ModelPerformanceMetric {
  modelName: string;
  mae: number;
  rmse: number;
  r2: number;
  isBest?: boolean;
}

export interface ShapFeature {
  feature: string;
  shap_value: number;
  pct: number;
}

export interface SpatialSummaryRow {
  city: string;
  heat_level: string;
  samples: string;
  average_lst: string;
  maximum_lst: string;
}

export interface CitySummaryRow {
  city: string;
  total_samples: string;
  average_predicted_lst: string;
  high_heat_areas: string;
  very_high_priority: string;
  high_priority: string;
}

export interface RecommendationSummaryRow {
  city: string;
  recommendation: string;
  locations: string;
}

export interface GlobalFilterState {
  city: CityName;
  year: number | 'All Years';
  severity: HeatLevel | 'All Severities';
  priority: PriorityLevel | 'All Priorities';
}

// Legacy compat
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

export interface InterventionRecommendation {
  id: string;
  title: string;
  category: string;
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

export interface SystemIntegrityStatus {
  datasetStatus: string;
  modelStatus: string;
  shapStatus: string;
  backendConnection: string;
  lastUpdated: string;
  activeDatasetName: string;
  recordCount: number;
}

export interface ScenarioParams {
  pointId: string;
  vegDelta: number;
  builtDelta: number;
  moistureDelta: number;
  targetYear: number;
}

export type InterventionCategory =
  | 'Thermal-Built Priority'
  | 'Hydrological Deficit'
  | 'Preventative Monitoring';
