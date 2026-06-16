const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const { track, getEvents, getEventCounts, telemetryMiddleware } = require('./telemetry');

const app = express();
app.use(cors());
app.use(express.json());
app.use(telemetryMiddleware);

// In-memory store
let todos = [];

// TODO: implement routes
// GET    /api/todos
// POST   /api/todos
// PATCH  /api/todos/:id
// DELETE /api/todos/:id

app.get('/api/telemetry', (req, res) => {
  res.json({
    events: getEvents(),
    counts: getEventCounts(),
  });
});

app.listen(3001, () => console.log('API running on http://localhost:3001'));
