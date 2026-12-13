# 📘 K-Dream 포털 운영 & 사용법 가이드

> 이 문서는 **Notion(노션)** 페이지에 그대로 복사하여 붙여넣거나 `가져오기(Import) → Markdown`으로 바로 사용할 수 있도록 정리된 운영 매뉴얼입니다.

---

## 1. 전체 시스템 구조

| 구성 요소 | 역할 | 접속 주소 |
| --- | --- | --- |
| **GitHub (`adlli-sayho/kdream`)** | 모든 코드·글·설정이 저장되는 원본 저장소 | `https://github.com/adlli-sayho/kdream` |
| **Pages CMS** | 모바일/PC 웹에서 글·도구 카드·광고 ID를 수정하는 편집기 | `https://app.pagescms.org` |
| **Cloudflare Pages** | GitHub 변경 시 자동으로 정적 사이트를 빌드해 배포하는 호스팅 | `https://dash.cloudflare.com` |

---

## 2. 초기 1회 배포 설정 (Cloudflare Pages)

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** 클릭
2. `adlli-sayho/kdream` 저장소 선택
3. 빌드 설정 입력:
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable**: `NODE_VERSION` = `22`
4. **Save and Deploy** 클릭 → 1~2분 후 `https://kdream.pages.dev` (또는 할당된 주소) 생성 완료

---

## 3. 모바일·PC에서 콘텐츠 수정하기 (`app.pagescms.org`)

1. 브라우저에서 **`https://app.pagescms.org`** 접속 후 GitHub 로그인
2. **`adlli-sayho/kdream`** 저장소 선택
3. 좌측 메뉴(모바일은 좌측 상단 `≡` 버튼)에서 원하는 항목 선택:
   - **사이트 설정 & 애드센스**: 사이트 제목, 메인 히어로 문구, 문의 이메일, 애드센스 ID/슬롯 관리
   - **무료 도구 카드**: 홈에 노출되는 도구 카드 추가/수정, 순서(`order`), 배지(`NEW`, `인기`), 공개 여부(`published`) 변경
   - **팁 & 가이드 글**: 새 글 작성(**New entry**) 또는 기존 글 수정
   - **ads.txt (애드센스 소유권 확인)**: `pub-0000000000000000`을 본인 번호로 수정
4. 수정 후 우측 상단 **Save** 클릭 → GitHub에 자동 저장되며 Cloudflare Pages가 1~2분 내에 자동 재배포합니다.

---

## 4. 배포 전 미리보기 방법 (`preview` 브랜치 활용)

운영 사이트(`main`)에 바로 반영하지 않고 먼저 화면을 확인하고 싶을 때 사용합니다.

1. Pages CMS 상단 브랜치 선택기에서 **`preview`** 브랜치 선택
2. 글이나 설정을 수정하고 **Save** 클릭
3. Cloudflare Pages 대시보드 → **Deployments**에서 `preview` 빌드의 **임시 프리뷰 URL**(`https://preview.<프로젝트명>.pages.dev`) 클릭하여 화면 확인
4. 이상이 없으면 GitHub 저장소에서 `preview` → `main`으로 **Pull Request(병합)** 실행

---

## 5. 구글 애드센스 연동 체크리스트

- [ ] **필수 정책 페이지 확인**: `/privacy` (개인정보처리방침), `/terms` (이용약관), `/affiliate` (광고·제휴 안내) 푸터 연결 확인
- [ ] **`public/ads.txt` 수정**: Pages CMS의 `ads.txt` 메뉴에서 `pub-` 뒤 16자리 숫자를 본인 게시자 ID로 변경
- [ ] **애드센스 슬롯 입력**: Pages CMS → `사이트 설정 & 애드센스`에서 아래 항목 입력
  - `애드센스 스크립트 활성화`: `true`
  - `게시자 ID`: `ca-pub-XXXXXXXXXXXXXXXX`
  - `좌측 사이드바 광고 슬롯 ID (PC)` / `본문 중간 광고 슬롯 ID` / `하단 광고 슬롯 ID`
  - *(광고 승인 전에는 `활성화: false`, `미리보기 표시: true`로 두어 위치만 확인할 수 있습니다.)*

---

## 6. 새 무료 도구 페이지 추가 팁

- **간단한 카드 추가/수정**: Pages CMS의 **무료 도구 카드**에서 바로 가능
- **새로운 인터랙티브 도구 화면 제작**: `src/pages/tools/<도구이름>.astro` 파일을 추가한 뒤, Pages CMS에서 해당 경로(`/tools/<도구이름>`)로 도구 카드를 등록하면 홈과 사이드 패널에 자동 노출됩니다.
