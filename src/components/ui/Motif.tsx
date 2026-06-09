import type { CSSProperties } from "react";
import { MOTIF, type MotifName } from "@/lib/motifs";
import styles from "./Motif.module.css";

type Props = {
  name: MotifName;
  className?: string;
  style?: CSSProperties;
};

/** 고정 UI 모티프 아이콘. 크기는 className/style로 지정한다. */
export default function Motif({ name, className, style }: Props) {
  return (
    <span
      className={`${styles.motif} ${className ?? ""}`.trim()}
      style={style}
      dangerouslySetInnerHTML={{ __html: MOTIF[name] }}
    />
  );
}
