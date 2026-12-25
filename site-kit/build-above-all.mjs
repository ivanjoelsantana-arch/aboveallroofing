// Builds dist/above-all/ from site.config.mjs + templates/above-all.* + work/above-all/ + engine/.
import { mkdirSync, writeFileSync, readFileSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import c from './site.config.mjs';
import render from './templates/above-all.mjs';

const R = dirname(fileURLToPath(import.meta.url));
const out = join(R, 'dist', c.slug);
for (const d of ['_shared', 'assets']) mkdirSync(join(out, d), { recursive: true });

const html = render(c);
const css = readFileSync(join(R, 'templates/above-all.css'), 'utf8');
const js = readFileSync(join(R, 'templates/above-all.client.js'), 'utf8');

// guard rails: the build fails rather than ship these
const bad = [];
const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
if (/—| -- /.test(visible)) bad.push('em dash in visible copy: ' + visible.match(/.{0,40}(—| -- ).{0,40}/)[0]);
if (/claudecodeclub/i.test(html + css + js)) bad.push('claudecodeclub credit found');
if (/#(000|fff)(000|fff)?\b/i.test(css)) bad.push('pure black or white in css');
if (/background-clip:\s*text/.test(css)) bad.push('gradient text');
for (const w of c.worries) if (w.reviews.length > 2) bad.push(`more than 2 reviews on ${w.id}`);
if (c.carousel.length < 15 || c.carousel.length > 25) bad.push('carousel must hold 15 to 25 reviews');
const names = [...c.worries.flatMap(w => w.reviews), ...c.carousel].map(r => r.n);
const dup = names.filter((n, i) => names.indexOf(n) !== i);
if (dup.length) bad.push('review used twice: ' + dup.join(', '));
if (bad.length) { console.error('BUILD STOPPED\n- ' + bad.join('\n- ')); process.exit(1); }

// version stamps, so browsers never mix an old stylesheet or script with a new page
const v = createHash('sha1').update(css + js).digest('hex').slice(0, 8);
writeFileSync(join(out, 'index.html'), html.replace(/(above-all\.(?:css|js))"/g, `$1?v=${v}"`));
writeFileSync(join(out, 'above-all.css'), css);
writeFileSync(join(out, 'above-all.js'), js);
for (const f of ['premium2.css', 'premium2.js']) cpSync(join(R, 'engine', f), join(out, '_shared', f));
cpSync(join(R, 'work', c.slug), join(out, 'assets'), { recursive: true });
console.log(`built dist/${c.slug}/  ${(html.length / 1024).toFixed(0)} KB html, ${names.length} reviews`);
