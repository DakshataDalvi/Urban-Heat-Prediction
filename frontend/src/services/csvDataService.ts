/**
 * csvDataService.ts
 * Loads the pre-generated ML output JSON files from /public/data/.
 * These JSON files are derived from the Week 6–8 CSV outputs.
 */

import type {
  ThermalPoint,
  CityStats,
  ModelPerformanceMetric,
  ShapFeature,
  SpatialSummaryRow,
  CitySummaryRow,
  RecommendationSummaryRow,
  RecommendationPoint,
  GlobalFilterState,
} from '../types/data';

// ── raw shapes from JSON ────────────────────────────────────────────────────

interface RawPrediction {
  city: string;
  lat: number;
  lng: number;
  lst: number;
  predicted_lst: number;
  heat_level: string;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  year: number;
}

interface RawRecommendation {
  city: string;
  lat: number;
  lng: number;
  year: number;
  predicted_lst: number;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  heat_level: string;
  priority_score: number;
  priority: string;
  recommendation: string;
}

// ── in-memory cache ─────────────────────────────────────────────────────────

let _predictions: ThermalPoint[] | null = null;
let _recommendations: RecommendationPoint[] | null = null;
let _modelPerformance: ModelPerformanceMetric[] | null = null;
let _shapImportance: ShapFeature[] | null = null;
let _citySummary: CitySummaryRow[] | null = null;
let _recommendationSummary: RecommendationSummaryRow[] | null = null;
let _spatialSummary: SpatialSummaryRow[] | null = null;

// ── helpers ─────────────────────────────────────────────────────────────────

export const HEAT_THRESHOLDS = {
  lowMax: 35.81,      // 33rd percentile across the 2,727 predictions (≤ 35.81°C)
  moderateMax: 41.13, // 66th percentile across the 2,727 predictions (35.81°C – 41.13°C)
} as const;

/**
 * Classifies Land Surface Temperature into Low, Moderate, or High using the
 * documented 33rd and 66th percentile quantile thresholds of the prediction distribution.
 * - Low: ≤ 35.81°C
 * - Moderate: 35.81°C < LST ≤ 41.13°C
 * - High: > 41.13°C
 */
export function classifyHeatLevel(predictedLst: number): 'Low' | 'Moderate' | 'High' {
  if (predictedLst <= HEAT_THRESHOLDS.lowMax) return 'Low';
  if (predictedLst <= HEAT_THRESHOLDS.moderateMax) return 'Moderate';
  return 'High';
}

/**
 * Calculates a continuous, transparent planning priority score (0-100) based on
 * the project's documented multi-factor formula:
 * - 50% Heat Severity (aligned with empirical LST quantiles)
 * - 20% Vegetation Deficit (inverse NDVI)
 * - 20% Built-Up Intensity (NDBI)
 * - 10% Moisture Deficit (inverse NDWI)
 * 
 * Maps continuously into defensible priority categories:
 * - Very High: Score ≥ 75
 * - High: 60 ≤ Score < 75
 * - Medium: 40 ≤ Score < 60
 * - Low: Score < 40
 */
export function calculateTransparentPriorityScore(point: {
  predicted_lst: number;
  ndvi: number;
  ndbi: number;
  ndwi: number;
  heat_level?: 'High' | 'Moderate' | 'Low';
}): { score: number; priority: 'Very High' | 'High' | 'Medium' | 'Low'; heat_level: 'High' | 'Moderate' | 'Low' } {
  const heat_level = point.heat_level || classifyHeatLevel(point.predicted_lst);

  // 1. Heat Component (50% max contribution)
  let heatComponent = 20;
  if (heat_level === 'High') {
    heatComponent = 70 + 30 * Math.max(0, Math.min(1, (point.predicted_lst - 41.13) / (52.0 - 41.13)));
  } else if (heat_level === 'Moderate') {
    heatComponent = 40 + 30 * Math.max(0, Math.min(1, (point.predicted_lst - 35.81) / (41.13 - 35.81)));
  } else {
    heatComponent = 10 + 30 * Math.max(0, Math.min(1, (point.predicted_lst - 23.62) / (35.81 - 23.62)));
  }

  // 2. Vegetation Deficit Component (20% max contribution)
  const vegDeficit = Math.max(0, Math.min(1, (0.45 - point.ndvi) / 0.45)) * 100;

  // 3. Built-Up Intensity Component (20% max contribution)
  const builtupIntensity = Math.max(0, Math.min(1, (point.ndbi - (-0.05)) / 0.40)) * 100;

  // 4. Moisture Deficit Component (10% max contribution)
  const moistureDeficit = Math.max(0, Math.min(1, (0 - point.ndwi) / 0.45)) * 100;

  const rawScore = 0.50 * heatComponent + 0.20 * vegDeficit + 0.20 * builtupIntensity + 0.10 * moistureDeficit;
  const score = Math.round(rawScore * 10) / 10;

  let priority: 'Very High' | 'High' | 'Medium' | 'Low' = 'Low';
  if (score >= 75) priority = 'Very High';
  else if (score >= 60) priority = 'High';
  else if (score >= 40) priority = 'Medium';
  else priority = 'Low';

  return { score, priority, heat_level };
}

function toThermalPoint(r: RawPrediction, idx: number): ThermalPoint {
  const heatSeverity = classifyHeatLevel(r.predicted_lst);
  const { score, priority } = calculateTransparentPriorityScore({
    predicted_lst: r.predicted_lst,
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
    heat_level: heatSeverity,
  });

  return {
    id: `pt-${idx}`,
    city: r.city as 'Pune' | 'Mumbai',
    lat: r.lat,
    lng: r.lng,
    lst: r.lst,
    predictedLst: r.predicted_lst,
    heatSeverity,
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
    year: r.year,
    priority,
    priorityScore: score,
  };
}

function toRecommendationPoint(r: RawRecommendation): RecommendationPoint {
  const { score, priority, heat_level } = calculateTransparentPriorityScore({
    predicted_lst: r.predicted_lst,
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
  });

  return {
    city: r.city as 'Pune' | 'Mumbai',
    lat: r.lat,
    lng: r.lng,
    year: r.year,
    predicted_lst: r.predicted_lst,
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
    heat_level,
    priority_score: score,
    priority,
    recommendation: r.recommendation,
  };
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to fetch ${path}: ${res.status}`);
  return res.json() as Promise<T>;
}

// ── public API ───────────────────────────────────────────────────────────────

export async function loadPredictions(): Promise<ThermalPoint[]> {
  if (_predictions) return _predictions;
  try {
    const raw = await fetchJson<RawPrediction[]>('/data/predictions.json');
    _predictions = raw.map((r, i) => toThermalPoint(r, i));
  } catch {
    console.error('Could not load predictions.json — returning empty array');
    _predictions = [];
  }
  return _predictions;
}

export async function loadRecommendations(): Promise<RecommendationPoint[]> {
  if (_recommendations) return _recommendations;
  try {
    const raw = await fetchJson<RawRecommendation[]>('/data/recommendations.json');
    _recommendations = raw.map(toRecommendationPoint);
  } catch {
    console.error('Could not load recommendations.json — returning empty array');
    _recommendations = [];
  }
  return _recommendations;
}

export async function loadModelPerformance(): Promise<ModelPerformanceMetric[]> {
  if (_modelPerformance) return _modelPerformance;
  try {
    _modelPerformance = await fetchJson<ModelPerformanceMetric[]>('/data/model_performance.json');
  } catch {
    _modelPerformance = [];
  }
  return _modelPerformance;
}

export async function loadShapImportance(): Promise<ShapFeature[]> {
  if (_shapImportance) return _shapImportance;
  try {
    _shapImportance = await fetchJson<ShapFeature[]>('/data/shap_importance.json');
  } catch {
    _shapImportance = [];
  }
  return _shapImportance;
}

export async function loadCitySummary(): Promise<CitySummaryRow[]> {
  if (_citySummary) return _citySummary;
  try {
    _citySummary = await fetchJson<CitySummaryRow[]>('/data/city_summary.json');
  } catch {
    _citySummary = [];
  }
  return _citySummary;
}

export async function loadRecommendationSummary(): Promise<RecommendationSummaryRow[]> {
  if (_recommendationSummary) return _recommendationSummary;
  try {
    _recommendationSummary = await fetchJson<RecommendationSummaryRow[]>('/data/recommendation_summary.json');
  } catch {
    _recommendationSummary = [];
  }
  return _recommendationSummary;
}

export async function loadSpatialSummary(): Promise<SpatialSummaryRow[]> {
  if (_spatialSummary) return _spatialSummary;
  try {
    _spatialSummary = await fetchJson<SpatialSummaryRow[]>('/data/spatial_summary.json');
  } catch {
    _spatialSummary = [];
  }
  return _spatialSummary;
}

// ── derived / computed ───────────────────────────────────────────────────────

export function filterPoints(
  points: ThermalPoint[],
  filters: Partial<GlobalFilterState>
): ThermalPoint[] {
  let data = points;
  if (filters.city && filters.city !== 'All Regions') {
    data = data.filter(p => p.city === filters.city);
  }
  if (filters.year && filters.year !== 'All Years') {
    data = data.filter(p => p.year === Number(filters.year));
  }
  if (filters.severity && filters.severity !== 'All Severities') {
    data = data.filter(p => p.heatSeverity === filters.severity);
  }
  return data;
}

export function computeCityStats(points: ThermalPoint[], recPoints: RecommendationPoint[]): CityStats[] {
  const cities: Array<'Mumbai' | 'Pune'> = ['Mumbai', 'Pune'];
  return cities.map(city => {
    const pts = points.filter(p => p.city === city);
    const rpts = recPoints.filter(p => p.city === city);
    const n = pts.length || 1;
    const meanTemp = pts.reduce((s, p) => s + p.lst, 0) / n;
    const peakTemp = pts.length ? Math.max(...pts.map(p => p.lst)) : 0;
    const minTemp = pts.length ? Math.min(...pts.map(p => p.lst)) : 0;
    const highCount = pts.filter(p => p.heatSeverity === 'High').length;
    const modCount = pts.filter(p => p.heatSeverity === 'Moderate').length;
    const avgNdvi = pts.reduce((s, p) => s + p.ndvi, 0) / n;
    const avgNdbi = pts.reduce((s, p) => s + p.ndbi, 0) / n;
    const avgNdwi = pts.reduce((s, p) => s + p.ndwi, 0) / n;
    const veryHighPriority = rpts.filter(p => p.priority === 'Very High').length;
    const highPriority = rpts.filter(p => p.priority === 'High').length;
    return {
      city,
      meanTemp: parseFloat(meanTemp.toFixed(2)),
      peakTemp: parseFloat(peakTemp.toFixed(2)),
      minTemp: parseFloat(minTemp.toFixed(2)),
      recordCount: pts.length,
      highHeatCount: highCount,
      highHeatPct: parseFloat(((highCount / n) * 100).toFixed(1)),
      moderateHeatPct: parseFloat(((modCount / n) * 100).toFixed(1)),
      lowHeatPct: parseFloat((((n - highCount - modCount) / n) * 100).toFixed(1)),
      avgNdvi: parseFloat(avgNdvi.toFixed(4)),
      avgNdbi: parseFloat(avgNdbi.toFixed(4)),
      avgNdwi: parseFloat(avgNdwi.toFixed(4)),
      veryHighPriority,
      highPriority,
    };
  });
}

export interface RecommendationMatrix {
  total: number;
  byHeat: {
    High: number;
    Moderate: number;
    Low: number;
  };
  heatPercentages: {
    High: number;
    Moderate: number;
    Low: number;
  };
  byPriority: {
    'Very High': number;
    High: number;
    Medium: number;
    Low: number;
  };
  priorityPercentages: {
    'Very High': number;
    High: number;
    Medium: number;
    Low: number;
  };
  breakdown: Array<{
    heat_level: 'High' | 'Moderate' | 'Low';
    priority: 'Very High' | 'High' | 'Medium' | 'Low';
    count: number;
    avgLst: number;
    avgNdvi: number;
    avgScore: number;
  }>;
}

export function computeRecommendationMatrix(recs: RecommendationPoint[]): RecommendationMatrix {
  const byHeat = { High: 0, Moderate: 0, Low: 0 };
  const byPriority = { 'Very High': 0, High: 0, Medium: 0, Low: 0 };
  
  const groups = new Map<string, { count: number; lstSum: number; ndviSum: number; scoreSum: number }>();

  recs.forEach(r => {
    byHeat[r.heat_level] = (byHeat[r.heat_level] || 0) + 1;
    byPriority[r.priority] = (byPriority[r.priority] || 0) + 1;

    const key = `${r.heat_level}__${r.priority}`;
    const g = groups.get(key) || { count: 0, lstSum: 0, ndviSum: 0, scoreSum: 0 };
    g.count += 1;
    g.lstSum += r.predicted_lst;
    g.ndviSum += r.ndvi;
    g.scoreSum += r.priority_score;
    groups.set(key, g);
  });

  const total = recs.length || 1;
  const heatPercentages = {
    High: parseFloat(((byHeat.High / total) * 100).toFixed(1)),
    Moderate: parseFloat(((byHeat.Moderate / total) * 100).toFixed(1)),
    Low: parseFloat(((byHeat.Low / total) * 100).toFixed(1)),
  };

  const priorityPercentages = {
    'Very High': parseFloat(((byPriority['Very High'] / total) * 100).toFixed(1)),
    High: parseFloat(((byPriority.High / total) * 100).toFixed(1)),
    Medium: parseFloat(((byPriority.Medium / total) * 100).toFixed(1)),
    Low: parseFloat(((byPriority.Low / total) * 100).toFixed(1)),
  };

  const breakdown: RecommendationMatrix['breakdown'] = [];
  const heatLevels: Array<'High' | 'Moderate' | 'Low'> = ['High', 'Moderate', 'Low'];
  const priorities: Array<'Very High' | 'High' | 'Medium' | 'Low'> = ['Very High', 'High', 'Medium', 'Low'];

  heatLevels.forEach(h => {
    priorities.forEach(p => {
      const g = groups.get(`${h}__${p}`);
      if (g && g.count > 0) {
        breakdown.push({
          heat_level: h,
          priority: p,
          count: g.count,
          avgLst: Math.round((g.lstSum / g.count) * 10) / 10,
          avgNdvi: Math.round((g.ndviSum / g.count) * 1000) / 1000,
          avgScore: Math.round((g.scoreSum / g.count) * 10) / 10,
        });
      }
    });
  });

  return {
    total: recs.length,
    byHeat,
    heatPercentages,
    byPriority,
    priorityPercentages,
    breakdown,
  };
}

export function getTopPriorityAreas(
  recPoints: RecommendationPoint[],
  n = 10,
  options?: { heatLevel?: string; city?: string }
): RecommendationPoint[] {
  let list = [...recPoints];
  if (options?.city && options.city !== 'All Regions') {
    list = list.filter(r => r.city === options.city);
  }
  if (options?.heatLevel && options.heatLevel !== 'All Severities' && options.heatLevel !== 'All') {
    list = list.filter(r => r.heat_level === options.heatLevel);
  }
  return list
    .sort((a, b) => {
      if (b.priority_score !== a.priority_score) {
        return b.priority_score - a.priority_score;
      }
      return b.predicted_lst - a.predicted_lst;
    })
    .slice(0, n);
}

