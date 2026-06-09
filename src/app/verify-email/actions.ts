"use server";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";
import { sendEmailVerification } from "@/lib/verification";

export async function resendVerification() {
  const me = await getCurrentUser();
  if (!me) redirect("/login");
  if (me.emailVerified) redirect("/verify-email?status=success");

  // 발송 실패(SMTP 연결 불가 등)는 에러를 노출하지 않고 안내 상태로 돌려준다.
  try {
    await sendEmailVerification(me.email);
  } catch (e) {
    console.error("[resend] 인증 메일 발송 실패", e);
    redirect("/verify-email?status=error");
  }
  redirect("/verify-email?status=sent");
}
