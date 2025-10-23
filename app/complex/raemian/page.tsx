import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function RaemianPage() {
  const filePath = path.join(process.cwd(), "data", "raemian.json");
  const fileData = fs.readFileSync(filePath, "utf8");
  const listings = JSON.parse(fileData);

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#003366]">
        🏢 래미안포레스티지 매물 리스트
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((item: any) => (
          <Link
            href={`/complex/raemian/${item.id}`}  // ✅ 상세페이지로 이동
            key={item.id}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 overflow-hidden group"
          >
            <div className="relative w-full h-56 bg-gray-100">
              <Image
                src={item.images?.[0] || "/images/default.jpg"}
                alt={`${item.area} ${item.type}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold text-[#003366] mb-1">
                {item.area} ({item.type})
              </h2>
              <p className="text-sm text-gray-600 mb-1">방향: {item.direction}</p>
              <p className="text-sm text-gray-600 mb-2">층수: {item.floor}</p>
              <p className="text-lg font-bold text-[#e67e22]">{item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
