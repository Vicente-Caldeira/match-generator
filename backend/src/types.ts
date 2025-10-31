export interface GenerateRequest {
  prompt: string;
}

export interface GenerateResponse {
  csv: string;
}

export interface ErrorResponse {
  error: string;
  details?: string;
}
