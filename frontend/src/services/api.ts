import { mockApiService } from './mockApi';

// Current active service provider.
// When backend API is implemented in FastAPI/Python, replace mockApiService calls
// with actual fetch/axios HTTP requests to backend endpoints.
export const api = mockApiService;
