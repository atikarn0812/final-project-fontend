import { getCourses } from "@/services/courseService";
import Image from "next/image";
import { formatDuration } from "@/utils/formatDuration";
import { BsTags } from "react-icons/bs";
import { FaBook } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}
async function page({ params }: PageProps) {
  const { id } = await params;
  const courses = await getCourses();
  const course = courses.find((item) => item.id === id);
  const totalMinutes = (course?.coursesDtl ?? []).reduce(
    (sum, lesson) =>
      sum +
      (typeof lesson.duration === "number"
        ? lesson.duration
        : parseInt(lesson.duration, 10) || 0),
    0,
  );

  return (
    <div className="max-w-5xl w-full mx-auto px-6 pt-20 pb-5 md:grid grid-cols-12   ">
      <div className="col-span-6 border border-slate-500 shadow-md  lg:shadow-xl rounded-lg p-2.5 flex flex-col gap-y-2 ">
        {course && (
          <Image
            src={course?.image}
            width={1980}
            height={1080}
            alt={course?.name}
            className="w-full h-40 md:h-70 object-cover rounded-lg "
          />
        )}

        <h3 className="md:text-xl lg:text-2xl font-bold text-blue-600 pt-1">
          {course?.name}
        </h3>

        <p className="text-xs md:text-sm lg:text-base">{`${course?.description}`}</p>
        <div className="flex gap-2">
          <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2 border border-blue-500/85 rounded-2xl text-blue-600">
            <FaBook size={10} className="text-blue-600 h-4 md:w-3 " />{" "}
            {`${course?.coursesDtl.length} บทเรียน `}
          </p>
          <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2  border border-blue-500/85  rounded-2xl text-blue-600">
            <FaClock size={10} className="text-blue-600 h-4 md:w-3 " />
            {formatDuration(totalMinutes)}
          </p>
        </div>
        <p className="border border-blue-600/85 px-2 py-1 rounded-xl">
          <p className="text-slate-500 flex gap-1.5">
            {" "}
            <BsTags size={15} className="h-5.5" /> หมวดหมู่
          </p>
          {course?.category}
        </p>
      </div>

      <div className="col-span-6 flex flex-col justify-center py-2.5 md:px-2.5 ">
        <Link href={`/courses/${course?.id}/learn/${course?.id}`}>
          <button className="w-full text-lg font-semibold bg-blue-600 rounded-xl p-3.5 text-white cursor-pointer transition duration-300 ease-out hover:scale-102">
            เข้าเรียน
          </button>
        </Link>
        <div className="flex justify-end py-1.5  gap-1">
          <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2  rounded-2xl text-blue-600">
            <FaBook size={10} className="text-blue-600 h-4 md:w-3 " />{" "}
            {`${course?.coursesDtl.length} บทเรียน `}
          </p>
          <p className="flex gap-1.5 text-xs md:text-sm  py-1 px-2    rounded-2xl text-blue-600">
            <FaClock size={10} className="text-blue-600 h-5 md:w-3 " />
            {formatDuration(totalMinutes)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default page;
