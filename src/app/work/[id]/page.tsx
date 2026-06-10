import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { timeAgo } from "@/lib/time";
import { summarize } from "@/lib/summary";
import Cover from "@/components/ui/Cover";
import Motif from "@/components/ui/Motif";
import BackLink from "@/components/ui/BackLink";
import { getCurrentUser } from "@/lib/currentUser";
import ReviewTabs from "@/components/work/ReviewTabs";
import ShareButton from "@/components/work/ShareButton";
import styles from "./detail.module.css";

export const dynamic = "force-dynamic";

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = await prisma.work.findUnique({
    where: { id },
    include: {
      author: true,
      reviews: { include: { author: true }, orderBy: { createdAt: "desc" } },
    },
  });
  if (!work) notFound();

  const me = await getCurrentUser();

  const summary = summarize(
    work.type,
    work.reviews.map((r) => ({ rating: r.rating, aspectScores: r.aspectScores, body: r.body })),
  );
  const reviews = work.reviews.map((r) => ({
    id: r.id,
    author: r.author.nickname ?? r.author.name ?? "익명",
    rating: r.rating,
    body: r.body,
  }));
  const authorName = work.author.nickname ?? work.author.name ?? "익명";
  const cat = work.type === "POEM" ? "시" : "산문";

  return (
    <main className="wrap">
      <div className={styles.topbar}>
        <BackLink href="/">← 둘러보기</BackLink>
        {work.isPublic ? <ShareButton title={work.title} author={authorName} /> : null}
      </div>

      <div className={styles.reading}>
        <Cover seed={work.coverSeed} className={styles.hero} />
        <div className={styles.cat}>{cat}</div>
        <h2>{work.title}</h2>
        <div className={styles.meta}>
          {authorName} · {timeAgo(work.createdAt)}
        </div>
        <div className={styles.body}>{work.body}</div>
      </div>

      <Link href="/ai" className={styles.aiLine}>
        <Motif name="spark" className={styles.spark} />
        <div className={styles.aiT}>AI 합평 분석</div>
        <div className={styles.aiD}>
          내 글이 받은 합평과 내가 남긴 합평을 기간·작품별로 읽어 드립니다
        </div>
        <span className={styles.aiLink}>AI 합평 열기 →</span>
      </Link>

      <ReviewTabs
        reviews={reviews}
        summary={summary}
        loggedIn={!!me}
        workId={work.id}
        allowReviews={work.allowReviews}
      />
    </main>
  );
}
