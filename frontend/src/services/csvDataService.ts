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

function toThermalPoint(r: RawPrediction, idx: number): ThermalPoint {
  return {
    id: `pt-${idx}`,
    city: r.city as 'Pune' | 'Mumbai',
    lat: r.lat,
    lng: r.lng,
    lst: r.lst,
    predictedLst: r.predicted_lst,
    heatSeverity: r.heat_level as 'Low' | 'Moderate' | 'High',
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
    year: r.year,
  };
}

function toRecommendationPoint(r: RawRecommendation): RecommendationPoint {
  return {
    city: r.city as 'Pune' | 'Mumbai',
    lat: r.lat,
    lng: r.lng,
    year: r.year,
    predicted_lst: r.predicted_lst,
    ndvi: r.ndvi,
    ndbi: r.ndbi,
    ndwi: r.ndwi,
    heat_level: r.heat_level as 'Low' | 'Moderate' | 'High',
    priority_score: r.priority_score,
    priority: r.priority as 'Very High' | 'High' | 'Medium' | 'Low',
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

export function getTopPriorityAreas(recPoints: RecommendationPoint[], n = 10): RecommendationPoint[] {
  return [...recPoints]
    .sort((a, b) => b.priority_score - a.priority_score)
    .slice(0, n);
}
