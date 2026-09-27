import type { ThermalPoint, CityStats, TemporalDataPoint, InterventionRecommendation, SystemIntegrityStatus } from './data';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  isDemoData: boolean;
  timestamp: string;
}

export interface PredictionQueryParams {
  city?: string;
  year?: number;
  severity?: string;
}

export interface FileUploadPayload {
  file: File;
  fileType: 'dataset' | 'model' | 'shap';
}

export interface FileUploadResponseData {
  filename: string;
  sizeBytes: number;
  uploadStatus: 'received' | 'validation_pending' | 'integrated';
  detectedColumns?: string[];
  message: string;
}

export interface ApiContract {
  getPredictions(params?: PredictionQueryParams): Promise<ApiResponse<ThermalPoint[]>>;
  getCityStatistics(city?: string): Promise<ApiResponse<CityStats[]>>;
  getTemporalData(): Promise<ApiResponse<TemporalDataPoint[]>>;
  getInterventionZones(): Promise<ApiResponse<InterventionRecommendation[]>>;
  getSystemStatus(): Promise<ApiResponse<SystemIntegrityStatus>>;
  uploadFile(payload: FileUploadPayload): Promise<ApiResponse<FileUploadResponseData>>;
}
