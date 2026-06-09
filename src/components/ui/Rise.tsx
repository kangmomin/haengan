"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** 등장 지연(ms). 같은 영역에서 stagger를 줄 때 사용. */
  delay?: number;
  className?: string;
};

/** 뷰포트 진입 시 data-rise → inview 로 부드럽게 등장시킨다. (목업 animateEls 대응) */
export default function Rise({ children, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [inview, setInview] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInview(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-rise
      className={`${inview ? "inview" : ""} ${className ?? ""}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
