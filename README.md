# PocketWisdom GPT

100년간 AI·머신러닝·딥러닝·강화학습·생성형 AI 역사를 관통하는 **실존 인물의 검증된 인용**을 모바일 카드 UI로 제공하고, GPT API가 **한·영·일 3개국어** 맥락 해설을 추가하는 PWA입니다.

**Repository:** [github.com/leehaejin02/goorm-260529-gpt-wisdom](https://github.com/leehaejin02/goorm-260529-gpt-wisdom)

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **앱 이름** | PocketWisdom GPT |
| **콘텐츠** | Turing, Shannon, Hinton 등 AI/ML 선구자 30개 검증 인용 |
| **해설** | GPT API — 역사적 맥락 · 현대 통찰 · 오늘의 통찰 (KO/EN/JA) |
| **플랫폼** | 모바일 퍼스트 PWA (React + Vite + Vercel) |

### 콘텐츠 전략

- **명언 본문:** `quotes.json`에 큐레이션된 정적 데이터 (GPT가 새 명언을 생성하지 않음)
- **해설:** 3단계 우선순위
  1. **정적 캐시** — `enrichments/index.json` (4개 사전 저장)
  2. **GPT 실시간** — OpenAI API 호출 (`gpt-4o-mini`)
  3. **자동 fallback** — GPT 실패 시 quote 메타데이터 기반 기본 해설

---

## Tech Stack

- **Frontend:** React 18 + Vite + TypeScript + Framer Motion
- **Backend:** Vercel Serverless Functions
- **Local Dev API:** `tsx` 기반 `scripts/dev-api.ts`
- **AI:** OpenAI GPT (`gpt-4o-mini`)
- **Deploy:** GitHub → Vercel

---

## Features (MVP)

- 모바일 최적화 Wisdom Card UI (좌우 스와이프 탐색)
- 30개 큐레이션 AI/ML 명언 (1943 Turing → 2023 Bengio)
- GPT 3개국어 해설 (맥락 · 현대 통찰 · 오늘의 통찰)
- 분야 필터: ML / DL / RL / GenAI
- 오늘의 명언 (날짜 시드)
- 즐겨찾기 (localStorage)
- Web Share API
- PWA (홈 화면 추가)
- 다크 모드 기본 UI

---

## Quick Start

### 1. Install

```bash
npm install
```

### 2. Environment

```bash
cp .env.example .env
```

`.env`에 OpenAI API 키를 설정합니다.

```env
OPENAI_API_KEY=sk-your-openai-api-key-here
OPENAI_MODEL=gpt-4o-mini
```

### 3. Development

**권장 — API + 프론트엔드 (2개 터미널):**

```bash
# 터미널 1 — 백엔드 API (port 3000)
npm run dev:api

# 터미널 2 — 프론트엔드 (port 5173, /api → 3000 프록시)
npm run dev
```

**프론트엔드만 (정적 fallback 해설):**

```bash
npm run dev
```

**Vercel CLI (배포 환경과 동일):**

```bash
npx vercel dev
```

### 4. Build

```bash
npm run build
npm run preview
```

---

## Deploy to Vercel

1. GitHub repository push
2. [Vercel](https://vercel.com)에서 Import
3. Environment Variables 설정:
   - `OPENAI_API_KEY` — OpenAI API 키 (잔액/할당량 필요)
   - `OPENAI_MODEL` — (optional) 기본값 `gpt-4o-mini`
4. Deploy

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/quotes?field=ML` | 명언 목록 (field: ML, DL, RL, GenAI) |
| GET | `/api/daily?date=2026-05-29` | 오늘의 명언 |
| GET | `/api/enrich?quoteId=...&lang=ko` | GPT 해설 (캐시 → GPT → fallback) |

### `/api/enrich` 응답 필드

| 필드 | 설명 |
|------|------|
| `content` | `{ context, modernInsight, summary }` |
| `cached` | 정적 캐시 또는 GPT 생성 여부 |
| `fallback` | GPT 실패 시 자동 생성 fallback 여부 |

---

## Project Structure

```
goorm-260529-gpt-wisdom/
├── api/                      # Vercel Serverless Functions
│   ├── enrich.ts             # GPT 3개국어 해설
│   ├── quotes.ts             # 명언 목록
│   ├── daily.ts              # 오늘의 명언
│   ├── _lib/                 # 공유 로직
│   └── data/
│       ├── quotes.json       # 30개 큐레이션
│       └── enrichments/      # 정적 GPT 캐시 (4개)
├── scripts/
│   ├── dev-api.ts            # 로컬 API 서버 (Vercel CLI 불필요)
│   └── generate-icons.mjs    # PWA 아이콘 생성
├── src/
│   ├── components/           # WisdomCard, CardDeck, Layout 등
│   ├── pages/                # Home, Daily, Explore, Favorites
│   ├── hooks/                # useQuote, useEnrichment, useFavorites
│   ├── data/                 # 프론트엔드 fallback 데이터
│   └── i18n/                 # UI 라벨 (KO/EN/JA)
└── public/icons/             # PWA 아이콘
```

---

## 오류 수정 및 개선 사항

### 1. 로컬 개발 API 서버 추가 (`scripts/dev-api.ts`)

- **문제:** `vercel dev`는 Vercel CLI 로그인이 필요해 로컬 API 테스트가 어려웠음
- **해결:** `npm run dev:api`로 port 3000에서 Serverless API를 로컬 실행
- Vite 프록시(`/api` → `localhost:3000`)와 연동

### 2. dev-api mock 응답 무한 재귀 수정

- **문제:** VercelResponse mock의 `setHeader`가 자기 자신을 호출해 stack overflow 발생
- **해결:** 별도 mock 객체를 생성해 Node.js `ServerResponse`에 위임

### 3. GPT 실패 시 500 → graceful fallback

- **문제:** OpenAI API 오류(429 할당량 초과 등) 시 `/api/enrich`가 500 반환, 콘솔에 Internal Server Error 표시
- **해결:** `buildFallbackEnrichment()`로 quote별 fallback 해설을 생성해 **200 OK** 반환
- 응답에 `fallback: true` 플래그 포함

### 4. 정적 해설 캐시 확장

- `turing-1950-imitation-game` GPT 해설을 정적 캐시에 추가 (총 4개)
- 프론트엔드·백엔드 양쪽 `enrichments/index.json` 동기화

### 5. OpenAI 할당량 이슈 (운영 참고)

- GPT 실시간 해설은 **OpenAI API 키 + 잔액/할당량**이 필요
- 429 오류 시 앱은 fallback 해설로 정상 동작 (앱 버그 아님)
- [OpenAI Billing](https://platform.openai.com/account/billing)에서 크레딧 확인

---

## Content Policy

- 모든 인용은 `verified: true` + 출처 필수
- GPT는 **새 명언을 생성하지 않음** — 맥락·해설만 생성
- 3개국어는 번역이 아닌 각 언어권 독자에 맞는 자연스러운 서술

---

## License

MIT
