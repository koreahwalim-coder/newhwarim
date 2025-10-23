import os
import sys
from datetime import datetime

# ===== 사용자 입력 =====
if len(sys.argv) < 2:
    print("⚠️ 단지명을 입력하세요. 예: python generate_complex.py raemian")
    sys.exit(1)

complex_name = sys.argv[1].strip().lower()
display_name = complex_name.capitalize()

# ===== 경로 설정 =====
base_path = os.path.join(os.getcwd(), "app", "complex", complex_name)
data_path = os.path.join(os.getcwd(), "data", f"{complex_name}.json")

# ===== 폴더 생성 =====
os.makedirs(os.path.join(base_path, "[id]"), exist_ok=True)
os.makedirs("data", exist_ok=True)

# ===== page.tsx 생성 =====
page_code = f'''import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function {display_name}Page() {{
  const filePath = path.join(process.cwd(), "data", "{complex_name}.json");
  const listings = JSON.parse(fs.readFileSync(filePath, "utf8"));

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#003366]">
        🏢 {display_name} 매물 리스트
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {{listings.map((item: any) => (
          <Link
            href={`/complex/{complex_name}/${{item.id}}`}
            key={{item.id}}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 overflow-hidden group"
          >
            <div className="relative w-full h-56 bg-gray-100">
              <Image
                src={{item.images?.[0] || "/images/default.jpg"}}
                alt={{item.area}}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold text-[#003366] mb-1">
                {{item.area}} ({{item.type}})
              </h2>
              <p className="text-sm text-gray-600 mb-1">방향: {{item.direction}}</p>
              <p className="text-sm text-gray-600 mb-2">층수: {{item.floor}}</p>
              <p className="text-lg font-bold text-[#e67e22]">{{item.price}}</p>
            </div>
          </Link>
        ))}}
      </div>
    </main>
  );
}}
'''

# ===== 상세페이지 [id]/page.tsx 생성 =====
detail_code = f'''import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DetailPage({{ params }}: {{ params: Promise<{{ id: string }}> }}) {{
  const {{ id }} = await params;
  const filePath = path.join(process.cwd(), "data", "{complex_name}.json");
  const listings = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const listing = listings.find((item: any) => String(item.id).toLowerCase() === String(id).toLowerCase());

  if (!listing) {{
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-600">
        <h1 className="text-2xl font-semibold mb-4">해당 매물을 찾을 수 없습니다.</h1>
        <Link href="/complex/{complex_name}" className="text-blue-600 hover:underline font-medium">
          ← 매물 목록으로 돌아가기
        </Link>
      </main>
    );
  }}

  const images = (listing.images || []).slice(0, 20);

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <div className="relative w-full h-[420px] md:h-[460px] lg:h-[500px]">
        <Image
          src={{images[0] || "/images/default.jpg"}}
          alt={{listing.area}}
          fill
          className="object-cover brightness-95"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            {{listing.area}} ({{listing.type}})
          </h1>
          <p className="text-lg">{{listing.direction}} | {{listing.floor}} | {{listing.price}}</p>
        </div>
      </div>

      <section className="max-w-6xl mx-auto mt-10 px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {{images.map((src: string, idx: number) => (
          <div key={{idx}} className="relative aspect-square rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <Image src={{src}} alt={{`{{listing.area}} 이미지 ${{idx + 1}}`}} fill className="object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}}
      </section>

      <section className="max-w-4xl mx-auto mt-12 bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-[#003366] mb-6 border-b pb-2">🏢 매물 정보</h2>
        <div className="space-y-2 text-gray-700 leading-relaxed">
          <p><strong>방향:</strong> {{listing.direction}}</p>
          <p><strong>층수:</strong> {{listing.floor}}</p>
          <p><strong>가격:</strong> <span className="text-[#e67e22] font-semibold">{{listing.price}}</span></p>
        </div>

        <hr className="my-6 border-gray-200" />

        <div className="text-gray-800 leading-relaxed whitespace-pre-line">
          {{listing.description || "매물 상세 설명이 준비 중입니다."}}
        </div>

        <div className="mt-10 text-center">
          <Link href="/complex/{complex_name}" className="inline-block bg-[#003366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#002244] transition-colors">
            ← 목록으로 돌아가기
          </Link>
        </div>
      </section>
    </main>
  );
}}
'''

# ===== 기본 JSON 생성 =====
json_template = [
    {
        "id": "sample1",
        "type": "매매",
        "area": "35A평형",
        "direction": "남향",
        "floor": "10층",
        "price": "15억 5,000만원",
        "images": ["/images/sample1.jpg"],
        "description": f"{display_name} 단지 예시 매물입니다."
    }
]

# ===== 파일 작성 =====
with open(os.path.join(base_path, "page.tsx"), "w", encoding="utf-8") as f:
    f.write(page_code)

with open(os.path.join(base_path, "[id]", "page.tsx"), "w", encoding="utf-8") as f:
    f.write(detail_code)

with open(data_path, "w", encoding="utf-8") as f:
    import json
    json.dump(json_template, f, ensure_ascii=False, indent=2)

print(f"✅ {display_name} 단지 페이지가 생성되었습니다!")
print(f"📁 폴더: app/complex/{complex_name}/")
print(f"📄 데이터 파일: data/{complex_name}.json")
