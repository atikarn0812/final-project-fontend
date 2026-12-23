// ฟังก์ชันคำนวณ % รับ (completedMinutes, totalMinutes) แล้ว return เปอร์เซ็นต์
export const calcPercent = (completedMinutes: number, totalMinutes: number) => {
  return totalMinutes > 0
    ? Math.round((completedMinutes / totalMinutes) * 100)
    : 0;
};
