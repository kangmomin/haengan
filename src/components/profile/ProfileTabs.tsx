"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cover from "@/components/ui/Cover";
import styles from "./ProfileTabs.module.css";

const stars = (r: number) => "★".repeat(Math.max(0, Math.min(5, r))) + "☆".repeat(Math.max(0, 5 - r));
const catOf = (t: "POEM" | "PROSE") => (t === "POEM" ? "시" : "산문");

export type MyWork = {
  id: string;
  title: string;
  type: "POEM" | "PROSE";
  coverSeed: string;
  when: string;
  reviewCount: number;
  likeCount: number;
};

export type MyReview = {
  id: string;
  workId: string;
  workTitle: string;
  workType: "POEM" | "PROSE";
  workAuthor: string;
  coverSeed: string;
  when: string;
  rating: number;
  body: string;
};

export default function ProfileTabs({
  works,
  reviews,
}: {
  works: MyWork[];
  reviews: MyReview[];
}) {
  const [tab, setTab] = useState<"works" | "revs">("works");
  const router = useRouter();

  return (
    <>
      <div className={styles.secHead}>
        <div className={styles.tabs}>
          <button className={tab === "works" ? styles.on : ""} onClick={() => setTab("works")}>
            내 작품
          </button>
          <span className={styles.dot}>·</span>
          <button className={tab === "revs" ? styles.on : ""} onClick={() => setTab("revs")}>
            내 합평
          </button>
        </div>
      </div>

      {tab === "works" ? (
        works.length === 0 ? (
          <div className={styles.empty}>아직 올린 작품이 없습니다.</div>
        ) : (
          works.map((w) => (
            <div key={w.id} className={styles.pitem} onClick={() => router.push(`/work/${w.id}`)}>
              <Cover seed={w.coverSeed} className={styles.pthumb} />
              <div className={styles.pi}>
                <div className={styles.pt2}>
                  {w.title}
                  <span className={styles.ty}>{catOf(w.type)}</span>
                </div>
                <div className={styles.pd2}>
                  {w.when} · 합평 {w.reviewCount} · 마음 {w.likeCount}
                </div>
              </div>
            </div>
          ))
        )
      ) : reviews.length === 0 ? (
        <div className={styles.empty}>아직 남긴 합평이 없습니다.</div>
      ) : (
        reviews.map((r) => (
          <div key={r.id} className={styles.pitem} onClick={() => router.push(`/work/${r.workId}`)}>
            <Cover seed={r.coverSeed} className={styles.pthumb} />
            <div className={styles.pi}>
              <div className={styles.pt2}>
                {r.workTitle}
                <span className={styles.ty}>{catOf(r.workType)}</span>
              </div>
              <div className={styles.pd2}>
                {r.workAuthor}의 글에 남김 · {r.when}
                <span className={styles.star}>{stars(r.rating)}</span>
              </div>
              <div className={styles.quote}>“{r.body.replace(/^[“”]|[“”]$/g, "")}”</div>
            </div>
          </div>
        ))
      )}
    </>
  );
}
