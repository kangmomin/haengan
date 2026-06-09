# 행간(行間) · 합평 서비스

시·산문을 올리고 독자가 **합평**(별점 + 비평)을 남기며, 쌓인 합평을 **AI가 조건별로 종합 분석**해주는 문학 합평 플랫폼. 한지 질감·명조체·릴스형 몰입 읽기 등 '천천히 읽는' 정서를 지향한다.

> 요구사항은 [`PRD.md`](./PRD.md), 원본 목업은 [`reference/hapyeong_mockup.html`](./reference/hapyeong_mockup.html) 참고.

## 기술 스택

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Prisma 6** + **PostgreSQL** (개발 DB는 Railway)
- **Auth.js v5** — 이메일·비밀번호(Credentials) + JWT 세션
- 스타일: 글로벌 CSS 토큰 + CSS Modules (Tailwind 미사용)

## 시작하기

```bash
npm install
```

`.env` 작성:

```dotenv
DATABASE_URL="postgresql://<user>:<password>@<host>:<port>/<db>"
AUTH_SECRET="..."   # npx auth secret 으로 생성
AUTH_URL="http://localhost:3000"   # 메일 인증 링크 베이스 (프로덕션은 실제 도메인)

# 이메일 인증(Resend) — 미설정 시 인증 링크가 서버 콘솔에 출력됩니다
RESEND_API_KEY=""                  # Resend 대시보드에서 발급
EMAIL_FROM="행간 <onboarding@resend.dev>"   # 운영은 Resend에서 인증한 도메인 주소
```

DB 준비 후 개발 서버 실행:

```bash
npx prisma migrate dev    # 스키마 반영
npx prisma db seed        # 목업 기반 시드 데이터
npm run dev               # http://localhost:3000
```

**데모 계정**: `momin108902@gmail.com` / `haengan-demo`

## 디렉터리 구조

```
src/
  app/          라우트 — 피드(/) · 작품 상세(/work/[id]) · 프로필 · 로그인/가입 · 랭킹 · AI 합평 등
  components/   ui · layout · feed · work · profile · auth
  lib/          db(Prisma 싱글톤) · auth · currentUser · cover(절차적 표지) · summary(종합 집계) 등
prisma/         schema.prisma · seed.ts · migrations
reference/      원본 목업 HTML
PRD.md          제품 요구사항 명세
```

## 구현 현황

- [x] 디자인 시스템 · 반응형 레이아웃
- [x] Prisma 데이터 계층 · 시드(작품 11 · 합평 8)
- [x] 화면 ↔ DB 읽기 연동 (피드 릴스 · 작품 상세 · 프로필)
- [x] 이메일 인증 (로그인/회원가입/세션/보호) · 헤더 로그인 상태
- [ ] 쓰기 — 작품 게시 · 합평 작성(형식별 4축 입력)
- [ ] AI 합평 분석 · 결제 · 랭킹

## 주요 결정 사항

- **합평 4축 입력**: 합평 시 전체 별점 + 형식별 4축(시: 심상·운율·구조·정서 / 산문: 묘사·문장·구성·정서, 선택). 종합 탭 항목 점수는 4축 합평 **10건 이상**일 때 노출.
- **AI 합평 분석**(예정): 내 글이 받은 합평 / 내가 남긴 합평을 기간·작품별로 종합하는 유료 리포트.
