"use client";

import { useState } from "react";
import Link from "next/link";
import ComposeForm from "./ComposeForm";
import styles from "./ReviewTabs.module.css";

const MONO_BG = ["#2E5247", "#2B3A55", "#3C5C49"];
const MIN_ASPECT_REVIEWS = 10; // OQ-1a (lib/summary.ts와 일치)

const stars = (r: number) => "★".repeat(Math.max(0, Math.min(5, r))) + "☆".repeat(Math.max(0, 5 - r));

export type ReviewLite = { id: string; author: string; rating: number; body: string };
export type SummaryLite = {
  count: number;
  avg: number | null;
  axes: string[];
  aspectAverages: { label: string; value: number; pct: number }[] | null;
  aspectSampleCount: number;
  keywords: string[];
};

export default function ReviewTabs({
  reviews,
  summary,
  loggedIn,
  workId,
  allowReviews,
}: {
  reviews: ReviewLite[];
  summary: SummaryLite;
  loggedIn: boolean;
  workId: string;
  allowReviews: boolean;
}) {
  const [tab, setTab] = useState<"rev" | "sum">("rev");

  return (
    <>
      <div className={styles.secHead}>
        <div className={styles.tabs}>
          <button className={tab === "rev" ? styles.on : ""} onClick={() => setTab("rev")}>
            독자 합평
          </button>
          <span className={styles.dot}>·</span>
          <button className={tab === "sum" ? styles.on : ""} onClick={() => setTab("sum")}>
            종합
          </button>
        </div>
        <div className={styles.count}>
          {summary.count ? `합평 ${summary.count}편` : "아직 합평 없음"}
        </div>
      </div>

      {tab === "rev" ? (
        <div>
          {reviews.length === 0 ? (
            <div className={styles.empty}>아직 도착한 합평이 없습니다. 첫 합평을 남겨 보세요.</div>
          ) : (
            reviews.map((r, i) => (
              <div key={r.id} className={styles.review}>
                <div className={styles.mono} style={{ background: MONO_BG[i % 3] }}>
                  {r.author.charAt(0)}
                </div>
                <div className={styles.rbody}>
                  <div className={styles.rmeta}>
                    {r.author}
                    <span className={styles.star}>{stars(r.rating)}</span>
                  </div>
                  <div className={styles.rt}>{r.body}</div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div>
          {summary.count === 0 || summary.avg === null ? (
            <div className={styles.empty}>아직 합평이 없어 종합할 내용이 없습니다.</div>
          ) : (
            <>
              <div style={{ margin: "10px 0 36px" }}>
                <span className={styles.bigAvg}>
                  {summary.avg.toFixed(1)}
                  <small>/ 5 · 합평 {summary.count}편</small>
                </span>
              </div>
              {summary.aspectAverages ? (
                summary.aspectAverages.map((a) => (
                  <div key={a.label} className={styles.sumRow}>
                    <span className={styles.lbl}>{a.label}</span>
                    <span className={styles.barwrap}>
                      <i style={{ width: `${a.pct}%` }} />
                    </span>
                    <span className={styles.v}>{a.value.toFixed(1)}</span>
                  </div>
                ))
              ) : (
                <div className={styles.note}>
                  항목별 점수(심상·운율 등)는 4축 합평이 {MIN_ASPECT_REVIEWS}편 이상 모이면 표시됩니다.
                  현재 {summary.aspectSampleCount}편.
                </div>
              )}
              {summary.keywords.length > 0 ? (
                <div className={styles.words}>
                  자주 닿은 말
                  <br />
                  {summary.keywords.map((k) => (
                    <span key={k} className={styles.chip}>
                      {k}
                    </span>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </div>
      )}

      {!loggedIn ? (
        <div className={styles.compose}>
          <div className={styles.composeLabel}>여백에 합평을 적어 둡니다</div>
          <div className={styles.composeNote}>
            <Link href="/login" className={styles.loginLink}>
              로그인
            </Link>{" "}
            후 합평을 남길 수 있습니다.
          </div>
        </div>
      ) : !allowReviews ? (
        <div className={styles.compose}>
          <div className={styles.composeNote}>이 작품은 합평을 받지 않습니다.</div>
        </div>
      ) : (
        <ComposeForm workId={workId} axes={summary.axes} />
      )}
    </>
  );
}
