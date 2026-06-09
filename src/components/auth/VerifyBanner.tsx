import Link from "next/link";
import styles from "./VerifyBanner.module.css";

// 로그인했으나 이메일 미인증인 사용자에게 전역으로 노출되는 안내 배너.
export default function VerifyBanner() {
  return (
    <div className={styles.banner}>
      <span className={styles.text}>
        이메일 인증을 완료하면 작품 게시·합평을 시작할 수 있어요.
      </span>
      <Link href="/verify-email?status=required" className={styles.link}>
        인증하기 →
      </Link>
    </div>
  );
}
