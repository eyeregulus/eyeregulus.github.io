// 한국어/영어 점검: 모든 페이지에 국기 버튼이 있고 짝이 서로를 가리키는지, 영어 화면에 한글이
// 남지 않았는지, 영어 화면의 링크가 한국어 쪽으로 새지 않는지, 깨진 링크가 없는지 본다.
//   npm run build && npm run check
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const problems = [];
const pages = new Map(); // '/en/about/' -> html
for (const f of readdirSync('dist', { recursive: true })) {
  const path = '/' + f.replaceAll('\\', '/');
  if (path.endsWith('/index.html') && path !== '/voc/index.html') // voc = store redirect, no header
    pages.set(path.slice(0, -'index.html'.length), readFileSync('dist' + path, 'utf8'));
}

const clean = (href) => decodeURIComponent(href.replaceAll('&amp;', '&').split(/[?#]/)[0]);
const links = (html) =>
  [...html.matchAll(/<a\b[^>]*\shref="(\/(?!\/)[^"]*)"/g)].map((m) => clean(m[1]));

for (const [path, html] of pages) {
  const bad = (msg) => problems.push(`${path}  ${msg}`);
  const isEn = path.startsWith('/en/');

  const [bar = ''] = html.match(/<span class="lang"[\s\S]*?<\/span>/) ?? [];
  const [ko, en] = links(bar);
  if (!pages.has(ko) || !pages.has(en)) bad(`language switch is missing or broken (${ko}, ${en})`);

  const twin = html.match(/<html[^>]* data-twin="([^"]*)"/)?.[1];
  if (!twin) {
    if (path !== '/page2/') bad('not translated');
  } else {
    const back = pages.get(clean(twin))?.match(/<html[^>]* data-twin="([^"]*)"/)?.[1];
    if (!back || clean(back) !== path) bad(`partner ${clean(twin)} does not point back`);
  }

  // Legal pages on the Korean side also carry the English text; the switch is allowed to cross.
  const own = html.replace(bar, '').replace(/<section lang="en"[\s\S]*?<\/section>/, '');
  for (const href of links(own)) {
    if (!pages.has(href) && !existsSync('dist' + href)) bad(`dead link ${href}`);
    if (pages.has(href) && href.startsWith('/en/') !== isEn) bad(`link leaves the language: ${href}`);
  }
  if (isEn) {
    const visible = own.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<link [^>]*>/g, '').replace(/ data-twin="[^"]*"/, '');
    const hangul = [...new Set(visible.match(/[가-힣][가-힣 ]*/g))];
    if (hangul.length) bad(`Korean text left: ${hangul.slice(0, 5).join(' | ')}`);
  }
}

console.log(`${pages.size} pages, ${problems.length} problems`);
for (const p of problems) console.log(' -', p);
process.exitCode = problems.length ? 1 : 0;
