"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { sendEmailVerification } from "@/lib/verification";
import { signIn } from "@/auth";

export async function signup(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const nickname = String(formData.get("nickname") ?? "").trim();

  // 검증 실패·중복은 redirect로 안내 (redirect는 NEXT_REDIRECT를 throw하므로 try/catch로 감싸지 않는다)
  if (!email || password.length < 4) {
    redirect("/signup?error=invalid");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    redirect("/signup?error=exists");
  }

  const passwordHash = await hashPassword(password);
  await prisma.user.create({
    data: {
      email,
      nickname: nickname || null,
      name: nickname || null,
      passwordHash,
    },
  });

  // 인증 메일 발송. 실패해도 가입은 유지하고(언제든 재발송 가능) 흐름을 막지 않는다.
  try {
    await sendEmailVerification(email);
  } catch (e) {
    console.error("[signup] 인증 메일 발송 실패", e);
  }

  // 가입 직후 자동 로그인 → 홈(미인증 배너 노출). signIn(redirectTo)도 NEXT_REDIRECT를 throw하므로 그대로 전파시킨다.
  await signIn("credentials", { email, password, redirectTo: "/" });
}
