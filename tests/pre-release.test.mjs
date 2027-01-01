import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { contactUrl } from '../dist/contact.js';

test('contact links require a configured safe destination', () => {
  assert.equal(contactUrl(''), null);
  assert.equal(contactUrl('javascript:alert(1)'), null);
  assert.equal(contactUrl('https://user:pass@example.org/'), null);
  assert.equal(contactUrl('https://example.org/contact'), 'https://example.org/contact');
  assert.match(contactUrl('mailto:tester@example.org'), /subject=Rukfox/);
});

test('public page never loads release rendering or download links', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  assert.match(html, /Internal testing in progress/);
  assert.match(html, /Public release coming soon/);
  assert.doesNotMatch(html, /release-view\.js|releases\.json|download|\bdownloads\b/i);
});

test('contact section includes the owner’s contact links', async () => {
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  for (const link of [
    'mailto:harshgupta3341@gmail.com',
    'https://github.com/Harsh3341',
    'https://www.linkedin.com/in/harshgupta-in',
    'https://x.com/harshguptatwt',
  ]) assert.ok(html.includes(link), 'missing ' + link);
});
