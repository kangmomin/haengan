import type { Metadata, Viewport } from "next";
import "./globals.css";
import { auth } from "@/auth";
import Ambient from "@/components/layout/Ambient";
import AppHeader from "@/components/layout/AppHeader";
import BottomNav from "@/components/layout/BottomNav";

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
  const session = await auth();
  const user = session?.user ? { name: session.user.name ?? "익명" } : null;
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
        {children}
        <BottomNav loggedIn={!!user} />
      </body>
    </html>
  );
}
