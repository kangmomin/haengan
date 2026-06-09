"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { prisma } from "@/lib/db";
import { ASPECT_AXES } from "@/lib/summary";

export async function createReview(workId: string, formData: FormData) {
  const me = await getCurrentUser();
  if (!me) redirect("/login");
  if (!me.emailVerified) redirect("/verify-email?status=required");

  const work = await prisma.work.findUnique({ where: { id: workId } });
  if (!work || !work.allowReviews) redirect(`/work/${workId}`);

  const rating = Number(formData.get("rating") ?? 0);
  const body = String(formData.get("body") ?? "").trim();
  if (rating < 1 || rating > 5 || !body) redirect(`/work/${workId}?error=invalid`);

  // 형식별 4축 (선택 입력) — 1~5 범위만 채택
  const aspect: Record<string, number> = {};
  for (const ax of ASPECT_AXES[work.type]) {
    const v = Number(formData.get(`aspect_${ax}`) ?? 0);
    if (v >= 1 && v <= 5) aspect[ax] = v;
  }

  await prisma.review.create({
    data: {
      workId,
      authorId: me.id,
      rating,
      body,
      aspectScores: Object.keys(aspect).length ? aspect : undefined,
    },
  });

  revalidatePath(`/work/${workId}`);
  redirect(`/work/${workId}`);
}
