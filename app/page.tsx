"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[520px] sm:h-[600px] flex items-center justify-center overflow-hidden">
      {/* 배경 이미지 */}
      <Image
        src="/images/raemian-hero.jpg"
        alt="래미안포레스티지 메인 배경"
        fill
        priority
        className="object-cover object-center brightness-[0.45] scale-105"
      />

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent" />

      {/* 중앙 텍스트 */}
      <div className="relative z-10 text-center text-white px-6">
        {/* 타이틀 */}
        <motion.h1
          className="text-4xl sm:text-6xl font-extrabold mb-4 drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
            뉴화림부동산
          </span>
        </motion.h1>

        {/* 부제 */}
        <motion.p
          className="text-lg sm:text-2xl text-gray-100 mb-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          부산 대표 프리미엄 단지 전문 중개
        </motion.p>

        {/* 버튼 3개 영역 */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {/* 래미안 매물 보기 */}
          <Link
            href="/complex/raemian"
            className="px-8 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-full shadow-lg hover:scale-105 transition-transform"
          >
            래미안 매물 보기
          </Link>

          {/* 문의하기 */}
          <Link
            href="/contact"
            className="px-8 py-3 bg-white text-gray-900 font-bold rounded-full shadow-md hover:bg-yellow-200 hover:text-black transition-transform hover:scale-105"
          >
            문의하기
          </Link>

          {/* 카카오톡 상담 (외부 링크 → a 태그로 수정) */}
          <a
            href="https://pf.kakao.com/_xnxhxld"  // ✅ 실제 카카오 채널 주소로 변경
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-[#FEE500] text-black font-bold rounded-full shadow-md hover:bg-yellow-400 hover:scale-105 transition-transform"
          >
            💬 카카오톡 상담
          </a>
        </motion.div>
      </div>
    </section>
  );
}
