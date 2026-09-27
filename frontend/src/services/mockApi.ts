import type { ThermalPoint, CityStats, TemporalDataPoint, InterventionRecommendation, SystemIntegrityStatus, GlobalFilterState, ModelPerformanceMetric } from '../types/data';
import type { ApiResponse, FileUploadPayload, FileUploadResponseData } from '../types/api';
import { MOCK_THERMAL_POINTS, MOCK_CITY_STATS, MOCK_TEMPORAL_DATA, MOCK_INTERVENTIONS, MOCK_SYSTEM_STATUS, MOCK_MODEL_PERFORMANCE } from '../data/mockData';

const delay = (ms: number = 200) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApiService = {
  async getPredictions(filters?: Partial<GlobalFilterState>): Promise<ApiResponse<ThermalPoint[]>> {
    await delay();
    let data = [...MOCK_THERMAL_POINTS];
    
    if (filters?.city && filters.city !== 'All Regions') {
      data = data.filter(p => p.city === filters.city);
    }
    
    if (filters?.year && filters.year !== 'All Years') {
      data = data.filter(p => p.year === Number(filters.year));
    }
    
    if (filters?.severity && filters.severity !== 'All Severities') {
      data = data.filter(p => p.heatSeverity === filters.severity);
    }

    return {
      success: true,
      data,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async getCityStatistics(city?: string): Promise<ApiResponse<CityStats[]>> {
    await delay();
    let data = [...MOCK_CITY_STATS];
    if (city && city !== 'All Regions') {
      data = data.filter(s => s.city === city);
    }
    return {
      success: true,
      data,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async getModelPerformance(): Promise<ApiResponse<ModelPerformanceMetric[]>> {
    await delay();
    return {
      success: true,
      data: MOCK_MODEL_PERFORMANCE,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async getTemporalData(): Promise<ApiResponse<TemporalDataPoint[]>> {
    await delay();
    return {
      success: true,
      data: MOCK_TEMPORAL_DATA,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async getInterventionZones(city?: string): Promise<ApiResponse<InterventionRecommendation[]>> {
    await delay();
    let data = [...MOCK_INTERVENTIONS];
    if (city && city !== 'All Regions') {
      data = data.filter(i => i.city === city);
    }
    return {
      success: true,
      data,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async getSystemStatus(): Promise<ApiResponse<SystemIntegrityStatus>> {
    await delay();
    return {
      success: true,
      data: MOCK_SYSTEM_STATUS,
      isDemoData: true,
      message: 'Demo Mode',
      timestamp: new Date().toISOString()
    };
  },

  async uploadFile(payload: FileUploadPayload): Promise<ApiResponse<FileUploadResponseData>> {
    await delay(500);
    return {
      success: true,
      data: {
        filename: payload.file.name,
        sizeBytes: payload.file.size,
        uploadStatus: 'received',
        detectedColumns: ['latitude', 'longitude', 'LST', 'NDVI', 'NDBI', 'NDWI', 'year', 'city'],
        message: `Simulated upload of ${payload.file.name}. Backend integration pending.`
      },
      isDemoData: true,
      message: 'Frontend upload simulation only',
      timestamp: new Date().toISOString()
    };
  }
};
