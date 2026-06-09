import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getCurrentUser } from "@/lib/currentUser";
import Ambient from "@/components/layout/Ambient";
import AppHeader from "@/components/layout/AppHeader";
import BottomNav from "@/components/layout/BottomNav";
import VerifyBanner from "@/components/auth/VerifyBanner";

export const metadata: Metadata = {
  title: "행간 · 합평",
  description: "시와 산문을 올리고 합평을 주고받는 문학 합평 플랫폼",
};

// 모바일 브라우저 UI(주소창 등)에 로고와 같은 짙은 녹색을 입힌다.
export const viewport: Viewport = {
  themeColor: "#243e30",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const me = await getCurrentUser();
  const user = me ? { name: me.nickname ?? me.name ?? "익명" } : null;
  const needsVerify = !!me && !me.emailVerified;
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@200;300;400;500;600;700&family=Nanum+Myeongjo:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Ambient />
        <AppHeader user={user} />
        {needsVerify ? <VerifyBanner /> : null}
        {children}
        <BottomNav loggedIn={!!user} />
      </body>
    </html>
  );
}
