import type { ThermalPoint, CityStats, TemporalDataPoint, InterventionRecommendation, SystemIntegrityStatus, ModelPerformanceMetric } from '../types/data';

export const MOCK_THERMAL_POINTS: ThermalPoint[] = [
  // PUNE REGION (2024)
  {
    id: 'pune-01',
    city: 'Pune',
    lat: 18.5204,
    lng: 73.8567,
    lst: 38.4,
    predictedLst: 38.9,
    heatSeverity: 'High',
    ndvi: 0.18,
    ndbi: 0.58,
    ndwi: -0.12,
    year: 2024,
    zoneName: 'Shivajinagar Commercial Node',
    district: 'Pune City'
  },
  {
    id: 'pune-02',
    city: 'Pune',
    lat: 18.5089,
    lng: 73.9259,
    lst: 40.2,
    predictedLst: 40.7,
    heatSeverity: 'High',
    ndvi: 0.12,
    ndbi: 0.67,
    ndwi: -0.22,
    year: 2024,
    zoneName: 'Hadapsar Industrial Zone',
    district: 'Pune East'
  },
  {
    id: 'pune-03',
    city: 'Pune',
    lat: 18.5912,
    lng: 73.7389,
    lst: 36.8,
    predictedLst: 37.1,
    heatSeverity: 'Moderate',
    ndvi: 0.28,
    ndbi: 0.49,
    ndwi: -0.05,
    year: 2024,
    zoneName: 'Hinjawadi Phase 1 Tech Campus',
    district: 'Pimpri-Chinchwad'
  },
  {
    id: 'pune-04',
    city: 'Pune',
    lat: 18.5362,
    lng: 73.8940,
    lst: 32.5,
    predictedLst: 32.8,
    heatSeverity: 'Low',
    ndvi: 0.62,
    ndbi: 0.15,
    ndwi: 0.18,
    year: 2024,
    zoneName: 'Koregaon Park Green Canopy',
    district: 'Pune Central'
  },
  {
    id: 'pune-05',
    city: 'Pune',
    lat: 18.5074,
    lng: 73.8077,
    lst: 34.1,
    predictedLst: 34.4,
    heatSeverity: 'Low',
    ndvi: 0.48,
    ndbi: 0.32,
    ndwi: 0.04,
    year: 2024,
    zoneName: 'Kothrud Hill Foot Slopes',
    district: 'Pune West'
  },
  {
    id: 'pune-06',
    city: 'Pune',
    lat: 18.6298,
    lng: 73.7997,
    lst: 41.5,
    predictedLst: 42.1,
    heatSeverity: 'High',
    ndvi: 0.09,
    ndbi: 0.72,
    ndwi: -0.28,
    year: 2024,
    zoneName: 'Pimpri Auto Industrial Complex',
    district: 'PCMC'
  },
  {
    id: 'pune-07',
    city: 'Pune',
    lat: 18.5679,
    lng: 73.9143,
    lst: 37.6,
    predictedLst: 38.0,
    heatSeverity: 'Moderate',
    ndvi: 0.22,
    ndbi: 0.55,
    ndwi: -0.10,
    year: 2024,
    zoneName: 'Viman Nagar Transit Corridor',
    district: 'Pune North-East'
  },
  {
    id: 'pune-08',
    city: 'Pune',
    lat: 18.4967,
    lng: 73.8580,
    lst: 39.1,
    predictedLst: 39.6,
    heatSeverity: 'High',
    ndvi: 0.14,
    ndbi: 0.62,
    ndwi: -0.18,
    year: 2024,
    zoneName: 'Swargate Bus Terminal Hub',
    district: 'Pune South'
  },

  // PUNE HISTORICAL (2023)
  {
    id: 'pune-2023-01',
    city: 'Pune',
    lat: 18.5204,
    lng: 73.8567,
    lst: 37.8,
    predictedLst: 38.2,
    heatSeverity: 'Moderate',
    ndvi: 0.20,
    ndbi: 0.56,
    ndwi: -0.10,
    year: 2023,
    zoneName: 'Shivajinagar Commercial Node',
    district: 'Pune City'
  },
  {
    id: 'pune-2023-02',
    city: 'Pune',
    lat: 18.5089,
    lng: 73.9259,
    lst: 39.5,
    predictedLst: 40.0,
    heatSeverity: 'High',
    ndvi: 0.14,
    ndbi: 0.65,
    ndwi: -0.20,
    year: 2023,
    zoneName: 'Hadapsar Industrial Zone',
    district: 'Pune East'
  },

  // MUMBAI REGION (2024)
  {
    id: 'mum-01',
    city: 'Mumbai',
    lat: 19.0657,
    lng: 72.8687,
    lst: 39.8,
    predictedLst: 40.3,
    heatSeverity: 'High',
    ndvi: 0.11,
    ndbi: 0.71,
    ndwi: -0.15,
    year: 2024,
    zoneName: 'BKC Financial District Complex',
    district: 'Mumbai Suburban East'
  },
  {
    id: 'mum-02',
    city: 'Mumbai',
    lat: 19.0402,
    lng: 72.8508,
    lst: 42.0,
    predictedLst: 42.6,
    heatSeverity: 'High',
    ndvi: 0.05,
    ndbi: 0.82,
    ndwi: -0.29,
    year: 2024,
    zoneName: 'Dharavi High-Density Urban Fabric',
    district: 'Mumbai Central'
  },
  {
    id: 'mum-03',
    city: 'Mumbai',
    lat: 19.0012,
    lng: 72.8302,
    lst: 37.4,
    predictedLst: 37.9,
    heatSeverity: 'Moderate',
    ndvi: 0.19,
    ndbi: 0.64,
    ndwi: -0.08,
    year: 2024,
    zoneName: 'Lower Parel High-Rise District',
    district: 'South Mumbai'
  },
  {
    id: 'mum-04',
    city: 'Mumbai',
    lat: 19.1197,
    lng: 72.8464,
    lst: 38.9,
    predictedLst: 39.4,
    heatSeverity: 'High',
    ndvi: 0.16,
    ndbi: 0.68,
    ndwi: -0.14,
    year: 2024,
    zoneName: 'Andheri East Cargo & Industrial Area',
    district: 'Mumbai Suburban West'
  },
  {
    id: 'mum-05',
    city: 'Mumbai',
    lat: 18.9067,
    lng: 72.8147,
    lst: 31.8,
    predictedLst: 32.1,
    heatSeverity: 'Low',
    ndvi: 0.35,
    ndbi: 0.38,
    ndwi: 0.32,
    year: 2024,
    zoneName: 'Colaba Waterfront Margin',
    district: 'South Mumbai Coastal'
  },
  {
    id: 'mum-06',
    city: 'Mumbai',
    lat: 19.0728,
    lng: 72.8826,
    lst: 40.8,
    predictedLst: 41.3,
    heatSeverity: 'High',
    ndvi: 0.08,
    ndbi: 0.76,
    ndwi: -0.25,
    year: 2024,
    zoneName: 'Kurla Junction Railway Node',
    district: 'Mumbai Suburban East'
  },
  {
    id: 'mum-07',
    city: 'Mumbai',
    lat: 19.1256,
    lng: 72.9061,
    lst: 33.2,
    predictedLst: 33.6,
    heatSeverity: 'Low',
    ndvi: 0.58,
    ndbi: 0.22,
    ndwi: 0.41,
    year: 2024,
    zoneName: 'Powai Lake Green Buffer',
    district: 'Mumbai Suburban Central'
  },
  {
    id: 'mum-08',
    city: 'Mumbai',
    lat: 19.0434,
    lng: 72.9012,
    lst: 41.2,
    predictedLst: 41.8,
    heatSeverity: 'High',
    ndvi: 0.07,
    ndbi: 0.78,
    ndwi: -0.27,
    year: 2024,
    zoneName: 'Chembur Industrial & Refinery Belt',
    district: 'Mumbai Harbour Belt'
  },

  // MUMBAI HISTORICAL (2023)
  {
    id: 'mum-2023-01',
    city: 'Mumbai',
    lat: 19.0657,
    lng: 72.8687,
    lst: 39.1,
    predictedLst: 39.5,
    heatSeverity: 'High',
    ndvi: 0.13,
    ndbi: 0.69,
    ndwi: -0.12,
    year: 2023,
    zoneName: 'BKC Financial District Complex',
    district: 'Mumbai Suburban East'
  }
];

export const MOCK_CITY_STATS: CityStats[] = [
  {
    city: 'Pune',
    meanTemp: 37.0,
    peakTemp: 41.5,
    minTemp: 32.5,
    recordCount: 8,
    highHeatCount: 4,
    highHeatPct: 50.0,
    moderateHeatPct: 25.0,
    lowHeatPct: 25.0,
    avgNdvi: 0.25,
    avgNdbi: 0.51,
    avgNdwi: -0.08,
    veryHighPriority: 2,
    highPriority: 3
  },
  {
    city: 'Mumbai',
    meanTemp: 38.1,
    peakTemp: 42.0,
    minTemp: 31.8,
    recordCount: 8,
    highHeatCount: 5,
    highHeatPct: 62.5,
    moderateHeatPct: 12.5,
    lowHeatPct: 25.0,
    avgNdvi: 0.20,
    avgNdbi: 0.62,
    avgNdwi: -0.05,
    veryHighPriority: 3,
    highPriority: 4
  }
];

export const MOCK_MODEL_PERFORMANCE: ModelPerformanceMetric[] = [
  { modelName: 'Linear Regression', mae: 1.84, rmse: 2.31, r2: 0.54 },
  { modelName: 'Decision Tree Regressor', mae: 1.42, rmse: 1.89, r2: 0.65 },
  { modelName: 'Random Forest Regressor', mae: 1.15, rmse: 1.54, r2: 0.74 },
  { modelName: 'XGBoost Baseline', mae: 1.08, rmse: 1.42, r2: 0.78 },
  { modelName: 'Tuned XGBoost Regressor', mae: 0.89, rmse: 1.18, r2: 0.84, isBest: true }
];

export const MOCK_TEMPORAL_DATA: TemporalDataPoint[] = [
  {
    year: 2021,
    puneMeanTemp: 35.2,
    mumbaiMeanTemp: 36.4,
    puneNdvi: 0.29,
    mumbaiNdvi: 0.24,
    puneNdbi: 0.46,
    mumbaiNdbi: 0.57,
    puneNdwi: -0.04,
    mumbaiNdwi: -0.02,
    recordCount: 16
  },
  {
    year: 2022,
    puneMeanTemp: 36.0,
    mumbaiMeanTemp: 37.1,
    puneNdvi: 0.27,
    mumbaiNdvi: 0.22,
    puneNdbi: 0.48,
    mumbaiNdbi: 0.59,
    puneNdwi: -0.06,
    mumbaiNdwi: -0.03,
    recordCount: 16
  },
  {
    year: 2023,
    puneMeanTemp: 36.5,
    mumbaiMeanTemp: 37.6,
    puneNdvi: 0.26,
    mumbaiNdvi: 0.21,
    puneNdbi: 0.50,
    mumbaiNdbi: 0.60,
    puneNdwi: -0.07,
    mumbaiNdwi: -0.04,
    recordCount: 18
  },
  {
    year: 2024,
    puneMeanTemp: 37.0,
    mumbaiMeanTemp: 38.1,
    puneNdvi: 0.25,
    mumbaiNdvi: 0.20,
    puneNdbi: 0.51,
    mumbaiNdbi: 0.62,
    puneNdwi: -0.08,
    mumbaiNdwi: -0.05,
    recordCount: 16
  }
];

export const MOCK_INTERVENTIONS: InterventionRecommendation[] = [
  {
    id: 'rec-01',
    title: 'High-Density Built-up Cool Roof & Solar Reflectance Initiative',
    category: 'Thermal-Built Priority',
    priority: 'High',
    locationName: 'Dharavi High-Density Urban Fabric',
    city: 'Mumbai',
    currentLst: 42.0,
    currentNdvi: 0.05,
    currentNdbi: 0.82,
    currentNdwi: -0.29,
    suggestedInterventions: [
      'High-albedo reflective roof coatings (albedo > 0.70)',
      'Vegetated lightweight green roof retrofits on viable roof surfaces',
      'Shade sails in narrow pedestrian corridors'
    ],
    rationale: 'Extremely high NDBI (0.82) combined with severe vegetation deficit (NDVI 0.05) traps solar radiation, driving surface heat above 42°C.',
    estimatedImpactNote: 'Illustrative scenario preview suggests potential surface cooling effect of 1.5 - 2.8°C upon full retrofitting.'
  },
  {
    id: 'rec-02',
    title: 'Industrial Estate Urban Tree Canopy & Permeable Pavement Corridor',
    category: 'Thermal-Built Priority',
    priority: 'High',
    locationName: 'Pimpri Auto Industrial Complex',
    city: 'Pune',
    currentLst: 41.5,
    currentNdvi: 0.09,
    currentNdbi: 0.72,
    currentNdwi: -0.28,
    suggestedInterventions: [
      'Linear boulevard tree planting along major industrial arteries',
      'Permeable concrete paving in parking yards to enhance evaporative cooling',
      'Solar canopy shading over large surface parking lots'
    ],
    rationale: 'Large asphalt and concrete impervious footprint creates a major industrial thermal hotspot.',
    estimatedImpactNote: 'Illustrative scenario preview suggests localized microclimate alleviation.'
  },
  {
    id: 'rec-03',
    title: 'Hydrological Basin Bioswale & Urban Wetland Restoration',
    category: 'Hydrological Deficit',
    priority: 'High',
    locationName: 'Hadapsar Industrial Zone',
    city: 'Pune',
    currentLst: 40.2,
    currentNdvi: 0.12,
    currentNdbi: 0.67,
    currentNdwi: -0.22,
    suggestedInterventions: [
      'Constructed bioswales and retention ponds along drainage channels',
      'Riparian buffer restoration around seasonal water streams',
      'Rainwater harvesting percolation tanks'
    ],
    rationale: 'Negative NDWI (-0.22) indicates severe moisture deficit in a densely built zone.',
    estimatedImpactNote: 'Enhanced moisture retention reduces extreme peak daytime surface heating in spatial models.'
  }
];

export const MOCK_SYSTEM_STATUS: SystemIntegrityStatus = {
  datasetStatus: 'Loaded (Demo)',
  modelStatus: 'Pending Backend',
  shapStatus: 'Integration Pending',
  backendConnection: 'Frontend Preview Mode',
  lastUpdated: '2026-09-25 15:30 UTC',
  activeDatasetName: 'urban_thermal_demo_pune_mumbai_v1.csv',
  recordCount: 16
};
