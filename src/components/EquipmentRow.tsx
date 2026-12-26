// อุปกรณ์หนึ่งแถว (หน้าตาจาก Lab 3 ให้ไว้ ปุ่มยังกดไม่ได้ผล)
//
// CP3
//   - useMutation 3 ตัว: borrow, giveBack, remove (return เป็นคำสงวน ตั้งชื่อตัวแปรไม่ได้)
//     mutationFn เรียกฟังก์ชันจาก ../api
//     onSuccess คืนผลของ queryClient.invalidateQueries({ queryKey: ["items"] })
//   - ใส่ onClick ให้ปุ่ม เช่น onClick={() => borrow.mutate(item.id)}
//     และ disabled ระหว่างที่ isPending
//   - ผิดพลาดให้แสดง <span role="alert">ข้อความจาก server</span> ในแถวนี้

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Equipment } from "../types";
import {
  borrowRequest,
  returnRequest,
  removeRequest,
} from "../api";

interface RowProps {
  item: Equipment;
}

export function EquipmentRow({ item }: RowProps) {
  const queryClient = useQueryClient();

  const borrow = useMutation({
    mutationFn: () => borrowRequest(item.id, "ก้อง"),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const returnItem = useMutation({
    mutationFn: () => returnRequest(item.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const remove = useMutation({
    mutationFn: () => removeRequest(item.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["items"] }),
  });

  const isPending =
    borrow.isPending || returnItem.isPending || remove.isPending;

  return (
    <li>
      <span>
        {item.name} ·{" "}
        {item.status === "available"
          ? "ว่าง"
          : `ผู้ยืม ${item.borrowedBy ?? ""}`}
      </span>

      {item.status === "available" ? (
        <button
          disabled={isPending}
          onClick={() => borrow.mutate()}
        >
          ยืม
        </button>
      ) : (
        <button
          disabled={isPending}
          onClick={() => returnItem.mutate()}
        >
          คืน
        </button>
      )}

      <button
        disabled={isPending}
        onClick={() => remove.mutate()}
      >
        ลบ
      </button>

      {borrow.error && (
        <p role="alert">{borrow.error.message}</p>
      )}

      {returnItem.error && (
        <p role="alert">{returnItem.error.message}</p>
      )}

      {remove.error && (
        <p role="alert">{remove.error.message}</p>
      )}
    </li>
  );
}
