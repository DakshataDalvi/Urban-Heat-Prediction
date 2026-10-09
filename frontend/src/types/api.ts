export interface ApiResponse<T> {
  success: boolean;
  data: T;
  isDemoData?: boolean;
  message?: string;
  timestamp?: string;
}

export interface FileUploadPayload {
  file: File;
  datasetType: string;
}

export interface FileUploadResponseData {
  filename: string;
  sizeBytes: number;
  uploadStatus: string;
  detectedColumns: string[];
  message: string;
}
