import assert from 'node:assert/strict';
import test from 'node:test';
import { desktopRelease } from '../dist/release-view.js';

const manifest = {
  schemaVersion: 1, version: '0.3.0', channel: 'preview', repo: 'Rukfox/releases',
  macArch: 'arm64', commit: 'b'.repeat(40), runId: '12345',
  publishedAt: '2026-12-29T00:00:00.000Z',
  releaseNotesUrl: 'https://github.com/Rukfox/releases/releases/tag/v0.3.0',
  artifacts: [],
};
const inventory = [
  ['desktop', 'windows', 'x64', 'win-x64', 'RukfoxCode-Setup-0.3.0.exe'],
  ['desktop', 'linux', 'x64', 'linux-x64', 'RukfoxCode-Desktop-0.3.0-linux-x64.AppImage'],
  ['desktop', 'macos', 'arm64', 'osx-arm64', 'RukfoxCode-Desktop-0.3.0-macos-arm64.dmg'],
  ...['win-x64', 'win-arm64', 'linux-x64', 'linux-arm64', 'osx-x64', 'osx-arm64'].map(rid => {
    const [os, arch] = rid.split('-');
    return ['cli', os === 'win' ? 'windows' : os === 'osx' ? 'macos' : 'linux', arch, rid,
      `RukfoxCode-CLI-${rid}.${os === 'win' ? 'zip' : 'tar.gz'}`];
  }),
];
manifest.artifacts = inventory.map(([kind, platform, arch, rid, filename]) => ({ kind, platform, arch, rid, filename,
  size: 123, sha256: 'a'.repeat(64), minimumRequirements: ['test'], signing: { status: 'unsigned', description: 'Preview' },
  url: `https://github.com/Rukfox/releases/releases/download/v0.3.0/${filename}` }));

test('shows a verified versioned desktop URL only', () => {
  assert.equal(desktopRelease(manifest, 'windows').version, '0.3.0');
  assert.equal(desktopRelease(manifest, 'linux').arch, 'x64');
  assert.equal(desktopRelease({ schemaVersion: 1, artifacts: [] }, 'windows'), null);
  for (const change of [{ url: 'https://evil.example/file.exe' }, { sha256: 'invalid' },
    { size: 0 }, { arch: 'arm64' }, { filename: '../file.exe' }]) {
    assert.equal(desktopRelease({ ...manifest, artifacts: [{ ...manifest.artifacts[0], ...change }, ...manifest.artifacts.slice(1)] }, 'windows'), null);
  }
  assert.equal(desktopRelease({ ...manifest, repo: 'other/releases' }, 'windows'), null);
  assert.equal(desktopRelease({ ...manifest, repo: 'Rukfox/other' }, 'windows'), null);
  assert.equal(desktopRelease({ ...manifest, artifacts: manifest.artifacts.slice(0, 1) }, 'windows'), null);
  assert.equal(desktopRelease({ ...manifest, publishedAt: null }, 'windows'), null);
  assert.equal(desktopRelease({ ...manifest, artifacts: [...manifest.artifacts, ...manifest.artifacts] }, 'windows'), null);
});
