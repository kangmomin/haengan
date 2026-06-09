import { NextRequest, NextResponse } from "next/server";
import { consumeEmailVerification } from "@/lib/verification";

// 메일 링크 클릭 진입점. 토큰을 소비하고 결과 화면으로 리다이렉트한다.
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const status = token ? await consumeEmailVerification(token) : "invalid";
  return NextResponse.redirect(new URL(`/verify-email?status=${status}`, req.nextUrl.origin));
}
