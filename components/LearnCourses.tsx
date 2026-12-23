"use client";
import React, { useState, useEffect } from "react";
import { courses } from "@/types/courses";
import { CourseDetail } from "@/types/courses";
import { MdSlowMotionVideo } from "react-icons/md";
import { formatDuration } from "@/utils/formatDuration";
import { FaBook, FaClock, FaCheckCircle } from "react-icons/fa";
import { calcPercent } from "@/utils/calcPercent";
import ProgressBar from "./ProgressBar";
import { getProgress, saveCourseProgress } from "@/utils/progress";

function LearnCourses({ coursesFind }: { coursesFind: courses }) {
  const lessons = coursesFind.coursesDtl ?? [];
  const totalMinutes = lessons.reduce(
    (sum, lesson) =>
      sum +
      (typeof lesson.duration === "number"
        ? lesson.duration
        : parseInt(lesson.duration, 10) || 0),
    0,
  );
  const [islearn, setIslearn] = useState(0);
  const currentLesson = coursesFind.coursesDtl[islearn];

  const [completedIds, setCompletedIds] = useState<string[]>([]);

  // const handleCompleteLesson = () => {
  //   if (!currentLesson) return;
  //   setCompletedIds((prev) =>
  //     prev.includes(currentLesson.id) ? prev : [...prev, currentLesson.id],
  //   );
  const handleCompleteLesson = () => {
    if (!currentLesson) return;
    const lessonId = String(currentLesson.id);

    setCompletedIds((prev) =>
      prev.includes(lessonId) ? prev : [...prev, lessonId],
    );

    const nextIndex = islearn + 1;
    if (nextIndex < lessons.length) {
      setIslearn(nextIndex);
    }
  };
  //   const completedMinutes = lessons
  //     .filter((lesson) => completedIds.includes(lesson.id))
  //     .reduce((sum, lesson) => sum + (parseInt(lesson.duration, 10) || 0), 0);

  const completedMinutes = lessons.reduce((sum, lesson) => {
    if (!completedIds.includes(String(lesson.id))) return sum;
    const mins =
      typeof lesson.duration === "number"
        ? lesson.duration
        : parseInt(lesson.duration, 10) || 0;
    return sum + mins;
  }, 0);

  //   const progressPercent =
  //     totalMinutes > 0 ? Math.round((completedMinutes / totalMinutes) * 100) : 0;
  const progressPercent = calcPercent(completedMinutes, totalMinutes);

  const isCurrentCompleted = currentLesson
    ? completedIds.includes(String(currentLesson.id))
    : false;

  const [loaded, setLoaded] = useState(false);

  // เปิดหน้า: โหลดของเก่า
  useEffect(() => {
    const saved = getProgress()[String(coursesFind.id)] ?? [];
    const timer = setTimeout(() => {
      setCompletedIds(saved);
      setLoaded(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [coursesFind.id]);

  // completedIds เปลี่ยน: บันทึก
  useEffect(() => {
    if (loaded) saveCourseProgress(String(coursesFind.id), completedIds);
  }, [completedIds, loaded, coursesFind.id]);
  return (
    <div className=" ">
      <div className="max-w-5xl w-full mx-auto px-6 pt-20 pb-5 flex flex-col md:grid grid-cols-12 gap-3 md:items-start ">
        {currentLesson && (
          <div className="col-span-6 w-full flex flex-col gap-y-2.5 ">
            <div className="flex flex-col md:flex-row md:justify-between">
              <h3 className="text-xl font-semibold text-blue-600">
                {currentLesson.title}
              </h3>
              <p className="flex gap-1.5">
                <FaClock size={10} className="text-blue-600 h-6 md:w-4 " />
                {currentLesson.duration}
              </p>
            </div>
            <iframe
              src="https://www.youtube.com/embed/at-QcCMPW1w?si=GXTsUMZiYA4l9vim"
              title="YouTube video player"
              className="aspect-video w-full md:rounded-xl "
              allowFullScreen
            ></iframe>
            <button
              type="button"
              onClick={() => handleCompleteLesson()}
              className={`py-2.5 px-4 rounded-lg font-medium cursor-pointer transition ${
                isCurrentCompleted
                  ? "bg-emerald-600 text-white"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {isCurrentCompleted ? "เรียนจบแล้ว" : "เริ่มเรียน"}
            </button>
          </div>
        )}
        <div className="col-span-6 p-3 flex flex-col gap-y-2.5  border  border-slate-400 shadow-md rounded-lg">
          <div className="border-b border-slate-200 pb-3 flex flex-col gap-2">
            <div className="flex justify-between py-2.5">
              <div>
                <h3 className="text-blue-600 text-lg font-semibold">
                  {coursesFind?.name}
                </h3>
                <div className="flex gap-2 mt-1.5">
                  <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2 border border-blue-500/85 rounded-2xl text-blue-600">
                    <FaBook size={10} className="text-blue-600 h-4 md:w-3 " />{" "}
                    {`${coursesFind?.coursesDtl.length} บทเรียน `}
                  </p>
                  <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2  border border-blue-500/85  rounded-2xl text-blue-600">
                    <FaClock size={10} className="text-blue-600 h-4 md:w-3 " />
                    {formatDuration(totalMinutes)}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xl font-bold text-blue-600">
                  {progressPercent}%
                </p>
                <p>
                  {completedMinutes} / {totalMinutes}
                </p>
              </div>
            </div>
            <ProgressBar percent={progressPercent} />

            {lessons.map((item: CourseDetail, index) => {
              const isFocus = islearn === index;
              const isDone = completedIds.includes(String(item.id));
              return (
                <button
                  key={item.id}
                  onClick={() => setIslearn(index)}
                  className={`${isFocus ? "p-1.5 border  border-blue-600 bg-blue-200 dark:bg-slate-700 rounded-lg cursor-pointer " : "p-1.5 border  border-blue-600 rounded-lg cursor-pointer "} `}
                >
                  <div className="flex items-center gap-2 h-10">
                    <MdSlowMotionVideo size={20} className="text-blue-600" />
                    <div className="text-sm flex justify-between items-center w-full gap-2">
                      <p className="text-left">{item.title}</p>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-slate-500 dark:text-slate-400">
                          {item.duration}
                        </span>
                        {isDone && (
                          <FaCheckCircle
                            size={14}
                            className="text-emerald-600"
                            title="เรียนจบแล้ว"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnCourses;
