import { NextRequest, NextResponse } from "next/server";
import { consumeEmailVerification } from "@/lib/verification";

// 메일 링크 클릭 진입점. 토큰을 소비하고 결과 화면으로 리다이렉트한다.
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const status = token ? await consumeEmailVerification(token) : "invalid";

  // 프록시 뒤(Railway 등)에서는 req.nextUrl.origin이 내부 주소(localhost:PORT)라
  // 외부 호스트 헤더로 리다이렉트 베이스를 구성한다.
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "");
  const base = host ? `${proto}://${host}` : req.nextUrl.origin;

  return NextResponse.redirect(new URL(`/verify-email?status=${status}`, base));
}
