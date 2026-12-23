// component วาดหลอด + ข้อความ "กำลังเรียน X%" รับแค่ percent
function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="flex flex-col gap-y-1">
      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-slate-300">
        {percent === 100 ? "✓ เรียนจบแล้ว" : `กำลังเรียน ${percent}%`}
      </p>
    </div>
  );
}

export default ProgressBar;
