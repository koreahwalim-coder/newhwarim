"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) setScrolled(true);
      else setScrolled(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* 상단 네비게이션 */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 shadow-md backdrop-blur-sm"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 sm:px-10 py-3 sm:py-4">
          {/* 로고 */}
          <Link
            href="/"
            className={`text-lg sm:text-xl font-bold tracking-tight ${
              scrolled
                ? "text-brand-blue"
                : "text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)]"
            }`}
          >
            뉴화림부동산
          </Link>

          {/* PC 메뉴 */}
          <div className="hidden sm:flex gap-10">
            {[
              { name: "래미안포레스티지", link: "/complex/raemian" },
              { name: "더샵온천헤리티지", link: "/complex/heritage" },
              { name: "레이카운티", link: "/complex/ray" },
              { name: "문의하기", link: "/contact" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.link}
                className={`text-[15px] font-semibold tracking-tight transition-all duration-200 ${
                  scrolled
                    ? "text-brand-blue hover:text-brand-gold"
                    : "text-white hover:text-brand-gold drop-shadow-[0_2px_2px_rgba(0,0,0,0.7)]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            onClick={toggleMenu}
            className="sm:hidden focus:outline-none"
            aria-label="메뉴 열기"
          >
            {menuOpen ? (
              <X
                size={26}
                className={`transition ${
                  scrolled ? "text-brand-blue" : "text-white"
                }`}
              />
            ) : (
              <Menu
                size={26}
                className={`transition ${
                  scrolled ? "text-brand-blue" : "text-white"
                }`}
              />
            )}
          </button>
        </div>
      </nav>

      {/* 모바일 메뉴 (슬라이드) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-40 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 space-y-6">
          <button
            onClick={toggleMenu}
            className="self-end text-gray-700 hover:text-brand-blue transition"
          >
            <X size={24} />
          </button>

          {[
            { name: "🏠 메인", link: "/" },
            { name: "래미안포레스티지", link: "/complex/raemian" },
            { name: "더샵온천헤리티지", link: "/complex/heritage" },
            { name: "레이카운티", link: "/complex/ray" },
            { name: "📞 문의하기", link: "/contact" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.link}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-gray-800 hover:text-brand-blue border-b border-gray-100 pb-2"
            >
              {item.name}
            </Link>
          ))}

          <div className="mt-6 border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-500">
              상담문의 <br />
              <span className="font-semibold text-brand-blue">
                051-555-9982
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* 배경 어둡게 (모바일 메뉴 오픈 시) */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30"
          onClick={toggleMenu}
        ></div>
      )}
    </>
  );
}
