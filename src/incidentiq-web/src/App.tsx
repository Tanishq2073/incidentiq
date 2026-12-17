import { useEffect, useState } from "react";
import "./App.css";

interface HealthResponse {
  service: string;
  status: string;
  utcTime: string;
  environment: string;
}

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abortController = new AbortController();

    async function loadHealth(): Promise<void> {
      try {
        const response = await fetch(`${apiBaseUrl}/api/v1/health`, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`API returned HTTP ${response.status}`);
        }

        const data = (await response.json()) as HealthResponse;

        setHealth(data);
        setError(null);
      } catch (requestError) {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }

        const message =
          requestError instanceof Error
            ? requestError.message
            : "Unknown connection error";

        setError(message);
      }
    }

    void loadHealth();

    return () => {
      abortController.abort();
    };
  }, []);

  const connectionState = error
    ? "offline"
    : health?.status === "Healthy"
      ? "online"
      : "checking";

  const connectionLabel = error
    ? "API disconnected"
    : health?.status === "Healthy"
      ? "All systems operational"
      : "Checking API connection";

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="logo">IQ</div>

        <p className="eyebrow">INCIDENT INTELLIGENCE PLATFORM</p>

        <h1>IncidentIQ</h1>

        <p className="description">
          Monitor application failures, group related errors and understand
          incidents with AI-assisted root-cause analysis.
        </p>

        <article className="status-card">
          <div className="status-header">
            <div>
              <p className="status-title">Development environment</p>
              <div className="connection">
                <span className={`status-dot ${connectionState}`} />
                <span>{connectionLabel}</span>
              </div>
            </div>

            <span className="environment-badge">
              {health?.environment ?? "Loading"}
            </span>
          </div>

          {health && (
            <div className="details-grid">
              <div className="detail">
                <span>Service</span>
                <strong>{health.service}</strong>
              </div>

              <div className="detail">
                <span>Status</span>
                <strong>{health.status}</strong>
              </div>

              <div className="detail">
                <span>API URL</span>
                <strong>{apiBaseUrl}</strong>
              </div>

              <div className="detail">
                <span>Last checked</span>
                <strong>{new Date(health.utcTime).toLocaleString()}</strong>
              </div>
            </div>
          )}

          {error && (
            <div className="error-message">
              <strong>Connection failed</strong>
              <span>{error}</span>
              <small>Confirm that the ASP.NET API is running on port 5000.</small>
            </div>
          )}
        </article>
      </section>
    </main>
  );
}

export default App;