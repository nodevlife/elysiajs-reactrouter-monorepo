import type { ApiResponse } from "@repo/shared";

/** Wrap data in a standardized success response */
export function ok<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };
}

/** Create an error response (not thrown, just returned) */
export function fail(message: string, status: number = 400) {
  return {
    success: false as const,
    message,
    status,
    timestamp: new Date().toISOString(),
  };
}
