export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* 로고 */}
        <a href="/" className="text-xl font-bold text-neutral-900 hover:text-blue-600 transition">
          뉴화림부동산
        </a>

        {/* 네비게이션 */}
        <nav className="space-x-6 text-sm sm:text-base">
          <a href="/complex/raemian" className="hover:text-blue-600 transition">
            래미안포레스티지
          </a>
          <a href="/complex/heritage" className="hover:text-blue-600 transition">
            더샵온천헤리티지
          </a>
          <a href="/complex/ray" className="hover:text-blue-600 transition">
            레이카운티
          </a>
          <a href="/contact" className="hover:text-blue-600 transition">
            문의하기
          </a>
        </nav>
      </div>
    </header>
  );
}
