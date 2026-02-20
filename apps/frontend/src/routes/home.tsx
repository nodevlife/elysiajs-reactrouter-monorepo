import { useCallback, useState } from "react";
import {
  APP_NAME,
  APP_VERSION,
  formatUptime,
  type ApiResponse,
  type HealthCheckResponse,
  type HelloResponse,
  type User,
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
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = useCallback((msg: string) => {
    setError(msg);
    setLoading(false);
  }, []);

  const fetchHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/health");
      const json: ApiResponse<HealthCheckResponse> = await res.json();
      setHealth(json.data);
    } catch {
      handleError("Failed to fetch health. Is the backend running?");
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
      handleError("Failed to fetch hello. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/users");
      const json: ApiResponse<User[]> = await res.json();
      setUsers(json.data);
    } catch {
      handleError("Failed to fetch users. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const createUser = async () => {
    setLoading(true);
    setError(null);
    try {
      const timestamp = Date.now().toString(36);
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `User ${timestamp}`,
          email: `user-${timestamp}@example.com`,
        }),
      });
      const json: ApiResponse<User> = await res.json();
      if (json.success) {
        await fetchUsers();
      }
    } catch {
      handleError("Failed to create user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <div className="mb-8">
          <h1 className="mb-2 text-5xl font-bold text-white">{APP_NAME}</h1>
          <p className="text-lg text-purple-300">v{APP_VERSION}</p>
        </div>

        <p className="mb-10 text-gray-300">
          A modern full-stack monorepo with{" "}
          <span className="font-semibold text-purple-400">ElysiaJS</span>,{" "}
          <span className="font-semibold text-blue-400">React Router v7</span>,{" "}
          <span className="font-semibold text-emerald-400">Drizzle ORM</span>,
          and{" "}
          <span className="font-semibold text-yellow-400">Bun</span>.
        </p>

        {/* API Buttons */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={fetchHealth}
            disabled={loading}
            className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            Health Check
          </button>
          <button
            type="button"
            onClick={fetchHello}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            Say Hello
          </button>
          <button
            type="button"
            onClick={fetchUsers}
            disabled={loading}
            className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700 disabled:opacity-50"
          >
            List Users
          </button>
          <button
            type="button"
            onClick={createUser}
            disabled={loading}
            className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-amber-700 disabled:opacity-50"
          >
            + Create User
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
            <div className="space-y-1 font-mono text-sm text-gray-300">
              <p>status: <span className="text-green-300">{health.status}</span></p>
              <p>version: {health.version}</p>
              <p>uptime: {formatUptime(health.uptime)}</p>
            </div>
          </div>
        )}

        {hello && (
          <div className="mb-4 rounded-lg bg-white/10 p-6 text-left backdrop-blur">
            <h2 className="mb-3 text-lg font-semibold text-blue-400">
              Hello Response
            </h2>
            <div className="space-y-1 font-mono text-sm text-gray-300">
              <p>greeting: <span className="text-blue-300">{hello.greeting}</span></p>
              <p>app: {hello.appName}</p>
            </div>
          </div>
        )}

        {users.length > 0 && (
          <div className="mb-4 rounded-lg bg-white/10 p-6 text-left backdrop-blur">
            <h2 className="mb-3 text-lg font-semibold text-purple-400">
              Users ({users.length})
            </h2>
            <div className="space-y-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between rounded bg-white/5 px-4 py-2 font-mono text-sm text-gray-300"
                >
                  <span>{user.name}</span>
                  <span className="text-gray-500">{user.email}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 text-sm text-gray-500">
          <p>
            Edit{" "}
            <code className="rounded bg-white/10 px-2 py-1 font-mono text-purple-400">
              apps/frontend/src/routes/home.tsx
            </code>{" "}
            to get started
          </p>
        </div>
      </div>
    </main>
  );
}
