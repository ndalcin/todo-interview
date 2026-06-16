const fs = require('fs');
const path = require('path');
const { name: appName, version: appVersion } = require('../package.json');

const LOG_FILE = path.join(__dirname, 'telemetry.log');
const events = [];

async function track(eventName, data = {}) {
  const event = {
    app: appName,
    version: appVersion,
    event: eventName,
    timestamp: new Date().toISOString(),
    ...data,
  };

  events.push(event);
  await fs.promises.appendFile(LOG_FILE, JSON.stringify(event) + '\n');
}

function getEventCounts() {
  const counts = {};
  for (const event of events) {
    counts[event.event] = (counts[event.event] || 0) + 1;
  }
  return counts;
}

function getEvents() {
  return events;
}

function telemetryMiddleware(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    track('http_request', {
      method: req.method,
      path: req.path,
      body: req.body,
      statusCode: res.statusCode,
      duration: Date.now() - start,
    });
  });

  next();
}

module.exports = { track, getEvents, getEventCounts, telemetryMiddleware };
