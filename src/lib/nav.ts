// 최상위 내비게이션 항목 (상단 nav · 모바일 하단 탭 공용)
// 설정(settings)은 nav에 노출하지 않고 프로필 하위로 둔다.

export type NavItem = {
  href: string;
  label: string;
  /** 모바일 하단 탭에서 쓰는 짧은 라벨 (없으면 label 사용) */
  short?: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "둘러보기" },
  { href: "/write", label: "작품 쓰기", short: "쓰기" },
  { href: "/rank", label: "랭킹" },
  { href: "/ai", label: "AI 합평" },
  { href: "/profile", label: "프로필" },
];

/** 현재 경로가 해당 nav 항목에 속하는지 판단 (설정은 프로필로 귀속) */
export function isNavActive(itemHref: string, pathname: string): boolean {
  if (itemHref === "/") return pathname === "/";
  if (itemHref === "/profile") return pathname.startsWith("/profile");
  return pathname.startsWith(itemHref);
}

/** 로그인 상태에 따라 nav 구성: 비로그인 시 '프로필'을 '로그인'으로 치환 */
export function navItemsFor(loggedIn: boolean): NavItem[] {
  return NAV_ITEMS.map((it) =>
    it.href === "/profile" && !loggedIn
      ? { href: "/login", label: "로그인", short: "로그인" }
      : it,
  );
}
