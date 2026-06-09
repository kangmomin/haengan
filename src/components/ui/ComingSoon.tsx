import Rise from "./Rise";
import Motif from "./Motif";
import type { MotifName } from "@/lib/motifs";
import styles from "./ComingSoon.module.css";

type Props = {
  motif: MotifName;
  note: string;
};

/** 아직 열리지 않은 화면에 띄우는 '준비중' 안내 블록. PageHeader 아래에 둔다. */
export default function ComingSoon({ motif, note }: Props) {
  return (
    <Rise delay={200} className={styles.box}>
      <Motif name={motif} className={styles.motif} />
      <span className={styles.badge}>준비중</span>
      <p className={styles.note}>{note}</p>
    </Rise>
  );
}
