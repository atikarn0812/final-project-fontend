function CourseProgress({ percent }: { percent: number }) {
  return (
    <div className="flex flex-col gap-y-1">
      <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-slate-500">
        {percent === 100 ? "✓ เรียนจบแล้ว" : `กำลังเรียน ${percent}%`}
      </p>
    </div>
  );
}

export default CourseProgress;
