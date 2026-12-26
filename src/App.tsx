// App: ขอรายการจาก API แล้วแสดงผล

import { useQuery } from "@tanstack/react-query";
import { getItems } from "./api";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";

function App() {
  const {
    data: items = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["items"],
    queryFn: getItems,
    refetchOnWindowFocus: true,
  });

  if (isLoading) {
    return <p>กำลังโหลด...</p>;
  }

  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  const availableCount = items.filter(
    (item) => item.status === "available"
  ).length;

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      <AddForm />

      <EquipmentList items={items} />
    </main>
  );
}

export default App;
