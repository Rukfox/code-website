const text = (value) => typeof value === 'string' && value.trim().length > 0 && value.length <= 200;
const duration = (value) => Number.isFinite(value) && value >= 0;
function publicUrl(value) {
  try {
    const url = new URL(value);
    return text(value) && url.protocol === 'https:' && !!url.hostname && !url.username && !url.password;
  } catch { return false; }
}

// Accept only the public, curated subset of a successful benchmark report.
export function publicBenchmarkRuns(data) {
  if (data?.schemaVersion !== 1 || !Array.isArray(data.runs) || data.runs.length > 100) return [];
  return data.runs.filter(run => text(run?.version) && ['runtime', 'git'].includes(run.workload)
    && text(run.environment) && publicUrl(run.methodologyUrl)
    && Array.isArray(run.metrics) && run.metrics.length > 0 && run.metrics.length <= 100
    && run.metrics.every(metric => text(metric?.name) && duration(metric.medianMs)
      && (metric.p95Ms === null || (duration(metric.p95Ms) && metric.p95Ms >= metric.medianMs))
      && Number.isSafeInteger(metric.samples) && metric.samples > 0));
}

function element(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}

export function renderBenchmarks(data, container, status) {
  const runs = publicBenchmarkRuns(data);
  if (!runs.length) return;
  const fragment = document.createDocumentFragment();
  for (const run of runs) {
    const section = element('article');
    section.className = 'benchmark-run';
    section.append(element('h3', `Rukfox Code ${run.version} · ${run.workload}`));
    section.append(element('p', run.environment));
    const link = element('a', 'Methodology');
    link.href = run.methodologyUrl;
    link.rel = 'noopener noreferrer';
    section.append(link);
    const table = element('table');
    table.append(element('caption', 'Latency in milliseconds'));
    const head = element('thead');
    const header = element('tr');
    for (const title of ['Measurement', 'Median', 'P95', 'Samples', 'Median scale']) {
      const cell = element('th', title);
      cell.scope = 'col';
      header.append(cell);
    }
    head.append(header);
    table.append(head);
    const body = element('tbody');
    const maximum = Math.max(1, ...run.metrics.map(metric => metric.p95Ms ?? metric.medianMs));
    for (const metric of run.metrics) {
      const row = element('tr');
      const name = element('th', metric.name);
      name.scope = 'row';
      row.append(name);
      for (const value of [metric.medianMs, metric.p95Ms, metric.samples]) {
        row.append(element('td', value === null ? 'Unavailable' : String(value)));
      }
      const scale = element('td');
      const meter = element('meter');
      meter.min = 0;
      meter.max = maximum;
      meter.value = metric.medianMs;
      meter.setAttribute('aria-label', `${metric.name} median in milliseconds`);
      scale.append(meter);
      row.append(scale);
      body.append(row);
    }
    table.append(body);
    section.append(table);
    fragment.append(section);
  }
  container.replaceChildren(fragment);
  status.textContent = `${runs.length} published benchmark run(s).`;
}

if (typeof document !== 'undefined') {
  const container = document.querySelector('#benchmark-results');
  const status = document.querySelector('#benchmark-status');
  if (container && status) {
    fetch('benchmarks.json', { cache: 'no-cache' })
      .then(response => response.ok ? response.json() : null)
      .then(data => renderBenchmarks(data, container, status))
      .catch(() => {});
  }
}
