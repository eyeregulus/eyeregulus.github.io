// Site-wide configuration ported from the old Jekyll _config.yml / _data.
// Everything that changes with the language lives in i18n.ts.
import { UI, localPath, type Lang } from './i18n';

export const SITE = {
  title: 'Eye regulus',
  titleSeparator: '-',
  name: 'eyeregulus',
  url: 'https://eyeregulus.dev',
  wordsPerMinute: 200,
  defaultOgImage: '/assets/images/og-default.png',
  googleSiteVerification: 'ckejiakpT65_svdpAjoaXIyEPq3GH89EL-gHGyA_7Cs',
  naverSiteVerification: '369f9859a7dfaec2fd25f8dcf60bc190ce334441',
  gtmId: 'GTM-PTHH9S4T',
  gtagId: 'GTM-PWXGJ4JB',
};

export const AUTHOR = {
  name: 'eyeregulus',
  bio: '**Fathoming the world with the eyes of a lion**',
  location: 'Elsewhere',
  email: 'eyeregulus@gmail.com',
};

// The person behind the brand — powers schema.org Person + the /links/ hub page
// so Google/AI resolve "아이레굴루스" to one entity across YouTube, blog and apps.
export const PROFILE = {
  displayName: 'Eye of regulus',
  alternateNames: ['아이레굴루스', 'Eyeregulus', 'Eye of regulus Astrology'],
  avatar: '/assets/images/Category/Lion_1.png',
};

export const YOUTUBE_URL = 'https://www.youtube.com/@Eyeofregulus_Astrology';
// Canonical (never-changing) channel URL — safe anchor for schema sameAs.
export const YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/channel/UChCty12a9rmWtbVavF7H9JQ';
export const X_URL = 'https://x.com/eye_of_regulus';

// Every canonical profile for this brand — used for schema.org `sameAs`
// so Google/AI link the blog, channel, socials and apps as one entity.
export const SAME_AS = [
  YOUTUBE_URL,
  YOUTUBE_CHANNEL_URL,
  X_URL,
  'https://play.google.com/store/apps/details?id=dev.regulus.chart',
  'https://play.google.com/store/apps/details?id=dev.lioluna.voidofcourse',
  'https://apps.apple.com/kr/app/void-of-course/id6777887938',
  'https://play.google.com/store/apps/details?id=com.numerology.finderapp',
];

// GoatCounter site code -> https://<code>.goatcounter.com
export const GOATCOUNTER_CODE = 'eyeregulusdev';

// Masthead navigation (_data/navigation.yml -> main)
export const MAIN_NAV = [
  { title: 'About', url: '/about/' },
  { title: 'Apps', url: '/apps/' },
];

// Apps featured on the home page. Icons live in public/assets/images/apps/.
export const APPS = [
  {
    name: 'Regulus Chart Astrology',
    icon: '/assets/images/apps/regulus-chart.png',
    desc: {
      ko: '네이탈·트랜짓·프로그레션 차트를 생성하는 점성학 도구',
      en: 'An astrology tool that draws natal, transit, and progressed charts',
    },
    sweph: true,
    /** File name of the how-to post. */
    guide: 'regulus-chart-app-usage',
    stores: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=dev.regulus.chart' },
    ],
  },
  {
    name: 'Void of Course',
    icon: '/assets/images/apps/void-of-course.png',
    desc: {
      ko: '달이 어떤 행성과도 각을 맺지 않는 ‘보이드 시간’과 행성 역행 순행 체크 택일 전문 앱',
      en: 'Shows when the Moon is void of course and when planets turn retrograde or direct, so you can pick your timing',
    },
    sweph: true,
    guide: 'voc-app-usage',
    stores: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=dev.lioluna.voidofcourse' },
      { label: 'App Store', url: 'https://apps.apple.com/kr/app/void-of-course/id6777887938' },
    ],
  },
  {
    name: 'Numerology',
    icon: '/assets/images/apps/numerology.png',
    desc: {
      ko: '이름과 생년월일을 넣고, 수비학 공식을 한눈에 계산하는 앱',
      en: 'Enter a name and birth date to see every numerology number at a glance',
    },
    sweph: false,
    guide: 'num-app-usage',
    stores: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.numerology.finderapp' },
    ],
  },
];

export const guidePath = (guide: string, lang: Lang) =>
  lang === 'en' ? `/en/${guide}/` : `/어플리케이션 사용방법/${guide}/`;

// Curated link hub shown on /links/ — the Linktree replacement.
// Kept deliberately short: one tap-target per line, no sub-text.
// Order = tap order on the page and the ItemList in schema.
export const hubLinks = (lang: Lang) => [
  { label: UI[lang].website, url: localPath('/', lang) },
  { label: UI[lang].apps, url: localPath('/apps/', lang) },
  { label: 'YouTube', url: YOUTUBE_URL },
];

// One-line blurb per category, shown on the home index.
export const CATEGORY_DESC: Record<string, string> = {
  '현대점성학 초급': '12별자리 · 2대 극성 · 4대 원소 · 3대 특질',
  '현대점성학 공통': '보이드 타임, 출생 시간 찾기 등 실전 주제',
  '어플리케이션 사용방법': 'Void of Course · 수비학 계산기 · Regulus Chart Astrology',
  '내가 바라보는 세상': '왜 점성학인가 · 점성학을 대하는 관점',
  '수비학': '수비학의 수와 그 의미',
  '현대점성학 중급': '',
  '현대점성학 고급': '',
  'Astrology Basics': 'The 12 signs · 2 polarities · 4 elements · 3 qualities',
  'Astrology in Practice': 'Void of course times, finding your birth time, and other practical topics',
  'App Guides': 'Void of Course · Numerology · Regulus Chart Astrology',
  'How I See the World': 'Why astrology · How I approach it',
};

// Order categories appear in on the home page.
export const CATEGORY_ORDER = [
  '내가 바라보는 세상',
  '어플리케이션 사용방법',
  '현대점성학 공통',
  '현대점성학 초급',
  'How I See the World',
  'App Guides',
  'Astrology in Practice',
  'Astrology Basics',
];

// Category name -> archive slug. Both languages share the slug, so
// /categories/<slug>/ and /en/categories/<slug>/ are each other's translation.
export const CATEGORY_MAP: Record<string, string> = {
  '현대점성학 초급': 'astrology-beginner',
  '현대점성학 중급': 'astrology-intermediate',
  '현대점성학 고급': 'astrology-advanced',
  '현대점성학 공통': 'astrology-common',
  '수비학': 'numerology',
  '내가 바라보는 세상': 'ego',
  '어플리케이션 사용방법': 'app-usage',
  'Astrology Basics': 'astrology-beginner',
  'Astrology in Practice': 'astrology-common',
  'How I See the World': 'ego',
  'App Guides': 'app-usage',
};

export function categorySlug(name: string): string {
  return CATEGORY_MAP[name] ?? slugify(name);
}

/** Percent-encode a root-relative path segment-by-segment (keeps the slashes). */
export function encodeHref(path: string): string {
  if (!path.startsWith('/')) return path;
  return path.split('/').map(encodeURIComponent).join('/');
}

// Mimics Jekyll's `slugify` filter (default mode).
export function slugify(str: string): string {
  return str
    .toString()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}
