import assert from 'node:assert/strict';
import { test } from 'node:test';
import { publicBenchmarkRuns } from '../dist/benchmark-view.js';

const run = {
  version: '0.3.0', workload: 'runtime', environment: 'Synthetic test host',
  methodologyUrl: 'https://example.org/methodology',
  metrics: [{ name: 'Search', medianMs: 2, p95Ms: 4, samples: 31 }],
};

test('accepts curated measurements and rejects invalid values and unsafe links', () => {
  assert.equal(publicBenchmarkRuns({ schemaVersion: 1, runs: [run] }).length, 1);
  assert.deepEqual(publicBenchmarkRuns({ schemaVersion: 1, runs: [
    { ...run, methodologyUrl: 'javascript:alert(1)' },
    { ...run, methodologyUrl: 'https://user:pass@example.org/' },
    { ...run, metrics: [{ name: 'Search', medianMs: 4, p95Ms: 2, samples: 31 }] },
  ] }), []);
  assert.deepEqual(publicBenchmarkRuns({ schemaVersion: 1, runs: [] }), []);
});
