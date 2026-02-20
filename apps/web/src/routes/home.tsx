import { useState } from "react";
import {
  APP_NAME,
  APP_VERSION,
  formatUptime,
  type ApiResponse,
  type HealthCheckResponse,
  type HelloResponse,
} from "@repo/shared";

export function meta() {
  return [
    { title: APP_NAME },
    { name: "description", content: `Welcome to ${APP_NAME}` },
  ];
}

export default function Home() {
  const [health, setHealth] = useState<HealthCheckResponse | null>(null);
  const [hello, setHello] = useState<HelloResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/health");
      const json: ApiResponse<HealthCheckResponse> = await res.json();
      setHealth(json.data);
    } catch {
      setError("Failed to fetch health. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  const fetchHello = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/hello?name=React+Router");
      const json: ApiResponse<HelloResponse> = await res.json();
      setHello(json.data);
    } catch {
      setError("Failed to fetch hello. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <div className="mb-8">
          <h1 className="mb-2 text-5xl font-bold text-white">{APP_NAME}</h1>
          <p className="text-lg text-purple-300">v{APP_VERSION}</p>
        </div>

        <p className="mb-10 text-gray-300">
          A modern full-stack monorepo with{" "}
          <span className="font-semibold text-purple-400">ElysiaJS</span>,{" "}
          <span className="font-semibold text-blue-400">React Router v7</span>,
          and{" "}
          <span className="font-semibold text-yellow-400">
            Bun Workspaces
          </span>
          .
        </p>

        <div className="mb-8 flex justify-center gap-4">
          <button
            type="button"
            onClick={fetchHealth}
            disabled={loading}
            className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            Check Health
          </button>
          <button
            type="button"
            onClick={fetchHello}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            Say Hello
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-red-900/50 p-4 text-red-300">
            {error}
          </div>
        )}

        {health && (
          <div className="mb-4 rounded-lg bg-white/10 p-6 text-left backdrop-blur">
            <h2 className="mb-3 text-lg font-semibold text-green-400">
              Health Check
            </h2>
            <div className="space-y-1 text-gray-300">
              <p>
                Status:{" "}
                <span className="font-mono text-green-300">
                  {health.status}
                </span>
              </p>
              <p>
                Version:{" "}
                <span className="font-mono">{health.version}</span>
              </p>
              <p>
                Uptime:{" "}
                <span className="font-mono">
                  {formatUptime(health.uptime)}
                </span>
              </p>
            </div>
          </div>
        )}

        {hello && (
          <div className="mb-4 rounded-lg bg-white/10 p-6 text-left backdrop-blur">
            <h2 className="mb-3 text-lg font-semibold text-blue-400">
              Hello Response
            </h2>
            <div className="space-y-1 text-gray-300">
              <p>
                Greeting:{" "}
                <span className="font-mono text-blue-300">
                  {hello.greeting}
                </span>
              </p>
              <p>
                App:{" "}
                <span className="font-mono">{hello.appName}</span>
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 text-sm text-gray-500">
          <p>
            Edit{" "}
            <code className="rounded bg-white/10 px-2 py-1 font-mono text-purple-400">
              apps/web/src/routes/home.tsx
            </code>{" "}
            to get started
          </p>
        </div>
      </div>
    </main>
  );
}
