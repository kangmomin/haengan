import { createHash, randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { sendVerificationEmail } from "@/lib/mailer";

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24시간

export type VerifyResult = "success" | "expired" | "invalid";

// 평문 토큰은 메일 링크로만 전달하고, DB에는 sha256 해시만 저장한다.
function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

// 메일 링크의 절대 베이스 URL. 사용자가 실제 접속한 호스트(프록시 헤더)를 우선해
// 로컬은 localhost, 배포는 배포 도메인이 자동으로 들어가게 한다.
// 요청 헤더가 없는 컨텍스트에서만 AUTH_URL로 폴백한다.
async function getBaseUrl() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (host) {
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const proto = h.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");
    return `${proto}://${host}`;
  }
  const fromEnv = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
  return (fromEnv ?? "http://localhost:3000").replace(/\/$/, "");
}

// 인증 토큰 발급 + 메일 발송. 같은 이메일의 기존 토큰은 정리한다(재발송 시 직전 링크 무효화).
export async function sendEmailVerification(email: string) {
  const raw = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + TOKEN_TTL_MS);

  await prisma.verificationToken.deleteMany({ where: { identifier: email } });
  await prisma.verificationToken.create({
    data: { identifier: email, token: hashToken(raw), expires },
  });

  const url = `${await getBaseUrl()}/api/verify-email?token=${raw}`;
  await sendVerificationEmail(email, url);
}

// 인증 링크 검증. 토큰은 일회용이므로 결과와 무관하게 소비한다.
export async function consumeEmailVerification(raw: string): Promise<VerifyResult> {
  const record = await prisma.verificationToken.findFirst({
    where: { token: hashToken(raw) },
  });
  if (!record) return "invalid";

  await prisma.verificationToken.deleteMany({
    where: { identifier: record.identifier, token: record.token },
  });

  if (record.expires < new Date()) return "expired";

  await prisma.user.update({
    where: { email: record.identifier },
    data: { emailVerified: new Date() },
  });
  return "success";
}
