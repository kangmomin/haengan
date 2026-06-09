import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getCurrentUser } from "@/lib/currentUser";
import { resendVerification } from "./actions";
import styles from "@/components/auth/auth.module.css";

const NOTICES: Record<string, { title: string; lede: string }> = {
  required: {
    title: "이메일 인증이 필요해요",
    lede: "작품 게시·합평은 이메일 인증을 마친 뒤 이용할 수 있어요.",
  },
  sent: {
    title: "인증 메일을 보냈어요",
    lede: "받은 편지함에서 링크를 눌러 인증을 완료해 주세요.",
  },
  expired: {
    title: "링크가 만료되었어요",
    lede: "인증 링크는 24시간 동안만 유효해요. 아래에서 다시 받아 주세요.",
  },
  invalid: {
    title: "유효하지 않은 링크예요",
    lede: "링크가 잘못되었거나 이미 사용되었어요. 아래에서 다시 받아 주세요.",
  },
  error: {
    title: "메일 발송에 실패했어요",
    lede: "메일 서버에 연결하지 못했어요. 잠시 후 다시 시도하거나 관리자에게 문의해 주세요.",
  },
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const me = await getCurrentUser();

  // 이미 인증된 계정 — 성공 안내. (getCurrentUser는 DB를 직접 조회하므로 방금 인증한 값도 반영된다)
  if (me?.emailVerified) {
    return (
      <main className="wrap">
        <PageHeader
          eyebrow="이메일 인증"
          title="이메일 인증 완료"
          lede="이제 작품을 게시하고 합평을 남길 수 있어요."
        />
        <p className={styles.alt}>
          <Link href="/">홈으로 →</Link>
        </p>
      </main>
    );
  }

  const notice = NOTICES[status ?? ""] ?? NOTICES.required;

  // 비로그인 — 로그인 유도
  if (!me) {
    return (
      <main className="wrap">
        <PageHeader eyebrow="이메일 인증" title={notice.title} lede={notice.lede} />
        <p className={styles.alt}>
          로그인 후 인증 메일을 받을 수 있어요. <Link href="/login">로그인 →</Link>
        </p>
      </main>
    );
  }

  // 로그인했으나 미인증 — 재발송
  return (
    <main className="wrap">
      <PageHeader eyebrow="이메일 인증" title={notice.title} lede={notice.lede} />
      <form className={styles.form} action={resendVerification}>
        <p className={styles.alt} style={{ marginTop: 0 }}>
          <strong>{me.email}</strong> 으로 인증 메일을 보냅니다.
        </p>
        <button className={styles.submit} type="submit">
          인증 메일 다시 보내기
        </button>
      </form>
    </main>
  );
}
