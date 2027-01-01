import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { files } from './site-files.mjs';
import { analyticsScript } from './analytics.mjs';

const source = fileURLToPath(new URL('./dist/', import.meta.url));
const output = fileURLToPath(new URL('./site-output/', import.meta.url));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const name of new Set([...files.values()].map(([name]) => name))) {
  await copyFile(join(source, name), join(output, name));
}
await writeFile(join(output, 'analytics.js'), analyticsScript(process.env.GA_MEASUREMENT_ID));
