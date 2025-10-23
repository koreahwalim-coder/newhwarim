export default function HeritagePage() {
  return (
    <section className="max-w-6xl mx-auto p-8">
      {/* 제목 */}
      <h1 className="text-3xl font-bold mb-4">더샵 온천 헤리티지</h1>

      {/* 소개문 */}
      <p className="text-neutral-700 leading-relaxed mb-6">
        부산 동래구 온천동에 위치한 2개동 237세대의 고급 아파트 단지로, 
        더샵 브랜드 특유의 세련된 외관과 실내 구조, 
        그리고 쾌적한 온천천 인접 입지로 주거 만족도가 높은 단지입니다.  
        34층까지 구성되어 있으며, 다양한 평형대(26·35·46평형)로 구성되어 있습니다.
      </p>

      {/* 매물 예시 카드 영역 */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">35평형 전세</h3>
          <p className="text-neutral-600">남향 | 12층 | 7억 5,000만원</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">46평형 매매</h3>
          <p className="text-neutral-600">남동향 | 18층 | 15억 9,000만원</p>
        </div>
        <div className="rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">26평형 월세</h3>
          <p className="text-neutral-600">남서향 | 5층 | 2억 / 160만</p>
        </div>
      </div>

      {/* 하단 문구 */}
      <div className="mt-12 text-neutral-500 text-sm">
        ※ 실제 매물 정보는 뉴화림부동산(051-555-9982)으로 문의 바랍니다.
      </div>
    </section>
  );
}
