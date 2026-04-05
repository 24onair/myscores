import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyScores",
  description: "장소 평가로 시작하는 범용 점수 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
