import PageHeader from "@/components/ui/PageHeader";
import BackLink from "@/components/ui/BackLink";

export default function SettingsPage() {
  return (
    <main className="wrap">
      <BackLink href="/profile">← 프로필</BackLink>
      <PageHeader
        eyebrow="설정"
        title="환경 설정"
        lede="읽기·합평·멤버십·알림을 한 자리에서 관리합니다."
      />
    </main>
  );
}
