// Only publish links for a complete, versioned release manifest.
function publishedManifest(manifest) {
  if (!manifest || manifest.schemaVersion !== 1 || !['preview', 'stable'].includes(manifest.channel)
    || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/.test(manifest.version ?? '')
    || manifest.repo !== 'Rukfox/releases' || !['x64', 'arm64'].includes(manifest.macArch)
    || !/^[a-f0-9]{40}$/.test(manifest.commit ?? '') || !/^\d+$/.test(manifest.runId ?? '')
    || !Array.isArray(manifest.artifacts) || typeof manifest.publishedAt !== 'string'
    || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(manifest.publishedAt)
    || !Number.isFinite(Date.parse(manifest.publishedAt))
    || new Date(manifest.publishedAt).toISOString() !== manifest.publishedAt) return false;
  const notes = `https://github.com/${manifest.repo}/releases/tag/v${manifest.version}`;
  if (manifest.releaseNotesUrl !== notes) return false;
  const expected = [
    ['desktop', 'windows', 'x64', 'win-x64', `RukfoxCode-Setup-${manifest.version}.exe`],
    ['desktop', 'linux', 'x64', 'linux-x64', `RukfoxCode-Desktop-${manifest.version}-linux-x64.AppImage`],
    ['desktop', 'macos', manifest.macArch, `osx-${manifest.macArch}`, `RukfoxCode-Desktop-${manifest.version}-macos-${manifest.macArch}.dmg`],
    ...['win-x64', 'win-arm64', 'linux-x64', 'linux-arm64', 'osx-x64', 'osx-arm64'].map(rid => {
      const [os, arch] = rid.split('-');
      return ['cli', os === 'win' ? 'windows' : os === 'osx' ? 'macos' : 'linux', arch, rid,
        `RukfoxCode-CLI-${rid}.${os === 'win' ? 'zip' : 'tar.gz'}`];
    }),
  ];
  return manifest.artifacts.length === expected.length && expected.every(([kind, platform, arch, rid, filename]) => {
    const matches = manifest.artifacts.filter(a => a?.kind === kind && a.platform === platform && a.arch === arch && a.rid === rid);
    const a = matches[0];
    return matches.length === 1 && a.filename === filename && Number.isSafeInteger(a.size) && a.size > 0
      && /^[a-f0-9]{64}$/.test(a.sha256 ?? '') && Array.isArray(a.minimumRequirements) && !!a.signing?.status
      && typeof a.signing.description === 'string' && a.signing.description.length > 0
      && a.url === `https://github.com/${manifest.repo}/releases/download/v${manifest.version}/${filename}`;
  });
}

export function desktopRelease(manifest, platform) {
  if (!publishedManifest(manifest)) return null;
  const notes = manifest.releaseNotesUrl;
  const matches = manifest.artifacts.filter(item => item?.kind === 'desktop' && item.platform === platform);
  if (matches.length !== 1) return null;
  const item = matches[0];
  const filename = platform === 'windows' && item.arch === 'x64' ? `RukfoxCode-Setup-${manifest.version}.exe`
    : platform === 'linux' && item.arch === 'x64' ? `RukfoxCode-Desktop-${manifest.version}-linux-x64.AppImage`
    : platform === 'macos' && ['x64', 'arm64'].includes(item.arch) ? `RukfoxCode-Desktop-${manifest.version}-macos-${item.arch}.dmg` : null;
  if (!filename || item.filename !== filename || !Number.isSafeInteger(item.size) || item.size <= 0
    || !/^[a-f0-9]{64}$/.test(item.sha256 ?? '')
    || item.url !== `https://github.com/${manifest.repo}/releases/download/v${manifest.version}/${filename}`) return null;
  return { ...item, version: manifest.version, channel: manifest.channel, notes };
}

async function showReleases() {
  try {
    const response = await fetch('releases.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const manifest = await response.json();
    const cards = document.querySelectorAll('#download-list article');
    const summary = document.querySelector('#release-summary');
    if (summary && ['windows', 'macos', 'linux'].some(platform => desktopRelease(manifest, platform))) {
      const notes = document.createElement('a');
      notes.href = manifest.releaseNotesUrl;
      notes.textContent = 'Release notes';
      summary.replaceChildren(`Version ${manifest.version} · ${manifest.channel} · ${manifest.publishedAt.slice(0, 10)} · `, notes);
      summary.hidden = false;
    }
    ['windows', 'macos', 'linux'].forEach((platform, index) => {
      const release = desktopRelease(manifest, platform);
      if (!release || !cards[index]) return;
      const link = document.createElement('a');
      link.className = 'release-link';
      link.href = release.url;
      link.textContent = `Download ${release.version}`;
      link.title = `SHA-256 ${release.sha256}`;
      cards[index].querySelector('.release-state')?.replaceWith(link);
      const checksum = document.createElement('small');
      checksum.textContent = `SHA-256 ${release.sha256}`;
      checksum.style.overflowWrap = 'anywhere';
      cards[index].querySelector('div')?.append(checksum);
      const detail = document.createElement('small');
      detail.textContent = `${release.arch} · ${release.signing.description}`;
      cards[index].querySelector('div')?.append(detail);
    });
  } catch { /* Keep downloads pending when the manifest is unavailable. */ }
}

if (typeof document !== 'undefined') void showReleases();
