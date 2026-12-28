import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  shortestAngleDelta,
} from '../src/services/qibla.js';

test('Batam Qibla bearing matches great-circle azimuth toward Makkah', () => {
  const bearing = calculateQiblaBearing(1.0456, 103.9896);
  assert.ok(bearing >= 292.5 && bearing <= 293.8, `Expected ~293.1°, got ${bearing}`);
});

test('Batam distance to Kaaba is accurate', () => {
  const km = calculateDistanceToKaabaKm(1.0456, 103.9896);
  assert.ok(km >= 7250 && km <= 7350, `Expected ~7300 km, got ${km}`);
});

test('shortestAngleDelta wraps cleanly across 0/360 boundary', () => {
  assert.equal(shortestAngleDelta(358, 3), 5);
  assert.equal(shortestAngleDelta(3, 358), -5);
  assert.equal(shortestAngleDelta(90, 90), 0);
});

test('Qibla route is registered and linked in public header', async () => {
  const [app, header] = await Promise.all([
    readFile('src/App.jsx', 'utf8'),
    readFile('src/components/website/Header.jsx', 'utf8'),
  ]);
  assert.match(app, /path="\/kiblat"/);
  assert.match(app, /PublicQibla/);
  assert.match(header, /href:\s*'\/kiblat'/);
});
