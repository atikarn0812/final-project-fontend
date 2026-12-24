"use client";
import Image from "next/image";
import Link from "next/link";
// import { useEffect, useState } from "react";

function Herobar() {
  return (
    <div className="relative">
      <div className=" w-full h-85 md:h-80 lg:h-95  overflow-hidden">
        <Image
          src="/header-img-3.jpeg"
          alt={`img-header`}
          width={1980}
          height={1080}
          className="w-full h-100 object-cover "
        />
      </div>{" "}
      <div className="absolute  inset-0 top-37 md:top-30 lg:top-35  z-30 max-w-5xl mx-auto w-full px-6 flex flex-col gap-y-3.5">
        <div>
          <h1 className="text-white font-bold text-xl md:text-2xl lg:text-4xl ">
            เรียนรู้ผ่านโปรเจกต์จริง เข้าใจง่าย
          </h1>
          <h1 className="text-sky-400 font-bold text-base md:text-xl lg:text-3xl ">
            เป็นขั้นตอน พร้อมต่อยอดสู่อาชีพสาย Tech
          </h1>
        </div>
        <div>
          <Link href="/my-courses">
            <button
              type="button"
              className="bg-blue-600 text-white rounded-xl  cursor-pointer px-3  py-1  text-base  md:text-base lg:text-lg  md:px-3  md:py-2 md:rounded-2xl transition duration-300 ease-out hover:scale-105"
            >
              คอร์สเรียนทั้งหมด
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// const IMAGES = ["/header-img-8.jpeg", "/header-img-3.jpeg"];
// function Herobar() {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % IMAGES.length);
//     }, 6000);
//     return () => clearInterval(timer);
//   }, []);
//   return (
//     <div>
//       <div className="relative w-full h-50 md:h-100  overflow-hidden">
//         {IMAGES.map((src, index) => (
//           <Image
//             key={index}
//             src={src}
//             alt={`img-header-${index + 1}`}
//             fill
//             className={`object-cover transition-opacity duration-2000 ease-in-out ${
//               index === currentIndex ? "opacity-100" : "opacity-0"
//             }`}
//           />
//         ))}
//       </div>
//       <div className="fixed inset-0 top-30 z-50 max-w-5xl mx-auto w-full px-6">
//         <h1 className="text-white font-bold text-3xl w-xl">
//           เรียนรู้ผ่านโปรเจกต์จริง เข้าใจง่าย
//         </h1>
//         <h1 className="text-sky-400 font-bold text-3xl w-xl">
//           เป็นขั้นตอน พร้อมต่อยอดสู่อาชีพสาย
//         </h1>
//       </div>
//     </div>
//   );
// }

export default Herobar;
