const SAMPLE = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  title: "35A평형 · 남향 · 22/35층",
  price: "매매 16억 9,000",
}));

export default function ListingPreview() {
  return (
    <section id="listings" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold">추천 매물</h2>
            <p className="text-sm text-neutral-600 mt-2">썸네일 / 가격 / 평형 / 버튼</p>
          </div>
          <a className="text-sm underline" href="/listings">전체 매물 보기</a>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SAMPLE.map((x) => (
            <a key={x.id} href={`/listings/${x.id}`} className="rounded-2xl border overflow-hidden bg-white hover:shadow-sm transition">
              <div className="h-44 bg-neutral-200" />
              <div className="p-5 space-y-2">
                <div className="text-sm text-neutral-500">{x.title}</div>
                <div className="text-lg font-semibold">{x.price}</div>
                <div className="mt-2 w-full rounded-xl border px-4 py-2 text-sm text-center">상세보기</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
