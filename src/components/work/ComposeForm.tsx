"use client";

import { useState } from "react";
import StarRating from "@/components/ui/StarRating";
import { createReview } from "@/app/work/[id]/actions";
import styles from "./ReviewTabs.module.css";

export default function ComposeForm({ workId, axes }: { workId: string; axes: string[] }) {
  const [rating, setRating] = useState(0);
  const [aspect, setAspect] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const action = createReview.bind(null, workId);

  return (
    <form action={action} className={styles.compose}>
      <div className={styles.composeLabel}>여백에 합평을 적어 둡니다</div>
      <textarea
        className={styles.composeInput}
        name="body"
        placeholder="이 글을 읽고 떠오른 생각을 천천히 적어 보세요."
        required
      />
      <div className={styles.composeMeta}>
        <div className={styles.starWrap}>
          <span className={styles.starLabel}>전체</span>
          <StarRating value={rating} onChange={setRating} name="rating" />
        </div>
        <button type="button" className={styles.aspectToggle} onClick={() => setOpen((o) => !o)}>
          {open ? "항목 접기" : "항목별 평가"}
        </button>
      </div>
      {open ? (
        <div className={styles.aspectGrid}>
          {axes.map((ax) => (
            <div key={ax} className={styles.aspectItem}>
              <span className={styles.aspectName}>{ax}</span>
              <StarRating
                value={aspect[ax] ?? 0}
                onChange={(v) => setAspect((p) => ({ ...p, [ax]: v }))}
                name={`aspect_${ax}`}
              />
            </div>
          ))}
        </div>
      ) : null}
      <div className={styles.composeActions}>
        <button className={styles.submit} type="submit" disabled={rating < 1}>
          합평 남기기 →
        </button>
      </div>
    </form>
  );
}
