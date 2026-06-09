import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/currentUser";
import PageHeader from "@/components/ui/PageHeader";
import WriteForm from "@/components/write/WriteForm";

export default async function WritePage() {
  const me = await getCurrentUser();
  if (!me) {
    redirect("/login");
  }
  return (
    <main className="wrap">
      <PageHeader
        eyebrow="작품 쓰기"
        title="한 편을 적습니다"
        lede="원고를 옮겨 적고, 독자에게 어떤 합평을 받고 싶은지 함께 남겨 두세요."
      />
      <WriteForm />
    </main>
  );
}
