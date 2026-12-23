import type { APIRoute } from 'astro';
import { SITE, YOUTUBE_URL, X_URL, APPS, PROFILE } from '../consts';
import { UI } from '../i18n';
import {
  getSortedPosts,
  postHref,
  excerptText,
  categorySlug,
} from '../lib/posts';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts('ko');
  const postsEn = await getSortedPosts('en');
  const pages = await getCollection('pages', (p) => !p.id.startsWith('en/'));

  const line = (title: string, url: string, note?: string) =>
    `- [${title}](${SITE.url}${url})${note ? `: ${note}` : ''}`;

  const toLines = (list: typeof posts) =>
    list
      .map((p) => {
        const cat = p.data.categories[0];
        const note = p.data.description ?? excerptText(p, 120);
        return line(
          `${cat ? `${cat} — ` : ''}${p.data.title}`,
          postHref(p),
          note,
        );
      })
      .join('\n');

  const cats = new Set<string>();
  posts.forEach((p) => p.data.categories.forEach((c) => cats.add(c)));
  const catLines = [...cats]
    .map((c) => line(c, `/categories/${categorySlug(c)}/`))
    .join('\n');

  const pageLines = pages
    .filter((pg) => !/^\/(privacy|terms)-/.test(pg.data.permalink))
    .map((pg) => line(pg.data.title, pg.data.permalink, pg.data.description))
    .join('\n');

  const appLines = APPS.map(
    (a) =>
      `- ${a.name}: ${a.desc.ko} (${a.stores
        .map((l) => `${l.label} ${l.url}`)
        .join(', ')})${a.sweph ? ' — 천체 계산: SWISS EPHEMERIS (정식 Professional License)' : ''}`,
  ).join('\n');

  const body = `# ${SITE.title} (아이레굴루스)

> ${UI.ko.siteDescription}
> 운영자 1인의 현대점성학·수비학 블로그. 직접 쓴 1차 콘텐츠이며, 한국어와 영어(${SITE.url}/en/)로 볼 수 있습니다.

## 시작점

- 공식 링크 모음(Linktree 대체): ${SITE.url}/links/
- 운영자: ${PROFILE.displayName} — ${UI.ko.summary}

## 글

${toLines(posts)}

## Posts in English

${toLines(postsEn)}

## 카테고리

${catLines}

## 페이지

${pageLines}

## 앱

${appLines}

## 채널·프로필

- 링크 모음(공식): ${SITE.url}/links/
- YouTube: ${YOUTUBE_URL}
- X: ${X_URL}
- 이메일: eyeregulus@gmail.com

## 참고

- 사이트맵: ${SITE.url}/sitemap-index.xml
- RSS: ${SITE.url}/feed.xml
- 인용 시 출처로 ${SITE.url} 를 표기해 주세요.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
