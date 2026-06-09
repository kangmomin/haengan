"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/currentUser";
import { prisma } from "@/lib/db";

export async function createWork(formData: FormData) {
  const me = await getCurrentUser();
  if (!me) redirect("/login");
  if (!me.emailVerified) redirect("/verify-email?status=required");

  const type = formData.get("type") === "PROSE" ? "PROSE" : "POEM";
  const title = String(formData.get("title") ?? "").trim() || "제목 없는 글";
  const body = String(formData.get("body") ?? "").trim();
  const tags = String(formData.get("tags") ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const critiqueRequest = String(formData.get("critiqueRequest") ?? "").trim() || null;
  const allowReviews = formData.get("allowReviews") === "true";

  if (!body) redirect("/write?error=empty");

  const author = me.nickname ?? me.name ?? "익명";
  const work = await prisma.work.create({
    data: {
      type,
      title,
      body,
      tags,
      critiqueRequest,
      coverSeed: `${title}|${author}`,
      allowReviews,
      authorId: me.id,
    },
  });

  revalidatePath("/");
  redirect(`/work/${work.id}`);
}
