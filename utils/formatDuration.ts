export const formatDuration = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  // % นี่ไม่เข้าใจยกาเท่าไหร่ คือสมมุติ totalMinutes ได้มาเป็น220 เเละ % 60 ของ220 จะเป็น 40
  // เพราะว่ามันคือการเอา เอา 60 ไปใส่ใน 220 ให้ได้มากที่สุด หรือจะเรียกว่าคูณหรือบวก/หารจนกว่าจะใกล้ 220 ที่สุดห้ามเกิน
  // เเละหาจำนวนเศษ 60 x 3 ได้ 180    220-180 = 40
  if (hours === 0) return `${minutes} นาที`;
  if (minutes === 0) return `${hours} ชั่วโมง`;
  return `${hours} ชม. ${minutes} นาที`;
};
