/** Application name constant */
export const APP_NAME = "ElysiaJS + React Router Monorepo";

/** Application version */
export const APP_VERSION = "0.1.0";

// ─── API Response Types ─────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown;
  timestamp: string;
}

// ─── Domain Types ───────────────────────────────────

export interface HealthCheckResponse {
  status: "ok" | "error";
  uptime: number;
  version: string;
}

export interface HelloResponse {
  greeting: string;
  appName: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  published: boolean;
  authorId: number;
  createdAt: string;
  updatedAt: string;
}

export interface PostWithAuthor extends Post {
  author: User;
}

// ─── Utilities ──────────────────────────────────────

export function createApiResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };
}

export function formatUptime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hours}h ${minutes}m ${secs}s`;
}
