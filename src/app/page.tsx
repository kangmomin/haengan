import { prisma } from "@/lib/db";
import { timeAgo } from "@/lib/time";
import WorkReel, { type FeedWork } from "@/components/feed/WorkReel";

// Prisma 쿼리 + 하드코딩 현재 사용자라 정적 프리렌더되면 DB 스냅샷이 baking됨 → 동적 강제.
// 인증 도입 후 세션 쿠키를 읽으면 자동 동적화되므로 임시 브릿지.
export const dynamic = "force-dynamic";

export default async function FeedPage() {
  const works = await prisma.work.findMany({
    where: { status: "PUBLISHED", isPublic: true },
    include: { author: true, _count: { select: { reviews: true } } },
    orderBy: { createdAt: "desc" },
  });

  const feed: FeedWork[] = works.map((w) => ({
    id: w.id,
    type: w.type,
    title: w.title,
    author: w.author.nickname ?? w.author.name ?? "익명",
    body: w.body,
    when: timeAgo(w.createdAt),
    reviewCount: w._count.reviews,
    likeCount: w.likeCount,
    coverSeed: w.coverSeed,
  }));

  return <WorkReel works={feed} />;
}
