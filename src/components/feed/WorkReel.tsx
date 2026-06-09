"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Cover from "@/components/ui/Cover";
import { formatCount } from "@/lib/format";
import styles from "./WorkReel.module.css";

export type FeedWork = {
  id: string;
  type: "POEM" | "PROSE";
  title: string;
  author: string;
  body: string;
  when: string;
  reviewCount: number;
  likeCount: number;
  coverSeed: string;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const isLong = (body: string) =>
  body.split("\n").length > 8 || body.replace(/\n/g, "").length > 240;

export default function WorkReel({ works }: { works: FeedWork[] }) {
  const router = useRouter();
  const [sort, setSort] = useState<"recent" | "random">("recent");
  // SSR은 서버 순서(recent)로 렌더하고, 무작위는 마운트 이후에만 적용해 하이드레이션 미스매치 방지
  const [order, setOrder] = useState<FeedWork[]>(works);
  const [idx, setIdx] = useState(0);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOrder(sort === "random" ? shuffle(works) : works);
  }, [sort, works]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.scrollTop = 0;
    setIdx(0);
    const reels = Array.from(stage.querySelectorAll<HTMLElement>("[data-idx]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.classList.add(styles.show);
            setIdx(Number(el.dataset.idx));
          } else {
            el.classList.remove(styles.show);
          }
        });
      },
      { root: stage, threshold: 0.5 },
    );
    reels.forEach((r) => io.observe(r));
    if (reels[0]) reels[0].classList.add(styles.show);
    return () => io.disconnect();
  }, [order]);

  const toggleLike = (id: string) =>
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const open = (id: string) => router.push(`/work/${id}`);

  return (
    <section>
      <div className={styles.bar}>
        <div className={styles.seg}>
          <button className={sort === "random" ? styles.on : ""} onClick={() => setSort("random")}>
            무작위로
          </button>
          <span className={styles.dot}>·</span>
          <button className={sort === "recent" ? styles.on : ""} onClick={() => setSort("recent")}>
            최신순
          </button>
        </div>
        <div className={styles.idx}>
          {String(idx + 1).padStart(2, "0")} / {String(order.length).padStart(2, "0")}
        </div>
      </div>

      <div className={styles.stage} ref={stageRef}>
        {order.map((w, i) => (
          <article key={w.id} className={styles.reel} data-idx={i}>
            <Cover seed={w.coverSeed} className={styles.art} />
            <div className={styles.inner}>
              <Cover seed={w.coverSeed} className={styles.motif} />
              <div className={styles.cat}>{w.type === "POEM" ? "시" : "산문"}</div>
              <h2 className="myeongjo" style={{ cursor: "pointer" }} onClick={() => open(w.id)}>
                {w.title}
              </h2>
              <div className={`${styles.body} ${isLong(w.body) ? styles.clamp : ""}`}>{w.body}</div>
              {isLong(w.body) ? (
                <button className={styles.more} onClick={() => open(w.id)}>
                  더보기
                </button>
              ) : null}
              <div className={styles.byline}>
                <span className={styles.nm}>{w.author}</span> · {w.when}
              </div>
              <div className={styles.acts}>
                <button className={styles.read} onClick={() => open(w.id)}>
                  합평 {w.reviewCount}
                </button>
                <span className={styles.mid}>·</span>
                <button
                  className={liked.has(w.id) ? styles.lkOn : ""}
                  onClick={() => toggleLike(w.id)}
                >
                  마음 {formatCount(w.likeCount + (liked.has(w.id) ? 1 : 0))}
                </button>
                <span className={styles.mid}>·</span>
                <button className={styles.read} onClick={() => open(w.id)}>
                  합평 읽기 →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
