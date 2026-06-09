import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./BackLink.module.css";

/** 상세·하위 화면 상단의 뒤로가기 텍스트 링크. */
export default function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={styles.back}>
      {children}
    </Link>
  );
}
