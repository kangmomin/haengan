"use client";

import { useState } from "react";
import styles from "./StarRating.module.css";

type Props = {
  value: number;
  onChange: (v: number) => void;
  /** 지정 시 FormData 전달용 hidden input 생성 */
  name?: string;
};

/** 1~5 별점 입력 (목업 stars-pick 대응). 호버 미리보기 + 클릭 선택. */
export default function StarRating({ value, onChange, name }: Props) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <span className={styles.stars} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= shown ? styles.on : ""}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
          role="button"
          aria-label={`${n}점`}
        >
          ★
        </span>
      ))}
      {name ? <input type="hidden" name={name} value={value} /> : null}
    </span>
  );
}
