import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('./dist/', import.meta.url));
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/site.css', ['site.css', 'text/css; charset=utf-8']],
  ['/ide-current-editor.png', ['ide-current-editor.png', 'image/png']],
  ['/ide-current-diff.png', ['ide-current-diff.png', 'image/png']],
  ['/ide-current-plan.png', ['ide-current-plan.png', 'image/png']],
  ['/ide-current-review.png', ['ide-current-review.png', 'image/png']],
  ['/ide-current-terminal.png', ['ide-current-terminal.png', 'image/png']],
  ['/ide-current-settings.png', ['ide-current-settings.png', 'image/png']],
  ['/ide-focus.png', ['ide-focus.png', 'image/png']],
  ['/ide-studio.png', ['ide-studio.png', 'image/png']],
  ['/ide-chat.png', ['ide-chat.png', 'image/png']],
  ['/ide-chat-focus.png', ['ide-chat-focus.png', 'image/png']],
  ['/ide-plan.png', ['ide-plan.png', 'image/png']],
  ['/ide-projects.png', ['ide-projects.png', 'image/png']],
  ['/ide-review.png', ['ide-review.png', 'image/png']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/contact.js', ['contact.js', 'text/javascript; charset=utf-8']],
  ['/benchmark-view.js', ['benchmark-view.js', 'text/javascript; charset=utf-8']],
  ['/benchmarks.json', ['benchmarks.json', 'application/json; charset=utf-8']],
  ['/mark.svg', ['mark.svg', 'image/svg+xml']],
]);
const port = Number(process.env.PORT || 4173);
createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const entry = files.get(path);
  if (!entry || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(404).end('Not found');
    return;
  }
  try {
    const data = await readFile(join(root, entry[0]));
    response.writeHead(200, { 'Content-Type': entry[1], 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch {
    response.writeHead(500).end('Unable to read file');
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
