import Rise from "./Rise";
import styles from "./PageHeader.module.css";

type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
};

/** 화면 상단 공통 헤더 (eyebrow + 제목 + 리드 문단), 순차 등장. */
export default function PageHeader({ eyebrow, title, lede }: Props) {
  return (
    <header>
      <Rise className={styles.eyebrow}>{eyebrow}</Rise>
      <Rise delay={60}>
        <h1 className={styles.title}>{title}</h1>
      </Rise>
      {lede ? (
        <Rise delay={120}>
          <p className={styles.lede}>{lede}</p>
        </Rise>
      ) : null}
    </header>
  );
}
