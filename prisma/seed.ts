// 행간 시드 — 목업(reference/hapyeong_mockup.html)의 작품·합평 데이터 이식.
// 멱등성: 매 실행마다 자식→부모 FK 순서로 정리 후 재삽입.

import { PrismaClient, WorkType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// 데모 계정 비밀번호 (모든 시드 사용자 공통). 실서비스 계정은 회원가입으로 각자 설정. [Assumption]
const DEMO_PASSWORD = process.env.SEED_PASSWORD ?? "haengan-demo";

// 사용자: 작가 + 본인(강모민) + 합평자. 이메일은 합성([Assumption]), 강모민만 목업 프로필 이메일.
const USERS: { name: string; email: string }[] = [
  { name: "강모민", email: "momin108902@gmail.com" },
  { name: "윤지호", email: "yunjiho@haengan.local" },
  { name: "정세라", email: "jeongsera@haengan.local" },
  { name: "김도경", email: "kimdokyung@haengan.local" },
  { name: "한여울", email: "hanyeoul@haengan.local" },
  { name: "오민", email: "omin@haengan.local" },
  { name: "배수안", email: "baesuan@haengan.local" },
  { name: "서지우", email: "seojiwoo@haengan.local" },
  { name: "문하린", email: "munharin@haengan.local" },
  { name: "서이안", email: "seoian@haengan.local" },
  { name: "한도윤", email: "handoyun@haengan.local" },
  { name: "정민주", email: "jeongminju@haengan.local" },
  { name: "이수경", email: "leesukyung@haengan.local" },
  { name: "박건우", email: "parkgeonwoo@haengan.local" },
];

// 작품 11편 (목업 works[] 그대로). likeCount는 목업 '1.2천' 표기를 정수로 환산. tags는 목업 데이터에 없어 빈 배열.
const WORKS: {
  type: WorkType;
  title: string;
  authorName: string;
  likeCount: number;
  body: string;
}[] = [
  {
    type: WorkType.POEM,
    title: "늦은 정거장",
    authorName: "윤지호",
    likeCount: 1200,
    body: "막차가 떠난 자리에\n가로등만 키를 낮춘다.\n\n나는 아직 부치지 못한 말을\n주머니 속에서 자꾸 만지작거리고,\n\n너는 이미\n다음 계절의 플랫폼에 서 있겠지.\n\n오지 않을 버스를 기다리는 일은\n어쩌면 가장 오래 너를 배웅하는 방법.",
  },
  {
    type: WorkType.PROSE,
    title: "할머니의 부엌",
    authorName: "정세라",
    likeCount: 843,
    body: "그 부엌에서는 늘 무언가 끓고 있었다. 된장이거나, 시간이거나, 우리가 모르는 어떤 기다림이거나.\n\n나는 식탁 모서리에 앉아 그 김을 바라보는 것을 좋아했다. 김은 천천히 천장으로 올라가 사라졌고, 할머니는 그것을 한 번도 아깝다고 하지 않았다.\n\n사라지는 것들에게도 제 몫의 온기가 있다는 것을, 나는 그 부엌에서 배웠다.",
  },
  {
    type: WorkType.POEM,
    title: "유리창 안쪽",
    authorName: "김도경",
    likeCount: 2100,
    body: "비가 오면\n바깥이 더 선명해진다\n\n젖지 않는 것들의\n슬픔에 대하여\n\n나는 오래\n생각하는 사람이 된다",
  },
  {
    type: WorkType.PROSE,
    title: "7번 출구",
    authorName: "한여울",
    likeCount: 512,
    body: "우리는 늘 같은 출구에서 헤어졌다. 지하의 어둠을 함께 빠져나와, 각자의 빛으로 흩어지는 일.\n\n7번 출구. 그 숫자는 이제 내게 하나의 계절이 되었다.",
  },
  {
    type: WorkType.POEM,
    title: "겨울 편지",
    authorName: "오민",
    likeCount: 1500,
    body: "손끝이 시린 건\n네 이름을 너무 오래\n적었기 때문이라고\n\n그렇게 적어 두고\n나는 또 한 계절을 난다",
  },
  {
    type: WorkType.PROSE,
    title: "고양이가 사는 골목",
    authorName: "배수안",
    likeCount: 967,
    body: "골목은 고양이의 것이었다. 우리는 잠시 빌려 지나가는 사람일 뿐.\n\n그 사실을 인정하고 나서야, 나는 비로소 골목을 사랑하게 되었다.",
  },
  {
    type: WorkType.POEM,
    title: "정오의 그늘",
    authorName: "서지우",
    likeCount: 1800,
    body: "가장 밝을 때\n가장 짙은 그늘을 가진다는 것\n\n나무는\n알고 있었다",
  },
  {
    type: WorkType.PROSE,
    title: "이사",
    authorName: "문하린",
    likeCount: 621,
    body: "박스를 다 풀고 나서야 알았다. 정작 가져오지 못한 것은 짐이 아니었다는 걸.\n\n새 집의 빈 벽을 바라보며, 나는 두고 온 것들의 목록을 천천히 헤아렸다.",
  },
  {
    type: WorkType.POEM,
    title: "창문 너머",
    authorName: "강모민",
    likeCount: 430,
    body: "창문 너머\n계절이 바뀌는 걸\n나는 늘 늦게 안다\n\n네가 떠난 자리에도\n꽃은 피었다고\n누군가 적어 두었다",
  },
  {
    type: WorkType.PROSE,
    title: "오후 네 시의 빛",
    authorName: "강모민",
    likeCount: 260,
    body: "오후 네 시가 되면 거실 바닥에 긴 빛이 들었다. 나는 그 빛을 밟지 않으려 애쓰며 걸었다.\n\n사라질 것을 아끼는 마음은, 어쩌면 그런 작은 조심에서 시작되는지도 모른다.",
  },
  {
    type: WorkType.POEM,
    title: "밤의 목록",
    authorName: "강모민",
    likeCount: 700,
    body: "잠들기 전 나는\n오늘 잃어버린 것들을 센다\n\n작은 말 하나\n건네지 못한 안부\n그리고 너의 이름\n\n목록은 늘\n나보다 먼저 잠든다",
  },
];

// 합평: '늦은 정거장' 독자 합평 5건(시 4축 점수 샘플 포함) + 강모민이 남긴 합평 3건.
type SeedReview = {
  workTitle: string;
  authorName: string;
  rating: number;
  body: string;
  aspect?: Record<string, number>; // 시 4축: 심상·운율·구조·정서
};

const REVIEWS: SeedReview[] = [
  {
    workTitle: "늦은 정거장",
    authorName: "서이안",
    rating: 4,
    aspect: { 심상: 5, 운율: 4, 구조: 4, 정서: 5 },
    body: "“막차가 떠난 자리”로 시작하는 장면이 좋아요. 다만 3연의 ‘다음 계절’은 앞의 정거장 이미지와 살짝 충돌하는 느낌이라, 한 번 더 다듬으면 여운이 깊어질 듯합니다.",
  },
  {
    workTitle: "늦은 정거장",
    authorName: "한도윤",
    rating: 5,
    aspect: { 심상: 5, 운율: 4, 구조: 5, 정서: 5 },
    body: "마지막 두 행이 이 시를 살립니다. ‘배웅하는 방법’이라는 마무리가 정말 좋아요. 저라면 2연을 조금 줄여 마지막에 무게를 더 싣겠습니다.",
  },
  {
    workTitle: "늦은 정거장",
    authorName: "정민주",
    rating: 4,
    aspect: { 심상: 5, 운율: 4, 구조: 4, 정서: 4 },
    body: "‘주머니 속에서 만지작거리고’의 촉각적 묘사가 인상적이에요. 부치지 못한 ‘말’을 좀 더 구체적인 사물로 치환해도 좋을 것 같습니다.",
  },
  {
    workTitle: "늦은 정거장",
    authorName: "이수경",
    rating: 4,
    aspect: { 심상: 4, 운율: 3, 구조: 4, 정서: 4 },
    body: "정거장을 ‘이별의 지속’으로 치환한 구조가 안정적입니다. 2연의 행갈이가 호흡을 끊으니 한 행으로 붙이는 것도 좋을 듯해요.",
  },
  {
    workTitle: "늦은 정거장",
    authorName: "박건우",
    rating: 5,
    aspect: { 심상: 5, 운율: 4, 구조: 5, 정서: 5 },
    body: "완성도 높은 단시예요. ‘키를 낮춘다’는 가로등 의인화가 화자의 정서와 잘 포개집니다. 그대로 두고 싶은 작품.",
  },
  {
    workTitle: "유리창 안쪽",
    authorName: "강모민",
    rating: 5,
    body: "“비가 오면 바깥이 더 선명해진다”는 첫 두 행이 시 전체를 끌고 갑니다. 젖지 않는 것들의 슬픔이라는 표현이 오래 남았어요.",
  },
  {
    workTitle: "할머니의 부엌",
    authorName: "강모민",
    rating: 4,
    body: "사라지는 것들에게도 온기가 있다는 마지막 문장이 좋았어요. 다만 가운데 단락을 조금 줄이면 여운이 더 깊겠습니다.",
  },
  {
    workTitle: "정오의 그늘",
    authorName: "강모민",
    rating: 4,
    body: "가장 밝을 때 가장 짙은 그늘을 가진다는 압축이 인상적입니다. 마지막 행의 여백도 좋았어요.",
  },
];

async function main() {
  // 자식 → 부모 순으로 정리 (FK 위반 방지)
  await prisma.review.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.work.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const userByName = new Map<string, string>();
  for (const u of USERS) {
    const created = await prisma.user.create({
      data: { name: u.name, nickname: u.name, email: u.email, passwordHash },
    });
    userByName.set(u.name, created.id);
  }

  const workByTitle = new Map<string, string>();
  for (const w of WORKS) {
    const authorId = userByName.get(w.authorName)!;
    const created = await prisma.work.create({
      data: {
        type: w.type,
        title: w.title,
        body: w.body,
        tags: [],
        coverSeed: `${w.title}|${w.authorName}`,
        likeCount: w.likeCount,
        authorId,
      },
    });
    workByTitle.set(w.title, created.id);
  }

  for (const r of REVIEWS) {
    const workId = workByTitle.get(r.workTitle)!;
    const authorId = userByName.get(r.authorName)!;
    await prisma.review.create({
      data: {
        workId,
        authorId,
        rating: r.rating,
        body: r.body,
        aspectScores: r.aspect ?? undefined,
      },
    });
  }

  console.log(
    `seeded: users=${USERS.length}, works=${WORKS.length}, reviews=${REVIEWS.length}`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
