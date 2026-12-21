import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (
  process.env.BACKEND_URL
  || process.env.NEXT_PUBLIC_BACKEND_URL
  || 'http://localhost:3001'
).replace(/\/+$/, '');
const outFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data/fallback-content.json');

const res = await fetch(`${base}/api/public/content`, {
  signal: AbortSignal.timeout(60_000),
  headers: { accept: 'application/json' },
});
if (!res.ok) throw new Error(`Backend responded with ${res.status}`);

const data = await res.json();
if (!data?.site || !Array.isArray(data.categories) || !Array.isArray(data.tools) || !Array.isArray(data.posts)) {
  throw new Error('Unexpected public content response shape');
}

const snapshot = {
  site: data.site,
  categories: data.categories,
  tools: data.tools,
  posts: data.posts,
};
await writeFile(outFile, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(
  `Saved ${snapshot.posts.length} posts, ${snapshot.categories.length} categories and ${snapshot.tools.length} tools to ${outFile}`,
);
