import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function RaemianDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // ✅ 비동기 해제
  const filePath = path.join(process.cwd(), "data", "raemian.json");
  const listings = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const listing = listings.find(
    (item: any) =>
      String(item.id).trim().toLowerCase() === String(id).trim().toLowerCase()
  );

  if (!listing) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-600">
        <h1 className="text-2xl font-semibold mb-4">
          해당 매물을 찾을 수 없습니다.
        </h1>
        <Link
          href="/complex/raemian"
          className="text-blue-600 hover:underline font-medium"
        >
          ← 매물 목록으로 돌아가기
        </Link>
      </main>
    );
  }

  const images = (listing.images || []).slice(0, 20);

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* 대표 이미지 */}
      <div className="relative w-full h-[420px] md:h-[460px] lg:h-[500px]">
        <Image
          src={images[0] || "/images/default.jpg"}
          alt={`${listing.area} 대표 이미지`}
          fill
          className="object-cover brightness-95"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            {listing.area} ({listing.type})
          </h1>
          <p className="text-lg">
            {listing.direction} | {listing.floor} | {listing.price}
          </p>
        </div>
      </div>

      {/* 이미지 갤러리 */}
      <section className="max-w-6xl mx-auto mt-10 px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src: string, idx: number) => (
          <div
            key={idx}
            className="relative aspect-square rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <Image
              src={src}
              alt={`${listing.area} 이미지 ${idx + 1}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </section>

      {/* 매물 정보 */}
      <section className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-[#003366] mb-6 border-b pb-2">
          🏢 매물 정보
        </h2>
        <div className="space-y-2 text-gray-700 leading-relaxed">
          <p>
            <strong>방향:</strong> {listing.direction}
          </p>
          <p>
            <strong>층수:</strong> {listing.floor}
          </p>
          <p>
            <strong>가격:</strong>{" "}
            <span className="text-[#e67e22] font-semibold">
              {listing.price}
            </span>
          </p>
        </div>

        <hr className="my-6 border-gray-200" />

        {/* 설명 섹션 */}
        <div className="text-gray-800 leading-relaxed whitespace-pre-line">
          {listing.description}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/complex/raemian"
            className="inline-block bg-[#003366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#002244] transition-colors"
          >
            ← 목록으로 돌아가기
          </Link>
        </div>
      </section>
    </main>
  );
}
