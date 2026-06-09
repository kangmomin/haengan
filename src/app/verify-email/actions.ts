"use server";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";
import { sendEmailVerification } from "@/lib/verification";

export async function resendVerification() {
  const me = await getCurrentUser();
  if (!me) redirect("/login");
  if (me.emailVerified) redirect("/verify-email?status=success");

  await sendEmailVerification(me.email);
  redirect("/verify-email?status=sent");
}
