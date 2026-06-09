import { auth } from "@/auth";
import { prisma } from "./db";

// 세션(Auth.js) 기반 현재 사용자. 비로그인 시 null.
export async function getCurrentUser() {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;
  return prisma.user.findUnique({ where: { id } });
}
