import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import LoginForm from "@/components/auth/LoginForm";
import styles from "@/components/auth/auth.module.css";

export default function LoginPage() {
  return (
    <main className="wrap">
      <PageHeader eyebrow="로그인" title="다시 행간으로" lede="이메일과 비밀번호로 들어오세요." />
      <LoginForm />
      <p className={styles.alt}>
        아직 계정이 없으신가요? <Link href="/signup">가입하기 →</Link>
      </p>
    </main>
  );
}
