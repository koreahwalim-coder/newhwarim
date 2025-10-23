export default function Footer() {
  return (
    <footer className="bg-[#0b0b0b] text-gray-300 py-12 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center">
        {/* 상호 + 연락처 */}
        <h3 className="text-white text-lg sm:text-xl font-semibold mb-2">
          뉴화림부동산 | 051-555-9982 | 부산광역시 동래구 온천동
        </h3>

        {/* 설명 */}
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
          부산 대표 프리미엄 단지 전문 중개  
          <br className="hidden sm:block" />
          래미안포레스티지 · 더샵온천헤리티지 · 레이카운티
        </p>

        {/* 카카오톡 상담 버튼 */}
        <a
          href="https://pf.kakao.com/_your_link"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FEE500] text-black font-semibold px-6 py-2 rounded-full shadow hover:bg-[#ffde00] transition duration-300"
        >
          💬 카카오톡 상담
        </a>

        {/* 하단 구분선 및 저작권 */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} 뉴화림부동산. All rights reserved.</p>
          <p className="text-gray-600 mt-1">
            대표 공인중개사 <span className="text-gray-400 font-medium">이창주</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
