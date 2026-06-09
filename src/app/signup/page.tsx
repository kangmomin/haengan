import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { signup } from "./actions";
import styles from "@/components/auth/auth.module.css";

const ERRORS: Record<string, string> = {
  exists: "이미 가입된 이메일입니다.",
  invalid: "이메일과 비밀번호(4자 이상)를 확인해 주세요.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="wrap">
      <PageHeader
        eyebrow="회원가입"
        title="행간에 자리를 두다"
        lede="이메일로 가입하고 첫 합평을 시작하세요."
      />
      <form className={styles.form} action={signup}>
        {error ? (
          <div className={styles.error}>{ERRORS[error] ?? "가입 중 문제가 발생했습니다."}</div>
        ) : null}
        <div className={styles.field}>
          <label className={styles.label} htmlFor="nickname">
            필명
          </label>
          <input className={styles.input} id="nickname" name="nickname" type="text" required />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            이메일
          </label>
          <input
            className={styles.input}
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="password">
            비밀번호
          </label>
          <input
            className={styles.input}
            id="password"
            name="password"
            type="password"
            required
            minLength={4}
            autoComplete="new-password"
          />
        </div>
        <button className={styles.submit} type="submit">
          가입하고 시작하기
        </button>
      </form>
      <p className={styles.alt}>
        이미 계정이 있으신가요? <Link href="/login">로그인 →</Link>
      </p>
    </main>
  );
}
