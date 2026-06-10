"use client";

import { useRef, useState } from "react";
import styles from "./ShareButton.module.css";

/**
 * 작품 공유 버튼.
 * - 모바일 등 Web Share API 지원 환경: OS 공유 시트를 띄운다.
 * - 미지원(주로 데스크톱): 현재 URL을 클립보드에 복사하고 "링크 복사됨"으로 잠시 피드백.
 * 공유 대상 URL은 지금 보고 있는 페이지 그대로이므로 window.location.href를 쓴다.
 */
export default function ShareButton({ title, author }: { title: string; author: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flashCopied = () => {
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const copyLink = async (url: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        flashCopied();
        return;
      }
    } catch {
      // 클립보드 접근 실패(비-secure context 등)는 아래 수동 복사 안내로 폴백한다.
    }
    window.prompt("아래 링크를 복사하세요", url);
  };

  const onShare = async () => {
    const url = window.location.href;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: author, url });
      } catch (e) {
        // 사용자가 공유 시트를 닫은 경우(AbortError)는 정상 흐름이므로 조용히 끝낸다.
        if ((e as Error)?.name !== "AbortError") await copyLink(url);
      }
      return;
    }
    await copyLink(url);
  };

  return (
    <button
      type="button"
      className={styles.share}
      onClick={onShare}
      aria-label={copied ? "링크가 복사되었습니다" : "이 작품 공유하기"}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="18" cy="5" r="2.4" />
        <circle cx="6" cy="12" r="2.4" />
        <circle cx="18" cy="19" r="2.4" />
        <line x1="8.1" y1="10.8" x2="15.9" y2="6.2" />
        <line x1="8.1" y1="13.2" x2="15.9" y2="17.8" />
      </svg>
      {copied ? "링크 복사됨" : "공유"}
    </button>
  );
}
