import { readFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = resolve(process.argv[2] ?? fileURLToPath(new URL('../out', import.meta.url)));
const prefix = process.argv[3] ?? process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio';
const html = readFileSync(join(directory, 'index.html'), 'utf8');
const references = [...html.matchAll(/(?:src|href)="([^\"]+)"/g)].map((match) => match[1].replaceAll('&amp;', '&'));
const errors = [];
let checked = 0;
for (const reference of new Set(references)) {
  if (!reference.startsWith('/') || reference.startsWith('//')) continue;
  const pathname = decodeURIComponent(new URL(reference, 'https://export.invalid').pathname);
  if (prefix && pathname !== prefix && !pathname.startsWith(prefix + '/')) {
    errors.push(`Wrong base path: ${pathname} (expected ${prefix}/)`);
    continue;
  }
  const relative = pathname.slice(prefix.length).replace(/^\/+/, '');
  const target = join(directory, relative);
  if (!existsSync(target) && !existsSync(join(target, 'index.html'))) {
    errors.push(`Missing exported asset: ${pathname}`);
  }
  checked++;
}
if (!references.some((reference) => reference.includes('/_next/') && reference.includes('.css'))) {
  errors.push('No Next.js stylesheet found in exported HTML');
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Static export verified: ${checked} local references at ${prefix || '/'}`);
}
