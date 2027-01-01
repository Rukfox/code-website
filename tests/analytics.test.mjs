import assert from 'node:assert/strict';
import { test } from 'node:test';
import { analyticsScript } from '../analytics.mjs';

test('analytics is disabled without a valid measurement ID', () => {
  for (const id of [undefined, '', 'invalid', "G-X';alert(1)"]) {
    assert.doesNotMatch(analyticsScript(id), /googletagmanager/);
  }
});

test('analytics loads the configured GA4 tag', () => {
  const script = analyticsScript(' G-ABC1234567 ');
  assert.match(script, /G-ABC1234567/);
  assert.match(script, /googletagmanager\.com\/gtag\/js/);
});
