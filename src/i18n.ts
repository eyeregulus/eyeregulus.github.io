// 사이트 언어를 정하는 단 한 곳(전역 상수). 주소가 /en/ 으로 시작하면 영어, 아니면 한국어.
// 메뉴·버튼처럼 화면에 고정으로 나오는 글자는 전부 아래 UI 에 있고, 글과 페이지의
// 영어판은 content/posts/en/, content/pages/en/ 에 같은 파일명으로 둔다.
// 확인: npm run build && npm run check
export type Lang = 'ko' | 'en';
export const LANGS: Lang[] = ['ko', 'en'];

export const langOf = (url: URL): Lang =>
  url.pathname.startsWith('/en/') ? 'en' : 'ko';

/** A site path on the given side: '/apps/' -> '/apps/' or '/en/apps/'. */
export const localPath = (path: string, lang: Lang) =>
  lang === 'en' ? `/en${path}` : path;

/** The same page in the other language (posts have their own rule: postTwin). */
export const twinPath = (path: string, lang: Lang) =>
  lang === 'en' ? path.slice('/en'.length) : `/en${path}`;

export const UI = {
  ko: {
    htmlLang: 'ko-KR',
    ogLocale: 'ko_KR',
    siteDescription:
      '현대점성학과 수비학으로 나를 이해하는 이야기. 보이드 오브 코스, 네이탈 차트, 수비학 계산 앱도 함께.',
    summary:
      '현대점성학과 수비학으로 나를 이해하는 이야기를 글과 영상으로 나눕니다. 보이드 오브 코스, 네이탈 차트, 수비학 계산 앱을 직접 만들어 배포하는 1인 창작자·개발자.',
    knowsAbout: ['현대점성학', '수비학', '보이드 오브 코스', '네이탈 차트', 'Astrology', 'Numerology'],
    tagline: '사자의 눈으로 세상을 헤아린다',
    // home
    channelCta: '채널 보기 →',
    myApps: '만든 앱',
    engineNote:
      'Regulus Chart · Void of Course는 NASA JPL 천체력을 바탕으로 한 <b>SWISS EPHEMERIS</b>를 정식 Professional License로 탑재해 계산합니다.',
    howTo: '사용법',
    read: '글 읽기',
    topics: '갈래',
    postCount: (n: number) => `${n}편`,
    // posts
    prev: '이전',
    next: '다음',
    date: (d: Date) => `${d.getUTCFullYear()}. ${d.getUTCMonth() + 1}. ${d.getUTCDate()}.`,
    readTime: (min: number) => (min < 1 ? '1분 미만' : `${min}분`),
    // archives
    tags: '태그',
    tagsDescription: '아이레굴루스 글을 태그별로 모아봅니다.',
    categoryDescription: (name: string, n: number) =>
      `아이레굴루스 「${name}」 카테고리, 글 ${n}편.`,
    // footer + link hub
    allLinks: '링크 모음',
    privacy: '개인정보처리방침',
    terms: '이용약관',
    links: '링크',
    linksDescription:
      'Eye of regulus(아이레굴루스) 공식 링크. 현대점성학·수비학 블로그, 직접 만든 점성 앱, YouTube 채널.',
    website: '홈페이지',
    apps: '앱',
    home: '홈',
    goHome: 'Eyeregulus 홈으로 →',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    siteDescription:
      'Understanding yourself through modern astrology and numerology, with apps for void of course Moon times, natal charts, and numerology.',
    summary:
      'Writing and videos about understanding yourself through modern astrology and numerology. A one-person creator and developer who makes apps for void of course Moon times, natal charts, and numerology.',
    knowsAbout: ['Modern astrology', 'Numerology', 'Void of course Moon', 'Natal chart', 'Astrology'],
    tagline: 'Fathoming the world with the eyes of a lion',
    channelCta: 'Visit channel →',
    myApps: 'Apps I made',
    engineNote:
      'Regulus Chart and Void of Course calculate with <b>SWISS EPHEMERIS</b>, based on NASA JPL ephemerides, under a Professional License.',
    howTo: 'How to use',
    read: 'Read',
    topics: 'Topics',
    postCount: (n: number) => (n === 1 ? '1 post' : `${n} posts`),
    prev: 'Previous',
    next: 'Next',
    date: (d: Date) =>
      d.toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'short', day: 'numeric' }),
    readTime: (min: number) => (min < 1 ? 'under 1 min read' : `${min} min read`),
    tags: 'Tags',
    tagsDescription: 'Eyeregulus posts, grouped by tag.',
    categoryDescription: (name: string, n: number) =>
      `Eyeregulus posts in “${name}” (${n}).`,
    allLinks: 'Links',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    links: 'Links',
    linksDescription:
      'Official links for Eye of regulus: a modern astrology and numerology blog, astrology apps, and a YouTube channel.',
    website: 'Website',
    apps: 'Apps',
    home: 'Home',
    goHome: 'Go to the Eyeregulus home page →',
  },
};
