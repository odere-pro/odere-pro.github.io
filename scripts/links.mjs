// Opens each outside link of the built site. Medium, LinkedIn and npm refuse programs, so they only warn.
import { globSync, readFileSync } from 'node:fs';

const refuses = ['medium.com', 'www.linkedin.com', 'www.npmjs.com'];
const links = new Set();
for (const file of globSync('dist/**/*.html')) {
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/<a\s[^>]*href="(https?:[^"]+)"/g)) links.add(href);
}

const results = await Promise.all(
  [...links].map(async (link) => {
    try {
      const response = await fetch(link, { signal: AbortSignal.timeout(20_000) });
      return { link, status: response.status, ok: response.ok };
    } catch (error) {
      return { link, status: String(error), ok: false };
    }
  }),
);

let broken = 0;
for (const { link, status, ok } of results) {
  if (ok) continue;
  const known = refuses.includes(new URL(link).hostname) && status !== 404;
  if (!known) broken += 1;
  console.log(`${known ? 'refused' : 'BROKEN '} ${status} ${link}`);
}
console.log(`${links.size} links, ${broken} broken`);
process.exitCode = broken > 0 ? 1 : 0;
