import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { files } from '../site-files.mjs';

test('social previews use the public homepage screenshot', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  const image = await readFile(new URL('../dist/share-rukfox-v2.png', import.meta.url));
  assert.ok(html.includes('https://rukfox-code.vercel.app/share-rukfox-v2.png'));
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.equal(files.get('/share-rukfox-v2.png')?.[1], 'image/png');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
});
