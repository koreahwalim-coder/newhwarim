import "./globals.css";
import Navbar from "./Navbar";
import Footer from "../components/Footer";
import { ReactNode } from "react";

export const metadata = {
  title: "뉴화림부동산",
  description:
    "부산 대표 프리미엄 단지 전문 중개 | 래미안포레스티지 · 더샵온천헤리티지 · 레이카운티",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased bg-white text-neutral-800">
        <Navbar />
        <div className="pt-[64px] sm:pt-[72px]">{children}</div>
        {/* ✅ 하단 푸터 */}
        <Footer />
      </body>
    </html>
  );
}

