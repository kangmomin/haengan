"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItemsFor, isNavActive } from "@/lib/nav";
import styles from "./BottomNav.module.css";

/** 모바일(≤680px) 하단 탭바. 데스크톱에선 숨김. */
export default function BottomNav({ loggedIn }: { loggedIn: boolean }) {
  const pathname = usePathname();
  const items = navItemsFor(loggedIn);
  return (
    <nav className={styles.nav}>
      <div className={styles.bn}>
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className={`${styles.link} ${isNavActive(it.href, pathname) ? styles.active : ""}`.trim()}
          >
            {it.short ?? it.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
