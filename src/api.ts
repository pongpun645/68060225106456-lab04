// ทุกฟังก์ชันที่คุยกับ API อยู่ไฟล์นี้ที่เดียว component ไม่เรียก fetch เอง
// อย่าลืม export หน้าฟังก์ชัน


import type { Equipment } from "./types";

// อ่านรายการอุปกรณ์
export async function getItems(): Promise<Equipment[]> {
  const res = await fetch("/api/items");

  if (!res.ok) {
    throw new Error(`โหลดไม่สำเร็จ (${res.status})`);
  }

  return res.json();
}

// อ่านข้อความ error ที่ Server ส่งกลับมา
async function checkResponse(res: Response): Promise<void> {
  if (!res.ok) {
    let message = `เกิดข้อผิดพลาด (${res.status})`;

    try {
      const data: unknown = await res.json();

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
      ) {
        message = data.message;
      }
    } catch {
      // ใช้ข้อความ error เริ่มต้น
    }

    throw new Error(message);
  }
}

// เพิ่มอุปกรณ์
export async function addRequest(name: string): Promise<void> {
  const res = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  await checkResponse(res);
}

// ยืมอุปกรณ์
export async function borrowRequest(
  id: number,
  userId: string
): Promise<void> {
  const res = await fetch(`/api/items/${id}/borrow`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
  });

  await checkResponse(res);
}

// คืนอุปกรณ์
export async function returnRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}/return`, {
    method: "POST",
  });

  await checkResponse(res);
}

// ลบอุปกรณ์
export async function removeRequest(id: number): Promise<void> {
  const res = await fetch(`/api/items/${id}`, {
    method: "DELETE",
  });

  await checkResponse(res);
}
