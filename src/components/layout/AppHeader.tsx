"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { NAV_ITEMS, isNavActive } from "@/lib/nav";
import Motif from "@/components/ui/Motif";
import styles from "./AppHeader.module.css";

// 프로필은 우측 사용자 영역으로 분리하므로 메인 nav에서 제외
const MAIN_ITEMS = NAV_ITEMS.filter((it) => it.href !== "/profile");

/** 데스크톱 상단 sticky 내비게이션. 로그인 시 우측에 사용자 영역(모노그램·이름·로그아웃). */
export default function AppHeader({ user }: { user: { name: string } | null }) {
  const pathname = usePathname();
  return (
    <header className={styles.app}>
      <div className={styles.bar}>
        <Link href="/" className={`${styles.logo} myeongjo`}>
          <Motif name="seal" className={styles.seal} />
          행간
          <span className={styles.han}>行間</span>
        </Link>
        <nav className={styles.nav}>
          {MAIN_ITEMS.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={`${styles.link} ${isNavActive(it.href, pathname) ? styles.active : ""}`.trim()}
            >
              {it.label}
            </Link>
          ))}
          {user ? (
            <div className={styles.user}>
              <Link href="/profile" className={styles.userLink}>
                <span className={styles.mono}>{(user.name || "?").charAt(0)}</span>
                <span className={styles.uname}>{user.name}</span>
              </Link>
              <button className={styles.logout} onClick={() => signOut({ callbackUrl: "/login" })}>
                나가기
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className={`${styles.link} ${isNavActive("/login", pathname) ? styles.active : ""}`.trim()}
            >
              로그인
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
