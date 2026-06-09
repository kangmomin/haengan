import type { WorkType } from "@prisma/client";

// 형식별 4축 (OQ-1b 결정). 시: 심상·운율·구조·정서 / 산문: 묘사·문장·구성·정서
export const ASPECT_AXES: Record<WorkType, string[]> = {
  POEM: ["심상", "운율", "구조", "정서"],
  PROSE: ["묘사", "문장", "구성", "정서"],
};

// 항목 점수를 종합 탭에 노출할 최소 표본 (OQ-1a 결정)
export const MIN_ASPECT_REVIEWS = 10;

export type ReviewLite = {
  rating: number;
  aspectScores: unknown;
  body: string;
};

export type AspectAverage = { label: string; value: number; pct: number };

export type Summary = {
  count: number;
  avg: number | null;
  axes: string[];
  /** 4축 별점 보유 합평이 MIN_ASPECT_REVIEWS 이상일 때만 채워진다. 미만이면 null. */
  aspectAverages: AspectAverage[] | null;
  aspectSampleCount: number;
  keywords: string[];
};

export function summarize(type: WorkType, reviews: ReviewLite[]): Summary {
  const count = reviews.length;
  const avg = count ? reviews.reduce((s, r) => s + r.rating, 0) / count : null;
  const axes = ASPECT_AXES[type];

  const withAspect = reviews.filter(
    (r) => r.aspectScores != null && typeof r.aspectScores === "object",
  );

  let aspectAverages: AspectAverage[] | null = null;
  if (withAspect.length >= MIN_ASPECT_REVIEWS) {
    aspectAverages = axes.map((label) => {
      const vals = withAspect
        .map((r) => (r.aspectScores as Record<string, number>)[label])
        .filter((v): v is number => typeof v === "number");
      const a = vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : 0;
      return { label, value: a, pct: Math.round((a / 5) * 100) };
    });
  }

  return {
    count,
    avg,
    axes,
    aspectAverages,
    aspectSampleCount: withAspect.length,
    keywords: extractKeywords(reviews.map((r) => r.body)),
  };
}

// 빈도 기반 경량 키워드 추출 (OQ-1c 기본값). 형태소 분석 없이 2글자+ 한글 토큰 빈도 상위.
const STOPWORDS = new Set([
  "그리고", "하지만", "그러나", "느낌", "정말", "조금", "이라는", "있어요", "같아요",
  "좋아요", "좋았", "생각", "마지막", "한번", "다만", "저는", "저라면", "그대로",
]);

function extractKeywords(bodies: string[], topN = 5): string[] {
  const freq = new Map<string, number>();
  for (const b of bodies) {
    const words = b.match(/[가-힣]{2,}/g) ?? [];
    for (const w of words) {
      if (STOPWORDS.has(w)) continue;
      freq.set(w, (freq.get(w) ?? 0) + 1);
    }
  }
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map((e) => e[0]);
}
