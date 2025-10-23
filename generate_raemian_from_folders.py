import os
import json

# 경로 설정
base_dir = os.path.join(os.getcwd(), "public", "images")
data_path = os.path.join(os.getcwd(), "data", "raemian.json")

# 기존 JSON 불러오기 (없으면 빈 리스트)
if os.path.exists(data_path):
    with open(data_path, "r", encoding="utf-8") as f:
        listings = json.load(f)
else:
    listings = []

# 이미 등록된 매물 ID 목록
existing_ids = {item["id"] for item in listings if "id" in item}

# public/images 내부 폴더 순회
for folder in os.listdir(base_dir):
    folder_path = os.path.join(base_dir, folder)
    if os.path.isdir(folder_path):  # 폴더만 처리
        id = folder  # 폴더명이 곧 매물 ID
        if id in existing_ids:
            print(f"⚠️ 이미 등록된 매물: {id}, 건너뜀")
            continue

        # 이미지 파일들 읽기
        image_files = sorted([
            f"/images/{id}/{file}"
            for file in os.listdir(folder_path)
            if file.lower().endswith((".jpg", ".jpeg", ".png"))
        ])

        # 이미지 없으면 건너뜀
        if not image_files:
            print(f"❌ 이미지 없음: {id}")
            continue

        # 기본 정보 입력
        print(f"✅ 신규 매물 감지: {id} ({len(image_files)}장)")
        type_ = input(f"거래유형 (매매/전세/월세) - {id}: ").strip() or "매매"
        area = input(f"평형 (예: 35A평형) - {id}: ").strip() or "미입력"
        direction = input(f"방향 (예: 남향) - {id}: ").strip() or "미입력"
        floor = input(f"층수 (예: 22층) - {id}: ").strip() or "미입력"
        price = input(f"가격 (예: 15억 5,000만원) - {id}: ").strip() or "미입력"

        # 기본 설명문 자동 입력
        description = (
            f"래미안포레스티지 {area} {type_} 매물입니다. "
            f"{direction}, 내부상태 양호.\n\n"
            "■ 뉴화림부동산 소장 이정아\n"
            "TEL 051-555-9982  ☎ 010-3567-7087\n\n"
            "■ 거래사고 걱정없는 안심케어 서비스 제공 현장대표 부동산\n"
            "- 잔금일까지 등기변동 모니터링\n"
            "- 전문가 법률상담\n"
            "- 공제증서 외 권리보험 추가제공"
        )

        # JSON 항목 추가
        listings.append({
            "id": id,
            "type": type_,
            "area": area,
            "direction": direction,
            "floor": floor,
            "price": price,
            "images": image_files,
            "description": description
        })

# 저장
os.makedirs(os.path.dirname(data_path), exist_ok=True)
with open(data_path, "w", encoding="utf-8") as f:
    json.dump(listings, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(listings)}개 매물 데이터 저장 완료 → data/raemian.json")
