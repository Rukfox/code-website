import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path, encoding) => readFile(new URL(path, root), encoding);

test('every Studio view uses a current capture served by the site', async () => {
  const [html, script, server] = await Promise.all([
    read('dist/index.html', 'utf8'), read('dist/app.js', 'utf8'), read('server.mjs', 'utf8')
  ]);
  for (const view of ['editor', 'diff', 'plan', 'review', 'terminal', 'settings']) {
    const id = 'current-' + view;
    const file = 'ide-' + id + '.png';
    assert.ok(html.includes('data-view="' + id + '"'), 'missing tour tab ' + view);
    assert.ok(script.includes("id: '" + id + "'"), 'missing view ' + view);
    assert.ok(server.includes("['/" + file + "', ['" + file + "'"), 'missing route ' + view);
    const png = await read('dist/' + file);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 1538);
    assert.equal(png.readUInt32BE(20), 817);
  }
  assert.ok(!html.includes('ide-glass-'));
  assert.ok(!script.includes("id: 'glass-"));
});