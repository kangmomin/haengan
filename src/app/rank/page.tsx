import PageHeader from "@/components/ui/PageHeader";
import ComingSoon from "@/components/ui/ComingSoon";

export default function RankPage() {
  return (
    <main className="wrap">
      <PageHeader
        eyebrow="랭킹"
        title="이달의 글, 이달의 작가"
        lede="독자 합평과 평점, 마음을 함께 헤아려 매긴 순위입니다."
      />
      <ComingSoon
        motif="seal"
        note="이달의 글과 작가를 가려 뽑는 랭킹을 준비하고 있어요. 조금만 기다려 주세요."
      />
    </main>
  );
}
