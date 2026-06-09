import PageHeader from "@/components/ui/PageHeader";
import ComingSoon from "@/components/ui/ComingSoon";

export default function AiPage() {
  return (
    <main className="wrap">
      <PageHeader
        eyebrow="AI 합평"
        title="합평을 읽어 드립니다"
        lede="내 글이 받은 합평, 또는 내가 남긴 합평을 기간·작품별로 모아 한 편의 분석으로 정리합니다."
      />
      <ComingSoon
        motif="spark"
        note="합평을 모아 한 편의 분석으로 엮는 기능을 다듬고 있어요. 머지않아 이곳에서 만나보실 수 있습니다."
      />
    </main>
  );
}
