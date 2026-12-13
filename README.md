# K-Dream 정적 포털 (Astro + Pages CMS + Cloudflare Pages)

워드프레스나 별도 DB 서버 없이 **Astro(정적 사이트)** + **Pages CMS(`app.pagescms.org`)** + **Cloudflare Pages**로 운영하는 한국형 무료 도구 & 팁 포털입니다.

## 주요 기능

- **모바일/PC 웹 편집 ([app.pagescms.org](https://app.pagescms.org))**: `.pages.yml` 설정을 통해 브라우저에서 사이트 설정, 애드센스 ID, 무료 도구 카드, 팁 글, `public/ads.txt`를 바로 수정·배포할 수 있습니다.
- **Google AdSense 완벽 지원**:
  - 좌측 사이드바(PC 전용), 본문 중간, 하단 광고 슬롯 (`src/components/AdSlot.astro`)
  - `public/ads.txt` 포함
  - 필수 정책 페이지: `/privacy` (개인정보처리방침), `/terms` (이용약관), `/affiliate` (광고·제휴 안내)
- **브라우저 기반 무료 웹 도구 3종 포함**:
  - 글자수 세기 (`/tools/char-counter`)
  - 퍼센트·할인율 계산기 (`/tools/percent-calc`)
  - 디데이(D-Day) 계산기 (`/tools/dday-calc`)
- **Cloudflare Pages 최적화**: `dist/` 정적 빌드, `sitemap-index.xml`, `robots.txt`, `_headers` 보안 헤더 포함.

## 로컬 실행

```bash
npm install
npm run dev
npm run build
```

## Cloudflare Pages 배포 설정

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `22`

## Pages CMS 사용 방법

1. [app.pagescms.org](https://app.pagescms.org)에 GitHub 계정으로 로그인합니다.
2. `adlli-sayho/kdream` 저장소를 선택합니다.
3. 좌측 메뉴에서 **사이트 설정 & 애드센스**, **무료 도구 카드**, **팁 & 가이드 글**, **ads.txt**를 모바일이나 PC 브라우저에서 바로 수정하고 저장(Commit)하면 Cloudflare Pages가 자동으로 재배포됩니다.
