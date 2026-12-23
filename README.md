# Eyeregulus

현대 점성학·수비학 블로그. Jekyll(minimal-mistakes) → **Astro** 로 이전한 버전.

## 개발

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run check    # 빌드 뒤 한국어/영어 점검: 짝 페이지, 영어 화면에 남은 한글, 깨진 링크
npm run preview  # 빌드 결과 미리보기
```

Node 20+ 필요. Ruby / Bundler 불필요.

## 구조

| 경로 | 내용 |
| --- | --- |
| `src/content/posts/*.md` | 글. 파일명(날짜 제외)이 그대로 URL slug. frontmatter: `title`, `date`, `categories`, `tags`, `pinned`, `updated?`, `feature_row?` |
| `src/content/pages/*.md` | 단독 페이지 (about, apps, review, reserve, privacy-*, terms-*) |
| `src/content/posts/en/*.md`, `src/content/pages/en/*.md` | 영어판. **한국어 파일과 같은 파일명** |
| `src/i18n.ts` | **사이트 언어(전역 상수).** 언어 판정 + 메뉴·버튼·하단 글자의 한/영 |
| `src/consts.ts` | 사이트 설정 · 네비 · 카테고리 이름↔슬러그 매핑 · 저자 정보 |
| `src/layouts/` | `BaseLayout`(공통 뼈대), `PostLayout`, `PageLayout`, `SplashPageLayout` |
| `src/components/` | Masthead, Footer, Modals(개인정보·약관), FeatureRow, ArchiveSingle, Sidebar 등 |
| `src/pages/[...path].astro` | 글 + 단독 페이지 라우팅 (URL 100% 보존) |
| `src/pages/[...lang]/` | 홈 · 링크 · 태그 · 카테고리. 파일 하나로 한/영 두 벌을 만든다 |
| `src/pages/feed.xml.ts` | RSS |
| `public/` | 정적 자산 (`assets/`, `CNAME`, `ads.txt`, 검색엔진 인증 파일 등) |

디자인은 `src/styles/global.css` 한 파일이다. (`public/assets/css/main.css` 는 Jekyll 때 것으로 쓰지 않는다.)

## 앱 방침 · 약관 · 사용법

앱에 대한 글은 **앱 레포의 `기능.md` 만 보고** 고친다. 앱 코드를 다시 뒤지지 않는다.
앱이 바뀌면 `기능.md` 를 먼저 고치고, 아래 글을 한국어와 `en/` 함께 고친다.

| 앱 | 보는 파일 | 고치는 글 |
| --- | --- | --- |
| Void of Course | `Application/Void-of-course/기능.md` | `pages/privacy-void-of-course`, `pages/terms-void-of-course`, `posts/voc-app-usage` |
| Regulus Chart | `Application/Regulus-chart/기능.md` | `pages/privacy-regulus-chart`, `pages/terms-regulus-chart`, `pages/delete-account-regulus-chart`, `posts/regulus-chart-app-usage` |
| 수비학 계산기 | `Application/Numerology-finder/기능.md` | `pages/privacy-numerology`, `pages/terms-numerology`, `posts/num-app-usage` |

- 앱 한 줄 소개는 `pages/apps.md` 와 `src/consts.ts` 의 `APPS`.
- 방침·약관은 시행일을, 사용법은 머리말의 `updated` 를 그날 날짜로 바꾼다.
- 사이트 자체의 방침·약관(맨 아래 팝업)은 `src/components/privacy-modal*.html`, `terms-modal*.html`.

## 한국어 / 영어

모든 페이지 오른쪽 위에 **태극기 / 성조기** 가 있고, 누르면 그 페이지의 다른 언어판으로 간다.
주소가 `/en/` 으로 시작하면 영어, 아니면 한국어다. 판정은 `src/i18n.ts` 한 곳에서만 한다.

- 새 글: `posts/foo.md`(한국어) 와 `posts/en/foo.md`(영어) 를 같이 만든다. 버튼은 저절로 이어진다.
- 영어판의 내부 링크는 `/en/...` 으로 쓴다.
- 영어판이 없는 글은 성조기가 영어 홈으로 가고, `npm run check` 가 `not translated` 로 알려준다.
- 앱 약관·개인정보·계정 삭제 페이지는 스토어와 앱이 한국어 주소를 열기 때문에
  `with_english: true` 로 한국어 아래에 영어판을 함께 보여준다.

## URL 보존

기존 Jekyll permalink(`/:categories/:title/`)를 한글 카테고리 경로 그대로 유지한다.
예: `/현대점성학 초급/astrology_Basic_1/`. 카테고리 아카이브는 영문 슬러그
(`/categories/astrology-beginner/`). 매핑은 `src/consts.ts`의 `CATEGORY_MAP`.

## 배포

GitHub Pages + Actions (`.github/workflows/deploy.yml`).
저장소 Settings → Pages → Source = **GitHub Actions** 로 설정하면
`main` 푸시마다 빌드·배포된다. `public/CNAME` 이 커스텀 도메인을 유지한다.

## 이전 시 제거된 것

- giscus 댓글
- lunr / Algolia 검색
- Jekyll / Ruby / `_config.yml`
