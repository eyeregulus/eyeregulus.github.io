import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, categorySlug } from '../consts';
import { UI, type Lang } from '../i18n';

export type Post = CollectionEntry<'posts'>;

/** English posts live in content/posts/en/, so their id starts with "en/". */
const postLang = (post: Post): Lang => (post.id.startsWith('en/') ? 'en' : 'ko');

/** The same post in the other language: same file name in the other folder. */
export async function postTwin(post: Post): Promise<Post | undefined> {
  const id = postLang(post) === 'en' ? post.id.slice('en/'.length) : `en/${post.id}`;
  return (await getCollection('posts')).find((p) => p.id === id);
}

/** Reverse-chronological, matching Jekyll (date desc, then filename desc). */
export async function getSortedPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => postLang(p) === lang);
  return posts.sort((a, b) => {
    const d = b.data.date.getTime() - a.data.date.getTime();
    if (d !== 0) return d;
    return b.id.localeCompare(a.id);
  });
}

/** Permalink for a post: /<korean category>/<slug>/  (Jekyll `/:categories/:title/`),
 *  or /en/<slug>/ for an English one. */
export function postPath(post: Post): string {
  if (postLang(post) === 'en') return `/${post.id}/`;
  const cat = post.data.categories[0] ?? '';
  return `/${cat}/${post.id}/`;
}

/** Same path, percent-encoded per segment (what the old Jekyll links/sitemap used). */
export function postHref(post: Post): string {
  return postPath(post)
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
}

/** First paragraph of the body, roughly like Jekyll's `excerpt_separator: "\n\n"`. */
export function excerptOf(post: Post): string {
  const body = (post.body ?? '').replace(/^\s*---[\s\S]*?---\s*/, '');
  const firstBlock = body.split(/\n\s*\n/).map((s) => s.trim()).find(Boolean) ?? '';
  return firstBlock;
}

/** Plain-text excerpt truncated to n chars (archive card / meta description). */
export function excerptText(post: Post, n = 160): string {
  const t = stripToText(excerptOf(post)).trim();
  return t.length > n ? t.slice(0, n) : t;
}

/**
 * Approximates Jekyll's `markdownify | strip_html` for a short excerpt:
 * removes inline emphasis / link / image syntax and leading block markers,
 * but keeps a bare "#" that is not an ATX heading (matches kramdown).
 */
export function stripToText(md: string): string {
  return md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '') // ATX heading marker (space required)
    .replace(/^\s{0,3}>\s?/gm, '') // blockquote
    .replace(/^\s*([*+-]|\d+\.)\s+/gm, '') // list marker
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ');
}

/** Read time: "1분 미만" / "N분", or "N min read". */
export function readTime(post: Post): string {
  const words = stripToText(post.body ?? '').split(/\s+/).filter(Boolean).length;
  return UI[postLang(post)].readTime(Math.floor(words / SITE.wordsPerMinute));
}

export { categorySlug };
