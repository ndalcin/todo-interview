import { useState, useEffect } from 'react';

const POLL_INTERVAL = 5000;

export default function TelemetryDebugPanel() {
  const [data, setData] = useState(null);

  useEffect(() => {
    function fetchTelemetry() {
      fetch('http://localhost:3001/api/telemetry')
        .then(res => res.json())
        .then(json => setData(json));
    }

    fetchTelemetry();
    setInterval(fetchTelemetry, POLL_INTERVAL);
  }, []);

  if (!data) return null;

  return (
    <div className="telemetry-panel">
      <h2>Debug: Telemetry</h2>
      <h3>Counts</h3>
      <ul>
        {Object.entries(data.counts).map(([event, count]) => (
          <li key={event}>{event}: {count}</li>
        ))}
      </ul>
      <h3>All Events ({data.events.length})</h3>
      <ul>
        {data.events.map((event, i) => (
          <li key={i}>
            [{event.timestamp}] {event.event}
          </li>
        ))}
      </ul>
    </div>
  );
}
