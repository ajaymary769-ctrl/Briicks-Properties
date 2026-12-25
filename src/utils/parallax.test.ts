import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeOverscanScale,
  computeParallaxOffset,
  computeViewportProgress,
} from './parallax';

test('clamp01 bounds values cleanly and guards non-finite inputs', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeViewportProgress tracks entry, midpoint, and exit accurately', () => {
  assert.equal(computeViewportProgress(900, 600, 900), 0);
  assert.equal(computeViewportProgress(150, 600, 900), 0.5);
  assert.equal(computeViewportProgress(-600, 600, 900), 1);
  assert.equal(computeViewportProgress(0, 0, 0), 0);
});

test('computeParallaxOffset centers around 0 and honors reducedMotion', () => {
  assert.equal(computeParallaxOffset(0, 120), 60);
  assert.equal(computeParallaxOffset(0.5, 120), 0);
  assert.equal(computeParallaxOffset(1, 120), -60);
  assert.equal(computeParallaxOffset(0.1, 120, true), 0);
});

test('computeOverscanScale prevents edge gaps during parallax travel', () => {
  assert.equal(computeOverscanScale(10), 1.2);
  assert.equal(computeOverscanScale(8), 1.16);
  assert.equal(computeOverscanScale(0), 1.02);
});
