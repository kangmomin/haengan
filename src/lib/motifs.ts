// 행간 UI 모티프 아이콘 (목업 MOTIF 맵 이식)
// 고정 SVG 문자열 — Motif 컴포넌트에서 렌더한다.

export const MOTIF = {
  poem: `<svg viewBox="0 0 100 100"><path d="M30 74 Q60 58 74 26" stroke="#243E30" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="74" cy="26" r="5" fill="#2E5247"/><line x1="30" y1="74" x2="41" y2="68" stroke="#243E30" stroke-width="3.2" stroke-linecap="round"/></svg>`,
  prose: `<svg viewBox="0 0 100 100"><path d="M50 32 Q34 24 22 30 V72 Q34 66 50 74 Q66 66 78 72 V30 Q66 24 50 32 Z" fill="#CDD5C4" stroke="#243E30" stroke-width="2.2"/><line x1="50" y1="32" x2="50" y2="74" stroke="#243E30" stroke-width="2"/></svg>`,
  seal: `<svg viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" rx="16" fill="#243E30"/><text x="50" y="70" text-anchor="middle" font-family="Nanum Myeongjo,serif" font-weight="800" font-size="50" fill="#F3F0E8">行</text></svg>`,
  spark: `<svg viewBox="0 0 100 100"><g stroke="#2E5247" stroke-width="3" stroke-linecap="round"><line x1="50" y1="22" x2="50" y2="78"/><line x1="22" y1="50" x2="78" y2="50"/><line x1="32" y1="32" x2="68" y2="68"/><line x1="68" y1="32" x2="32" y2="68"/></g><circle cx="50" cy="50" r="7" fill="#243E30"/></svg>`,
  deco: `<svg viewBox="0 0 100 100"><circle class="riso" cx="58" cy="42" r="30" fill="#2E5247" opacity=".5"/><circle cx="58" cy="42" r="30" fill="none" stroke="#243E30" stroke-width="1" opacity=".4"/><circle cx="58" cy="42" r="20" fill="none" stroke="#243E30" stroke-width="1" opacity=".3"/></svg>`,
} as const;

export type MotifName = keyof typeof MOTIF;
