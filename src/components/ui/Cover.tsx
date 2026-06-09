import type { CSSProperties } from "react";
import { cover } from "@/lib/cover";
import styles from "./Cover.module.css";

type Props = {
  /** 표지 시드. 보통 `제목|작가`. */
  seed: string;
  className?: string;
  style?: CSSProperties;
};

/** 시드 기반 절차적 표지. 크기는 className/style로 지정한다. */
export default function Cover({ seed, className, style }: Props) {
  return (
    <span
      className={`${styles.cover} ${className ?? ""}`.trim()}
      style={style}
      dangerouslySetInnerHTML={{ __html: cover(seed) }}
    />
  );
}
