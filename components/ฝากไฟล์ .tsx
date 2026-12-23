// "use client";
// import React, { useState } from "react";
// import { courses } from "@/types/courses";
// import { CourseDetail } from "@/types/courses";
// import { MdSlowMotionVideo } from "react-icons/md";
// import { formatDuration } from "@/utils/formatDuration";
// import { FaBook, FaClock, FaCheckCircle } from "react-icons/fa";

// function LearnCourses({ coursesFind }: { coursesFind: courses }) {
//   // ถ้า coursesFind.coursesDtl เป้น null หรือ undifind จะไปทำงานด้านขวา หรือก็คอ []
//   const lessons = coursesFind.coursesDtl ?? [];
//   //   ใส่ 10 || 0 ก็ได้ไม่ใส่ก็ได้เพราะ มันเป็นการเ็คเเละไม่ให้เลขฐานอื่นมาเฉยๆเเต่เลขฐาน10มันเป็นมาตฐานทั่วไปอยู่เลยไม่ต้องใส่ก็ได้
//   //   totalMinutes คือตัวเวลารวม
//   const totalMinutes = lessons.reduce(
//     (sum, lesson) => sum + (parseInt(lesson.duration, 10) || 0),
//     0,
//   );
//   //   islearn เเละ currentLesson เป็นตัวสำหรับการเเสดงเนื้อหาตาม index ที่ถูกกดเอาไปใช้กับฝั่งซ้าย
//   const [islearn, setIslearn] = useState(0);
//   const currentLesson = coursesFind.coursesDtl[islearn];

//   //   ที่เหลือพวกนี้เป็นฟังก์ชันการ เก้บค่าคอร์สเรียนที่เรียนจบ
//   // completedIds เริ่มต้นที่ [] ว่างเปล่า หรอรับค่าจากคอร์ดที่เรียนจบตามมid  มีหน้าที่เก้บid เท่านั้น ที่เรียนจบเเล้ว
//   const [completedIds, setCompletedIds] = useState<string[]>([]);
//   //   เเละเอามาใช้งานต่อใน completedMinutes คือ การเช็คจาก completedIds ว่ามีincludes(lesson.id) มั้ย ถ้ามีก็ไปทำ reduce เเละทำการส่งจำนวนเลขมา
//   const completedMinutes = lessons
//     .filter((lesson) => completedIds.includes(lesson.id))
//     .reduce((sum, lesson) => sum + (parseInt(lesson.duration, 10) || 0), 0);
//   // หลังจากที่ได้คอร์สที่เรียนจบเเละเวลาของคอร์สๆนั้นเเล้วก็เอามาคำนวน ถ้า totalMinutes มากกว่า 0
//   // ทำการ (completedMinutes / totalMinutes) * 100 เอาค่ามาหารเเละคูณ100
//   // completedMinutes คือ เวลาที่ได้จากการเช็คว่า มีคอร์สเรียนที่เรียนจบเเล้วไปเข้าในarray เเล้วมั้ย
//   const progressPercent =
//     // Math.round ปัดเศษเปอร์เซ็นต์เป็นจำนวนเต็ม เช่น จบ 25 นาทีจาก 100 นาทีได้
//     totalMinutes > 0 ? Math.round((completedMinutes / totalMinutes) * 100) : 0;
//   //  ตัวเช็กสถานะบทปัจจุบัน เช็คว่า completedIds มันมีคอร์สจากid currentLesson.id เรียนจบอยู่ข้างในหรือยัง
//   // ใช้คุมสีและข้อความของปุ่มหลักใต้คลิปฝั่งซ้าย (และต่อยอดไปทำปุ่ม "ยกเลิกการจบบท" หรือแสดง badge ว่าบทนี้เคยเรียนจบแล้วได้
//   const isCurrentCompleted = currentLesson
//     ? completedIds.includes(currentLesson.id)
//     : false;
//   const handleCompleteLesson = () => {
//     // สรุปฟังก์ชันนี้เป็นฟังก์ชันที่เมื่อทำงานทำงานตะสั่ง เพิ่ม id ไปยังarray setCompletedIds เเละ สั่งบวก index ของsetIslearn
//     if (!currentLesson) return;
//     // จุดนี้จะเป้ที่มาว่า completedIds ที่เป็นarray ว่างเปล่าในตอนนี้มันไปเก้บค่าid จากคอร์สมาตอนไหน ซึ่งก็คือตรงนีี้เหละ
//     // prev.includes(currentLesson.id) เช็คว่ามีอยู่มั้ยซึ่งตอนเเรกยังไม่ก็ไม่ครจะมี ก็เลยเป้นเท็จเเละไปสั่ง ...prev, currentLesson.id
//     setCompletedIds((prev) =>
//       prev.includes(currentLesson.id) ? prev : [...prev, currentLesson.id],
//     );
//     const nextIndex = islearn + 1;
//     if (nextIndex < lessons.length) {
//       // สั่งบวก nextIndex เข้าไปใน setIslearn มันคือ ตัวเเสดงเนื้อตามindex หรือก็คือมันเป็นตัวที่เมื่อฟังกืชันนี้ทำงานมันจะทำการ สั่งบวกเเละข้ามไปindex ใหม่
//       setIslearn(nextIndex);
//     }
//   };
//   return (
//     <div className=" ">
//       <div className="max-w-5xl w-full mx-auto px-6 py-20 md:grid grid-cols-12 gap-3 items-start ">
//         {currentLesson && (
//           <div className="col-span-6 w-full flex flex-col gap-y-2.5 ">
//             <div className="flex justify-between">
//               <h3 className="text-xl font-semibold text-blue-600">
//                 {currentLesson.title}
//               </h3>
//               <p className="flex gap-1.5">
//                 <FaClock size={10} className="text-blue-600 h-6 md:w-4 " />
//                 {currentLesson.duration}
//               </p>
//             </div>
//             <iframe
//               src="https://www.youtube.com/embed/at-QcCMPW1w?si=GXTsUMZiYA4l9vim"
//               title="YouTube video player"
//               className="w-full h-60 rounded-xl "
//             ></iframe>
//             <button
//               type="button"
//               onClick={handleCompleteLesson}
//               className={`py-2.5 px-4 rounded-lg font-medium cursor-pointer transition ${
//                 isCurrentCompleted
//                   ? "bg-emerald-600 text-white"
//                   : "bg-blue-600 text-white hover:bg-blue-700"
//               }`}
//             >
//               {isCurrentCompleted ? "เรียนจบแล้ว" : "เริ่มเรียน"}
//             </button>
//           </div>
//         )}
//         <div className="col-span-6 p-3 flex flex-col gap-y-2.5  border  border-slate-400 shadow-md rounded-lg">
//           <div className="border-b border-slate-200 pb-3 flex flex-col gap-2">
//             <div className="flex justify-between py-2.5">
//               <div>
//                 <h3 className="text-blue-600 text-lg font-semibold">
//                   {coursesFind?.name}
//                 </h3>
//                 <div className="flex gap-2 mt-1.5">
//                   <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2 border border-blue-500/85 rounded-2xl text-blue-600">
//                     <FaBook size={10} className="text-blue-600 h-4 md:w-3 " />{" "}
//                     {`${coursesFind?.coursesDtl.length} บทเรียน `}
//                   </p>
//                   <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2  border border-blue-500/85  rounded-2xl text-blue-600">
//                     <FaClock size={10} className="text-blue-600 h-4 md:w-3 " />
//                     {formatDuration(totalMinutes)}
//                   </p>
//                 </div>
//               </div>
//               {/* ส่วนที่เพิ่มเข้ามา */}
//               <div className="text-right shrink-0">
//                 <p className="text-xl font-bold text-blue-600">
//                   {progressPercent}%
//                 </p>
//                 <p className="text-xs text-slate-500">
//                   {completedMinutes} / {totalMinutes} นาที
//                 </p>
//               </div>
//             </div>

//             <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
//               <div
//                 className="h-full bg-blue-600 transition-all duration-300"
//                 style={{ width: `${progressPercent}%` }}
//               />
//             </div>
//           </div>
//           {/* ///////////////////////////// */}

//           {lessons.map((item: CourseDetail, index) => {
//             const isFocus = islearn === index;
//             // isDone เช็คว่า completedIds ที่เป้น array มันมีitem.id ที่ตรงมั้ย
//             const isDone = completedIds.includes(item.id);
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => setIslearn(index)}
//                 className={`${isFocus ? "p-1.5 border  border-blue-600 bg-blue-200 rounded-lg cursor-pointer " : "p-1.5 border  border-blue-600 rounded-lg cursor-pointer "} `}
//               >
//                 <div className="flex items-center gap-2 h-10">
//                   <MdSlowMotionVideo size={20} className="text-blue-600" />
//                   <div className="text-sm flex justify-between items-center w-full gap-2">
//                     <p className="text-left">{item.title}</p>
//                     <div className="flex items-center gap-2 shrink-0">
//                       <span className="text-slate-500">{item.duration}</span>
//                       {/* isDone ถ้าใช่สั่งให้มันมีจะเป็น icon ติ๊กถูกหลัง duration */}
//                       {isDone && (
//                         <FaCheckCircle
//                           size={14}
//                           className="text-emerald-600"
//                           title="เรียนจบแล้ว"
//                         />
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LearnCourses;
