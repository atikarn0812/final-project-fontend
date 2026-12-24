"use client";
import React, { useState, useEffect } from "react";
import { courses, categories } from "@/types/courses";
import Image from "next/image";
import Search from "./Search";
import { FaBook } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { formatDuration } from "@/utils/formatDuration";
import Link from "next/link";
import ProgressBar from "../ProgressBar";
import { getProgress, ProgressMap } from "@/utils/progress";
import { calcPercent } from "@/utils/calcPercent";

interface coursesType {
  courses: courses[];
  categories: categories;
  initialCategory?: string;
}
function CoursesClient({ courses, categories, initialCategory }: coursesType) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory && categories.includes(initialCategory)
      ? initialCategory
      : "ทั้งหมด",
  );
  const [isOpen, setIsOpen] = useState(false);
  const isToggle = () => setIsOpen(!isOpen);
  const [searchQuery, setSearchQuery] = useState("");
  // const filterSearch = courses.filter((search) => search.name === searchQuery);
  // const filteredCourses =
  //   selectedCategory === "ทั้งหมด"
  //     ? courses
  //     : courses.filter((course) => course.category === selectedCategory);
  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "ทั้งหมด" || course.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      query === "" || course.name.toLowerCase().startsWith(query);

    return matchesCategory && matchesSearch;
  });
  const [progress, setProgress] = useState<ProgressMap>({});
  useEffect(() => {
    const saved = getProgress();
    const timer = setTimeout(() => {
      setProgress(saved);
    }, 0);

    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div className="flex justify-between flex-col gap-y-2.5  md:flex-row py-3">
        {/* ข้อความ บน */}
        <h3 className="font-bold text-base md:text-xl lg:text-2xl text-slate-950/80 dark:text-slate-300 ">{`คอร์สเรียน ${selectedCategory}`}</h3>
        <div className="flex order-first md:order-last  gap-3.5">
          <Search setSearchQuery={setSearchQuery} />
          <div className="bg-blue-600  relative p-2 w-auto rounded-lg border border-blue-800">
            {/* ปุ่ม หมวดหมู่ */}

            <button
              className=" cursor-pointer w-27 md:w-auto text-sm md:text-base text-white "
              onClick={() => isToggle()}
            >
              หมวดหมู่: {selectedCategory}
            </button>
            {/* เมื่อค่า isOpen จากState เป็นจริงมันจะทำงาน*/}
            <div className="cursor-pointer text-slate-100 ">
              {isOpen && (
                <div className="absolute left-0 z-20 right-0 top-12 p-1 text-sm  md:text-base md:p-2 rounded-lg border border-blue-800  bg-linear-to-br from-blue-600 via-sky-500 to-blue-300  py-2 flex flex-col gap-y-1 ">
                  <p
                    className="transition-transform duration-200 ease-out hover:bg-blue-600 hover:scale-102 rounded-md px-1"
                    onClick={() => {
                      setSelectedCategory("ทั้งหมด");
                      setIsOpen(false);
                    }}
                  >
                    ทั้งหมด
                  </p>
                  {categories.map((item, index) => (
                    <p
                      className="transition-transform duration-200 ease-out hover:bg-blue-600 hover:scale-102 rounded-md px-1"
                      onClick={() => {
                        setSelectedCategory(item);
                        setIsOpen(false);
                      }}
                      key={index}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3    py-3">
        {filteredCourses.map((item) => {
          const totalMinutes = item.coursesDtl.reduce(
            (sum, lesson) =>
              sum +
              (typeof lesson.duration === "number"
                ? lesson.duration
                : parseInt(lesson.duration, 10) || 0),
            0,
          );

          const done = progress[item.id] ?? [];
          const completedMinutes = item.coursesDtl.reduce((sum, lesson) => {
            const lessonId = String(lesson.id);
            const mins =
              typeof lesson.duration === "number"
                ? lesson.duration
                : parseInt(lesson.duration, 10) || 0;

            return done.includes(lessonId) ? sum + mins : sum;
          }, 0);
          const percent = calcPercent(completedMinutes, totalMinutes);
          return (
            <Link
              href={`/courses/${item.id}`}
              key={item.id}
              className="bg-slate-950/80 relative overflow-hidden text-white rounded-2xl w-full shadow-lg border-2 border-blue-600 transition-transform duration-300 ease-out hover:scale-103"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={1980}
                height={1080}
                className="w-full h-25 md:h-35 object-cover "
              />

              <div className="p-2.5 ">
                <p className="absolute z-10 top-17  md:top-25  text-xs md:text-sm text-center right-1 bg-blue-600 opacity-80 md:opacity-85 rounded-md  p-1 ">
                  {item.category}
                </p>
                <h3 className="text-xs md:text-base lg:text-lg line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-xs md:text-sm text-slate-300 line-clamp-1 md:line-clamp-2">
                  {item.description}
                </p>
                <div className="py-2  flex flex-col gap-y-1 md:flex-row justify-between">
                  <p className="flex gap-1 md:gap-1.5 text-xs ">
                    <FaBook size={10} className="text-blue-600 h-4 md:w-3 " />
                    {`${item.coursesDtl.length} บทเรียน`}
                  </p>
                  <p className="text-xs flex gap-1">
                    <FaClock size={10} className="text-blue-600 h-4 md:w-3 " />
                    {formatDuration(totalMinutes)}
                  </p>
                </div>
                <ProgressBar percent={percent} />
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default CoursesClient;
