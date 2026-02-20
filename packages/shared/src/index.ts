/** Application name constant */
export const APP_NAME = "ElysiaJS + React Router Monorepo";

/** Application version */
export const APP_VERSION = "0.1.0";

/** API response wrapper type */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

/** Health check response type */
export interface HealthCheckResponse {
  status: "ok" | "error";
  uptime: number;
  version: string;
}

/** Hello response type */
export interface HelloResponse {
  greeting: string;
  appName: string;
}

/** User type (matches DB schema) */
export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Create a standardized API response */
export function createApiResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };
}

/** Format uptime in human-readable format */
export function formatUptime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hours}h ${minutes}m ${secs}s`;
}
