export default function RayPage() {
  return (
    <section className="max-w-6xl mx-auto p-8">
      {/* 제목 */}
      <h1 className="text-3xl font-bold mb-4">레이카운티</h1>

      {/* 소개문 */}
      <p className="text-neutral-700 leading-relaxed mb-6">
        부산 동래구 명장동에 위치한 4,043세대 대단지 아파트로, 
        GS건설 · 삼성물산 · 현대건설이 공동 시공한 프리미엄 브랜드 복합단지입니다.  
        1단지~4단지로 구성되어 있으며, 다양한 평형대와 탁월한 조망, 
        대형 커뮤니티 시설로 주거 인프라가 완벽하게 갖춰진 단지입니다.
      </p>

      {/* 매물 예시 카드 영역 */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">26평형 전세</h3>
          <p className="text-neutral-600">남향 | 15층 | 4억 8,000만원</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">35평형 매매</h3>
          <p className="text-neutral-600">남동향 | 20층 | 9억 3,000만원</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">46평형 월세</h3>
          <p className="text-neutral-600">남서향 | 10층 | 1억 / 180만</p>
        </div>
      </div>

      {/* 하단 문구 */}
      <div className="mt-12 text-neutral-500 text-sm">
        ※ 실제 매물 정보는 뉴화림부동산(051-555-9982)으로 문의 바랍니다.
      </div>
    </section>
  );
}
