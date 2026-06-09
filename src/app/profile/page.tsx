import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";
import { signOut } from "@/auth";
import { prisma } from "@/lib/db";
import { timeAgo } from "@/lib/time";
import ProfileTabs, { type MyWork, type MyReview } from "@/components/profile/ProfileTabs";
import styles from "./profile.module.css";

export const dynamic = "force-dynamic";

function fmtDate(d: Date): string {
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
}

export default async function ProfilePage() {
  const me = await getCurrentUser();
  if (!me) {
    redirect("/login");
  }

  const [works, reviews] = await Promise.all([
    prisma.work.findMany({
      where: { authorId: me.id },
      include: { _count: { select: { reviews: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.review.findMany({
      where: { authorId: me.id },
      include: { work: { include: { author: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const receivedCount = works.reduce((s, w) => s + w._count.reviews, 0);
  const name = me.nickname ?? me.name ?? "익명";

  const myWorks: MyWork[] = works.map((w) => ({
    id: w.id,
    title: w.title,
    type: w.type,
    coverSeed: w.coverSeed,
    when: timeAgo(w.createdAt),
    reviewCount: w._count.reviews,
    likeCount: w.likeCount,
  }));
  const myReviews: MyReview[] = reviews.map((r) => ({
    id: r.id,
    workId: r.workId,
    workTitle: r.work.title,
    workType: r.work.type,
    workAuthor: r.work.author.nickname ?? r.work.author.name ?? "익명",
    coverSeed: r.work.coverSeed,
    when: timeAgo(r.createdAt),
    rating: r.rating,
    body: r.body,
  }));

  return (
    <main className="wrap">
      <div className={styles.profile}>
        <div className={styles.pmono}>{name.charAt(0)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span className={styles.nm}>{name}</span>
          <div className={styles.em}>{me.email}</div>
        </div>
        <Link href="/profile/settings" className={styles.setLink}>
          설정 →
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button className={styles.logout} type="submit">
            로그아웃
          </button>
        </form>
        {me.subscription === "MONTHLY" ? (
          <span className={styles.subm}>
            AI 합평 분석 구독 중
            {me.nextBillingDate ? ` · 다음 결제 ${fmtDate(me.nextBillingDate)}` : ""}
          </span>
        ) : null}
      </div>

      <div className={styles.pstats}>
        <div className={styles.pstat}>
          <b>{myWorks.length}</b>
          <span>작품</span>
        </div>
        <div className={styles.pstat}>
          <b>{receivedCount}</b>
          <span>받은 합평</span>
        </div>
        <div className={styles.pstat}>
          <b>{myReviews.length}</b>
          <span>남긴 합평</span>
        </div>
      </div>

      <ProfileTabs works={myWorks} reviews={myReviews} />
    </main>
  );
}
