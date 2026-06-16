import { useState, useEffect } from 'react';
import TelemetryDebugPanel from './TelemetryDebugPanel';

const API = 'http://localhost:3001/api/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [input, setInput] = useState('');

  // TODO: fetch todos on mount
  // TODO: add todo
  // TODO: toggle todo
  // TODO: delete todo

  return (
    <div>
      <h1>To-Do List</h1>
      {/* TODO: render UI */}
      <TelemetryDebugPanel />
    </div>
  );
}