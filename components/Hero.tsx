"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
      {/* 배경 이미지 */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/images/hero-raemian.jpg')", // 📌 배경 이미지 경로 수정 가능
        }}
      ></div>

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

      {/* 콘텐츠 영역 */}
      <div className="relative z-10 text-center text-white px-6">
        {/* 상단 제목 */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-5 bg-gradient-to-r from-[#f9d423] via-[#ff4e50] to-[#f9d423] bg-clip-text text-transparent drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]"
        >
          뉴화림부동산
        </motion.h1>

        {/* 부제목 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-lg sm:text-2xl font-medium text-gray-100 drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)] mb-10"
        >
          부산 대표 프리미엄 단지 전문 중개
        </motion.p>

        {/* 버튼 그룹 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          <Link
            href="/complex/raemian"
            className="px-7 py-3 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-[#ff512f] to-[#f09819] shadow-lg hover:opacity-90 transition duration-300"
          >
            래미안 매물 보기
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3 rounded-full text-lg font-semibold bg-white text-gray-900 hover:bg-gray-200 shadow-md transition duration-300"
          >
            문의하기
          </Link>
        </motion.div>
      </div>

      {/* 배경 흐림 효과용 반투명 레이어 */}
      <div className="absolute inset-0 backdrop-blur-[2px]"></div>

      {/* 천천히 확대되는 애니메이션 (배경 줌 효과) */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      ></motion.div>
    </section>
  );
}
