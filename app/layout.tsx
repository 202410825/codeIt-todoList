import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";

// 나눔스퀘어 폰트 (프로젝트 안의 파일에서 불러오기)
const nanumSquare = localFont({
  src: [
    { path: "./fonts/NanumSquareR.ttf", weight: "400" },
    { path: "./fonts/NanumSquareB.ttf", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: "do it ;",
  description: "할 일 목록을 관리하는 To Do 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={nanumSquare.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}