# VETTAR v2.3 FINAL (6개 국어 지원) — 100% 무인 자동화 배포 & 런칭 키트

이 압축 파일 안에는 **Vettar**를 초기자본 0원, 완전 무인 자동화로 가동하는 데 필요한 모든 파일이 들어 있습니다.

## 1. 포함된 파일 구성
- `index.html` — 독창적 스위스 정밀 계측 디자인 최종 웹앱 (AI 34종 + 3초 매칭 + 실시간 OpenRouter API + `/` 필터)
- `scripts/check_radar.mjs` — 34개 AI 공식 가격 페이지를 자동 순찰·검증하는 무의존성 Node.js 20 봇
- `.github/workflows/radar-bot.yml` — 6시간마다 봇을 자동 실행하고 `radar-status.json`을 커밋하는 GitHub Actions 워크플로우
- `radar-status.json` — 첫날부터 즉시 정상 동작하도록 채워둔 34종 기준 텔레메트리 데이터
- `robots.txt` / `sitemap.xml` — 구글·빙 검색엔진 자동 색인용 SEO 파일
- `_headers` — Cloudflare Pages 보안 헤더 + `radar-status.json` 실시간 캐시 갱신 설정

---

## 2. GitHub 업로드 & 6시간 자동 봇 켜기 (딱 3분)

### Step A. 파일 업로드
1. 이 `vettar-final-pack.zip` 파일의 압축을 PC에 풉니다.
2. GitHub의 `vettar` 저장소로 들어갑니다.
3. **`Add file` → `Upload files`** 를 클릭합니다.
4. 압축 푼 폴더 안의 **모든 파일과 폴더**(`index.html`, `radar-status.json`, `robots.txt`, `sitemap.xml`, `_headers`, `scripts`, `.github`, `LAUNCH_KIT.md`)를 한 번에 드래그해서 올리고 초록색 **`Commit changes`** 를 누릅니다.
   - *참고:* 만약 브라우저 보안상 `.github` 폴더가 웹 업로드에서 빠졌다면, GitHub에서 `Add file` → `Create new file` 클릭 후 파일명에 `.github/workflows/radar-bot.yml`을 입력하고 압축 푼 파일 내용을 그대로 붙여넣어 저장하면 됩니다.

### Step B. 자동 봇 첫 수동 실행 테스트 (10초)
1. GitHub `vettar` 저장소 상단 탭에서 **`Actions`** 를 누릅니다.
2. 왼쪽 목록에서 **`Vettar Live Pricing Telemetry Bot`** 을 클릭합니다.
3. 우측의 **`Run workflow`** → 초록색 **`Run workflow`** 버튼을 누릅니다.
4. 약 20~30초 뒤 초록색 체크 표시(✓)가 뜨면 성공! 이제부터 **태훈 님이 아무것도 안 해도 6시간마다 34개 공식 가격 페이지를 자동 순찰하고 Cloudflare Pages 사이트를 자동 업데이트**합니다.

---

## 3. 초보자 자동/빠른 승인 해외 제휴 링크 꽂기

`index.html` 파일을 열면 스크립트 맨 위 `AFFILIATE_LINKS` 영역이 있습니다. 아래 툴 중 가입해서 발급받은 링크만 따옴표 안에 붙여넣고 커밋하면 즉시 수익 버튼으로 바뀝니다.

| 우선순위 | AI 툴 | 수수료 구조 | 가입 경로 (공식 사이트 하단 Affiliates) |
| :---: | :--- | :--- | :--- |
| 1 | **ElevenLabs** | 결제액 22% (최대 12개월 반복) | `elevenlabs.io/affiliates` |
| 2 | **Make** | 결제액 20% (최대 24개월 반복) | `make.com/en/partners-directory` (PartnerStack) |
| 3 | **Writesonic** | 결제액 30% 평생 반복 | `writesonic.com/affiliate` (FirstPromoter) |
| 4 | **HeyGen** | 결제액 20% 반복 | `heygen.com/affiliate-program` (Rewardful) |
| 5 | **Kittl** | 결제액 20~30% | `kittl.com/affiliates` (Impact) |
| 6 | **n8n** | 클라우드 결제 30% 반복 | `n8n.io/affiliates` (PartnerStack) |
| 7 | **Notion** | 첫해 결제액 50% | `notion.com/affiliates` (PartnerStack) |
| 8 | **Descript** | 결제액 15% 반복 | `descript.com/affiliate` |

*(팁: 가입할 때 웹사이트 주소 칸에 `https://vettar.pages.dev` 를 그대로 넣으시면 됩니다. 정산 계좌는 첫 달러가 쌓인 뒤 PayPal 또는 Wise로 연결하시면 됩니다.)*

---

## 4. 0원 첫 외국인 트래픽 투하 복붙 템플릿

> 반드시 개인 SNS가 아닌 **Vettar 전용 계정**으로 올리세요.

### A. Reddit (`r/SideProject` / `r/InternetIsBeautiful` / `r/ArtificialInteligence`)
```text
Title: I got tired of fake AI "Top 10" affiliate blogs with outdated prices, so I built a zero-ad 3-click AI stack matcher & live pricing telemetry board

Body:
Every time I tried to figure out the leanest AI tool stack for a set monthly budget, search results were full of SEO spam pushing whatever pays the highest commission, with 2024 pricing still listed.

So I built Vettar (https://vettar.pages.dev) — a free, zero-cookie, zero-ad web app:
- 01 / Stack Matcher: Pick your workflow, monthly budget (including $0 free-only), and priority to get a 3-tool combination + annual savings estimate.
- 02 / Live Pricing Radar: Tracks 34 major AI platforms (ChatGPT, Claude, Gemini, Cursor, Windsurf, Midjourney, Runway, Kling, ElevenLabs, n8n, etc.) with an automated bot scanning official pricing endpoints every 6 hours for price drift.
- 03 / Live API Feed: Pulls real-time per-1M token pricing directly from OpenRouter's public API.

No login wall, no popups, dark & light mode, press `/` to filter instantly. Would genuinely appreciate feedback on any missing tools or pricing quirks!
```

### B. Hacker News (`Show HN`)
```text
Title: Show HN: Vettar – 3-click AI stack matcher and automated pricing drift radar

Text:
I built a lightweight, static web app (hosted on Cloudflare Pages with a GitHub Actions bot) to compare 34 major AI tools without SEO fluff or outdated blog tables.

Live demo: https://vettar.pages.dev

How it works:
- Every 6 hours, a zero-dependency Node script checks official pricing URLs, computes a SHA-256 fingerprint of detected dollar tiers, and flags price drift in a static JSON file.
- The Live API Feed queries OpenRouter's public API client-side for live per-1M token costs.
- Zero cookies, zero login walls, and rankings are purely algorithmic (workflow + budget + priority).

Curious what tools or hidden billing gotchas I should track next.
```

### C. 무료 AI 디렉토리 등록 (1회 등록 → 장기 구글 검색 유입)
- **SaaSHub** (`saashub.com`)
- **AlternativeTo** (`alternativeto.net`)
- **Peerlist** (`peerlist.io`)
- **There's An AI For That / Toolify** (무료 제출 슬롯 활용)

---

## 5. 방문자 숫자 실시간 보기 (0원 · 쿠키 없음)
1. Cloudflare 대시보드 왼쪽 메뉴 **`관찰 가능성` 또는 `Web Analytics`** 클릭
2. `vettar.pages.dev` 사이트 추가 → 자동 활성화(Cloudflare Pages는 1클릭으로 코드 수정 없이 켜집니다)
3. 이제부터 어느 나라에서 몇 명이 들어왔는지 실시간으로 확인하실 수 있습니다.

---

## 6. 6개 국어 자동 지원 & 국가별 공유 링크 활용법 (v2.3 추가)
Vettar v2.3은 **영어(EN), 한국어(KO), 일본어(JA), 중국어(ZH), 스페인어(ES), 독일어(DE)** 6개 국어를 완전 지원합니다. (UI + 34개 AI 설명·주의사항 + 모달 전체 번역 포함)

- **자동 언어 감지:** 방문자의 브라우저 언어를 자동으로 감지해 첫 화면을 띄워주며, 우측 상단 언어 선택창에서 언제든 1클릭 전환할 수 있습니다.
- **국가별 맞춤 홍보 링크:** 주소 뒤에 `?lang=코드`만 붙이면 해당 언어로 바로 열립니다.
  - 영미권 (Reddit / HN): `https://vettar.pages.dev`
  - 한국 커뮤니티 공유: `https://vettar.pages.dev/?lang=ko`
  - 일본 X(트위터) 공유: `https://vettar.pages.dev/?lang=ja`
  - 독일/스페인/중국어권: `?lang=de`, `?lang=es`, `?lang=zh`
